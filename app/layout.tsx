// app/layout.tsx
import type { Metadata } from 'next';
import '../styles/globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ThemeProvider } from '@/components/layout/ThemeProvider';

export const metadata: Metadata = {
  title: {
    default: 'ToolsRanked — AI Tools & Tech Reviews for Builders',
    template: '%s | ToolsRanked',
  },
  description:
    'In-depth reviews, comparisons, and guides for the AI tools, SaaS products, and developer platforms shaping the future. For founders, engineers, and creators.',
  keywords: ['AI tools', 'SaaS reviews', 'tech blog', 'artificial intelligence', 'developer tools', 'startup tools'],
  authors: [{ name: 'ToolsRanked' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://toolsranked.com',
    siteName: 'ToolsRanked',
    title: 'ToolsRanked — AI Tools & Tech Reviews for Builders',
    description: 'In-depth reviews, comparisons, and guides for the AI tools shaping the future.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ToolsRanked',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ToolsRanked',
    description: 'AI Tools & Tech Reviews for Builders',
    creator: '@toolsranked',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="noise-overlay antialiased">
        <ThemeProvider>
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
