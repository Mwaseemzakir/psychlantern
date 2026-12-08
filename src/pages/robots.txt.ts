// /robots.txt, generated so the sitemap URL always follows SITE.url in src/config.ts.
import { absoluteUrl } from '../lib/url';

export function GET() {
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('/sitemap-index.xml')}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
