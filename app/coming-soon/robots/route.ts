// Served at theredseainstitute.org/robots.txt until launch. See middleware.ts.
export const dynamic = 'force-static';
const BODY = 'User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: https://theredseainstitute.org/sitemap.xml\n';
export function GET() { return new Response(BODY, { headers: { 'content-type': 'text/plain; charset=utf-8' } }); }
