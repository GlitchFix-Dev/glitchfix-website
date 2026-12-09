/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Don't write AGENTS.md / upgrade notes into the repo on every dev run.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Every response, including images and scripts, tells crawlers not to index it or use it for AI.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive, nosnippet, noimageindex, noai, noimageai' }],
      },
    ];
  },
};

export default nextConfig;
