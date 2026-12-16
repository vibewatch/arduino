import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/globals.css';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f6eddd',
  colorScheme: 'light',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://arduino.genisisiq.com'),
  title: 'Learn Arduino — interactive 3D lessons for beginners',
  description:
    'Learn Arduino on an interactive 3D board: wire LEDs, buttons, sensors, motors and servos, then run the code and watch it work. 16 free beginner lessons.',
  applicationName: 'Learn Arduino',
  authors: [{ name: 'Dilum Sanjaya' }],
  appleWebApp: {
    title: 'Learn Arduino',
  },
  icons: {
    icon: [
      { url: `${basePath}/favicon.ico`, sizes: '48x48' },
      { url: `${basePath}/favicon.svg`, type: 'image/svg+xml' },
    ],
    apple: `${basePath}/apple-touch-icon.png`,
  },
  manifest: `${basePath}/site.webmanifest`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="is-loading" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href={`${basePath}/assets/barlow-semi-condensed-latin-600-normal-BkLiAYu4.woff2`}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href={`${basePath}/assets/barlow-semi-condensed-latin-500-normal-G0uxJNrM.woff2`}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
