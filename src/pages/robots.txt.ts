import type { APIRoute } from 'astro';
import { withBase } from '../config';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://example.com');
  const body = `User-agent: *
Allow: /

Sitemap: ${new URL(withBase('/sitemap-index.xml'), base).href}
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
