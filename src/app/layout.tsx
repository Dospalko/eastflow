import type { Metadata } from 'next';
import { IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-mono',
});

const SITE_TITLE = 'EastFlow AI: implementácia AI do procesov na východe Slovenska';
const SITE_DESC =
  'Vývojári z Košíc a Prešova, ktorí prídu priamo do vašej firmy, zmapujú pomalé procesy a zapoja AI automatizáciu do ERP a CRM do 14 dní.';

export const metadata: Metadata = {
  metadataBase: new URL('https://eastflow.sk'),
  title: SITE_TITLE,
  description: SITE_DESC,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'sk_SK',
    url: 'https://eastflow.sk/',
    siteName: 'EastFlow AI',
    title: SITE_TITLE,
    description: SITE_DESC,
    images: [
      {
        url: '/share.jpg',
        width: 1440,
        height: 900,
        alt: 'EastFlow AI — Implementácia AI do firemných procesov',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESC,
    images: ['/share.jpg'],
  },
  icons: {
    icon: '/favicon.svg',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://eastflow.sk/#organization',
      name: 'EastFlow AI',
      url: 'https://eastflow.sk/',
      areaServed: ['Košice', 'Prešov', 'Východné Slovensko'],
      description: SITE_DESC,
    },
    {
      '@type': 'WebSite',
      '@id': 'https://eastflow.sk/#website',
      url: 'https://eastflow.sk/',
      name: 'EastFlow AI',
      publisher: { '@id': 'https://eastflow.sk/#organization' },
      inLanguage: 'sk-SK',
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sk" className={`${ibmPlexSans.variable} ${ibmPlexMono.variable}`}>
      <body className="bg-[#f4f4f0] text-[#141413] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
