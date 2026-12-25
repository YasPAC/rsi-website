// Served at theredseainstitute.org/sitemap.xml until launch. See middleware.ts.
export const dynamic = 'force-static';
const BODY = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://theredseainstitute.org/</loc></url></urlset>\n';
export function GET() { return new Response(BODY, { headers: { 'content-type': 'application/xml; charset=utf-8' } }); }
