// Served at /robots.txt. Asks every crawler, search engines and AI crawlers alike, not to crawl the site.
// Well-behaved crawlers follow this. It isn't a lock: anyone can still open the page.
export default function robots() {
  return {
    rules: [{ userAgent: '*', disallow: '/' }],
  };
}
