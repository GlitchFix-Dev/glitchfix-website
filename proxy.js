import { NextResponse } from 'next/server';
import { AI_CRAWLERS, SCRAPER_TOOLS } from './app/crawlers';

// Runs before every request. Known AI crawlers and scraping tools get a 403 instead of the page.
// This stops bots that say who they are; a scraper that pretends to be a normal browser still gets through.
const BLOCKED = new RegExp(
  [...AI_CRAWLERS, ...SCRAPER_TOOLS].map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'),
  'i',
);

export function proxy(request) {
  const userAgent = request.headers.get('user-agent') || '';
  // No User-Agent at all is almost always a script.
  if (!userAgent || BLOCKED.test(userAgent)) {
    return new NextResponse('Automated access is not allowed.', {
      status: 403,
      headers: { 'X-Robots-Tag': 'noai, noimageai' },
    });
  }
  return NextResponse.next();
}

// robots.txt stays readable for everyone, so bots can see the rules. Next's own build files are skipped.
export const config = {
  matcher: ['/((?!robots\\.txt|_next/static|_next/image|favicon\\.ico).*)'],
};
