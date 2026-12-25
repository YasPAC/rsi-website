import { supabaseBrowser } from '@/lib/supabase/browser';

/** Photos larger than this are shrunk in the browser before they are uploaded. */
const MAX_BYTES = 200_000;
const SIDES = [2000, 1800, 1600, 1400, 1200, 1000, 800, 600];
const QUALITIES = [0.86, 0.78, 0.7, 0.62];
const KEEP = ['image/svg+xml', 'image/gif']; // drawings and animations would break

const toBlob = (c: HTMLCanvasElement, type: string, q: number) => new Promise<Blob | null>((ok) => c.toBlob(ok, type, q));

function hasTransparency(g: CanvasRenderingContext2D, w: number, h: number) {
  const px = g.getImageData(0, 0, w, h).data;
  for (let i = 3; i < px.length; i += 4) if (px[i] < 250) return true;
  return false;
}

/** Returns the photo at 200 KB or less. Smaller photos, SVGs, GIFs and other files come back untouched. */
export async function shrinkPhoto(f: File): Promise<File> {
  const image = f.type.startsWith('image/') || /\.(heic|heif)$/i.test(f.name);
  const heic = /hei[cf]/i.test(f.type) || /\.(heic|heif)$/i.test(f.name);
  if (!image || KEEP.includes(f.type) || (f.size <= MAX_BYTES && !heic)) return f;

  let bmp: ImageBitmap;
  try { bmp = await createImageBitmap(f, { imageOrientation: 'from-image' }); }
  catch { throw new Error('This photo type cannot be opened here. Please save it as a JPG and try again.'); }

  let type = 'image/jpeg';
  const canvas = document.createElement('canvas');
  const g = canvas.getContext('2d', { willReadFrequently: true })!;
  g.imageSmoothingQuality = 'high';
  let last = 0;
  for (const side of SIDES) {
    const k = Math.min(1, side / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width * k)), h = Math.max(1, Math.round(bmp.height * k));
    if (w === last) continue; // already tried at full size
    canvas.width = w; canvas.height = h; g.imageSmoothingQuality = 'high';
    g.drawImage(bmp, 0, 0, w, h);
    if (!last && /png|webp|avif/.test(f.type) && hasTransparency(g, w, h)) type = 'image/webp';
    last = w;
    for (const q of QUALITIES) {
      const b = await toBlob(canvas, type, q);
      if (b && b.size <= MAX_BYTES) {
        bmp.close();
        const ext = b.type === 'image/webp' ? 'webp' : b.type === 'image/png' ? 'png' : 'jpg'; // some browsers save WebP as PNG
        return new File([b], `${f.name.replace(/\.[^.]+$/, '')}.${ext}`, { type: b.type });
      }
    }
  }
  bmp.close();
  throw new Error('This photo could not be made small enough. Please choose another one.');
}

/** Shrinks photos, uploads the file to Supabase Storage and returns its public address. */
export async function uploadMedia(folder: string, file: File): Promise<{ url: string; error: null } | { url: null; error: string }> {
  try {
    const f = await shrinkPhoto(file);
    const bucket = supabaseBrowser().storage.from('media');
    const path = `${folder}/${Date.now()}-${f.name.replace(/[^a-z0-9.]+/gi, '-')}`;
    const { error } = await bucket.upload(path, f, { cacheControl: '31536000', contentType: f.type || undefined });
    if (error) return { url: null, error: error.message };
    return { url: bucket.getPublicUrl(path).data.publicUrl, error: null };
  } catch (e) {
    return { url: null, error: e instanceof Error ? e.message : 'Upload failed.' };
  }
}
