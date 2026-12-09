import { AI_CRAWLERS } from './crawlers';

// Served at /robots.txt. Search engines can crawl and list the site; AI crawlers are asked to stay out.
// Well-behaved crawlers follow this. It isn't a lock: anyone can still open the page.

export default function robots() {
  return {
    rules: [
      { userAgent: AI_CRAWLERS, disallow: '/' },
      { userAgent: '*', allow: '/' },
    ],
  };
}
