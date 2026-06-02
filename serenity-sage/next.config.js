/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Lint is enforced in the editor / CI, never blocks a production deploy.
  eslint: { ignoreDuringBuilds: true },
};

module.exports = nextConfig;
