import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

// Until launch, the public domain shows only the holding page (app/coming-soon).
// To open the full site, set COMING_SOON=off in Vercel and redeploy.
const LAUNCH_HOSTS = ['theredseainstitute.org', 'www.theredseainstitute.org'];

const HOLDING: Record<string, string> = {
  '/': '/coming-soon',
  '/robots.txt': '/coming-soon/robots',
  '/sitemap.xml': '/coming-soon/sitemap',
};

function holdingPage(req: NextRequest) {
  const url = req.nextUrl.clone();
  const target = HOLDING[url.pathname];
  if (target) {
    url.pathname = target;
    return NextResponse.rewrite(url);
  }
  url.pathname = '/';
  url.search = '';
  return NextResponse.redirect(url, 307);
}

// Keeps the login session fresh and protects everything under /admin.
export async function middleware(req: NextRequest) {
  if (!req.nextUrl.pathname.startsWith('/admin')) {
    const host = (req.headers.get('host') ?? '').toLowerCase().split(':')[0];
    const holding = process.env.COMING_SOON !== 'off' && LAUNCH_HOSTS.includes(host);
    return holding ? holdingPage(req) : NextResponse.next();
  }

  let res = NextResponse.next({ request: req });
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return res;

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => req.cookies.getAll(),
        setAll: (list: { name: string; value: string; options?: any }[]) => {
          list.forEach(({ name, value }) => req.cookies.set(name, value));
          res = NextResponse.next({ request: req });
          list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
        },
      },
    }
  );
  const { data: { user } } = await supabase.auth.getUser();
  const path = req.nextUrl.pathname;
  const isAdmin = path.startsWith('/admin');
  const isLogin = path === '/admin/login';
  if (isAdmin && !isLogin && !user) {
    const url = req.nextUrl.clone();
    url.pathname = '/admin/login';
    return NextResponse.redirect(url);
  }
  return res;
}

export const config = {
  matcher: ['/admin/:path*', '/((?!_next/|api/|brand/|icon|opengraph-image|favicon.ico).*)'],
};
