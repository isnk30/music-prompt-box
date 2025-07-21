import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export const metadata = {
  openGraph: {
    images: [
      {
        url: '/Desktop - 2.png',
        width: 1200,
        height: 630,
        alt: 'Music Prompt Social Image',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/Desktop - 2.png'],
  },
};

export default nextConfig;
