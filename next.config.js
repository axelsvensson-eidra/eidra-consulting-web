/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  // Set BASE_PATH env var when deploying to GitHub Pages sub-path.
  // Leave unset (or empty) when using a custom domain.
  basePath: process.env.BASE_PATH || '',
  assetPrefix: process.env.BASE_PATH || '',
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
