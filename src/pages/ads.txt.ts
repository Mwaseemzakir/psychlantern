// /ads.txt, generated from the publisher ID in src/config.ts.
import { ADSENSE } from '../config';

export function GET() {
  const pub = ADSENSE.publisherId.replace(/^ca-/, '');
  const body = pub ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n` : '# No ad sellers authorized yet.\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
