import type { Metadata } from 'next';
import { DM_Sans, JetBrains_Mono, Instrument_Serif } from 'next/font/google';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  weight: '400',
  style: 'italic',
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Daniyal Ahmed — Modern Web App Developer',
  description: 'Portfolio of Daniyal Ahmed, a modern web app developer specializing in Next.js, React, and beautiful UI/UX.',
  openGraph: {
    title: 'Daniyal Ahmed — Modern Web App Developer',
    description: 'Portfolio of Daniyal Ahmed, a modern web app developer specializing in Next.js, React, and beautiful UI/UX.',
    url: 'https://daniyal-portfolio.com',
    siteName: 'Daniyal Ahmed Portfolio',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Daniyal Ahmed",
  "jobTitle": "Modern Web App Developer",
  "url": "https://daniyal-portfolio.com"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang= "en" className = "dark scroll-smooth" >
      <head>
      <script
          type="application/ld+json"
  dangerouslySetInnerHTML = {{ __html: JSON.stringify(jsonLd) }
}
        />
  </head>
  < body className = {`${dmSans.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} antialiased`}>
    { children }
    </body>
    </html>
  );
}
