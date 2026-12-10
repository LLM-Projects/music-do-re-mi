// next.config.mjs
// Next.js build settings.
/** @type {import('next').NextConfig} */
const nextConfig = {
  // NOTE: these two switches make the build IGNORE lint and TypeScript errors, so
  // mistakes can reach the live site silently. `npx tsc --noEmit` currently passes
  // with zero errors, so you can safely set both to false (recommended) to get
  // errors reported at build time.
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // Required for a static export: Next's image optimiser needs a server.
    // Side effect: images are NOT resized/compressed, so keep files in
    // public/assets small (several photos are 2-4 MB and the .HEIC files can't
    // display in most browsers at all).
    unoptimized: true,
  },
  // Build a fully static site into ./out (what the GitHub Pages workflow uploads).
  output: 'export',
};

export default nextConfig;
