'use client';
import { useState } from 'react';
import { uploadMedia } from '@/lib/upload';

/** Uploads a file to Supabase Storage straight from the browser and stores its public URL in a hidden field. */
export default function FileField({ name, label, initial = '', accept = 'image/*', folder = 'uploads', hint }:
  { name: string; label: string; initial?: string | null; accept?: string; folder?: string; hint?: string }) {
  const [url, setUrl] = useState(initial ?? '');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const isImg = accept.startsWith('image');

  const onFile = async (f: File) => {
    setBusy(true); setErr('');
    const { url: saved, error } = await uploadMedia(folder, f);
    setBusy(false);
    if (error !== null) return setErr(error);
    setUrl(saved);
  };

  return (
    <div>
      <label>{label}</label>
      {url && (isImg
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={url} alt="" style={{ maxWidth: 220, maxHeight: 160, marginBottom: 8, border: '1px solid #ddd' }} />
        : <p style={{ marginBottom: 8 }}><a href={url} target="_blank" rel="noopener">View Uploaded File</a></p>)}
      <input type="file" accept={accept} onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); }} />
      {busy && <span className="hint"> Uploading…</span>}
      {url && <button type="button" className="btn ghost sm" style={{ marginLeft: 10 }} onClick={() => setUrl('')}>Remove</button>}
      {err && <p className="note err">{err}</p>}
      {hint && <p className="hint">{hint}</p>}
      {isImg && <p className="hint">Large photos are made smaller automatically (under 200 KB).</p>}
      <input type="hidden" name={name} value={url} />
    </div>
  );
}
