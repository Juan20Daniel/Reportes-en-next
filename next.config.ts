import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
     remotePatterns: [
      {
        protocol: 'http',
        hostname: '192.168.92.89',
        port: '3002',
        pathname: '/api/v1/image/*'
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3002',
        pathname: '/api/v1/image/*'
      }
     ]
  },
};

export default nextConfig;
