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
        // Solo fotos de nuestra cuenta (CLOUDINARY_CLOUD_NAME en .env.local / Render)
        pathname: process.env.CLOUDINARY_CLOUD_NAME
          ? `/${process.env.CLOUDINARY_CLOUD_NAME}/**`
          : "/**",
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
