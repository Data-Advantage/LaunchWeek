/** @type {import('next').NextConfig} */
// Static export, served by a Cloudflare Worker (see wrangler.jsonc and worker/index.ts).
// The worker also handles the launchweek.ai -> www.launchweek.ai redirect and /api routes.
const nextConfig = {
  output: "export",
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
