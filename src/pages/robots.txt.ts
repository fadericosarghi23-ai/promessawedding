import type { APIRoute } from 'astro';

/** robots.txt generato, così la sitemap segue Astro.site (e quindi SITE_URL) */
export const GET: APIRoute = ({ site }) => {
  const base = site?.href ?? 'https://www.promessawedding.it/';
  return new Response(
    `User-agent: *\nAllow: /\nDisallow: /privacy\n\nSitemap: ${new URL('sitemap-index.xml', base).href}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
};
