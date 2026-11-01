/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/tu_cloud_name/**",
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "16mb", // 3 fotos de hasta 5 MB + datos del formulario
    },
  },
};

export default nextConfig;
