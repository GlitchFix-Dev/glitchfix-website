// Crawlers and scraping tools the site turns away. robots.js asks them to stay out; proxy.js refuses them.

// AI crawlers, matched by name in the User-Agent. Googlebot, Bingbot and Applebot (search) are not on this list.
export const AI_CRAWLERS = [
  // OpenAI
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  // Anthropic
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'Claude-Web',
  'anthropic-ai',
  // Google's AI training (Gemini). Googlebot, used for search, is not blocked.
  'Google-Extended',
  // Apple's AI training. Applebot, used for search, is not blocked.
  'Applebot-Extended',
  // Meta
  'meta-externalagent',
  'Meta-ExternalFetcher',
  'FacebookBot',
  // Others
  'CCBot',
  'PerplexityBot',
  'Perplexity-User',
  'Bytespider',
  'Amazonbot',
  'cohere-ai',
  'cohere-training-data-crawler',
  'MistralAI-User',
  'AI2Bot',
  'Diffbot',
  'YouBot',
  'DuckAssistBot',
  'ImagesiftBot',
  'Timpibot',
  'omgili',
];

// Common scraping tools and headless browsers. Real visitors and link previews
// (Discord, Slack, LinkedIn, iMessage) don't use these.
export const SCRAPER_TOOLS = [
  'python-requests',
  'python-urllib',
  'python-httpx',
  'aiohttp',
  'Scrapy',
  'curl',
  'Wget',
  'Go-http-client',
  'node-fetch',
  'axios',
  'undici',
  'okhttp',
  'libwww-perl',
  'HTTrack',
  'HeadlessChrome',
  'PhantomJS',
  'Puppeteer',
  'Playwright',
  'Selenium',
];
