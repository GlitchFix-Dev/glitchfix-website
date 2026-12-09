/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Don't write AGENTS.md / upgrade notes into the repo on every dev run.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Every response, including images and scripts, asks AI tools not to use it. Search indexing is allowed.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noai, noimageai' }],
      },
    ];
  },
};

export default nextConfig;
