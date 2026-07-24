/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // All assets are local SVGs, so no remote patterns are required.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
