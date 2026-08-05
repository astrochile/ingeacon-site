/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },

  async redirects() {
    return [
      {
        source: "/webmail",
        destination: "https://webmail.ingeaconchile.cl",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
