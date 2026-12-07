/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Don't write AGENTS.md / upgrade notes into the repo on every dev run.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
