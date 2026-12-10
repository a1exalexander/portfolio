import type { Metadata } from 'next';
import Script from 'next/script';
import { GeistSans } from 'geist/font/sans';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { PHProvider } from './providers';
import { ThemeProvider } from '@/context';
import { Footer, Header } from '../components';
import './globals.css';

const GOOGLE_ADS_ID = 'AW-18213227098';
const GOOGLE_ADS_SHOPS_ID = 'AW-18627903018'; // "Online Shops" account, /online-shops

export const metadata: Metadata = {
  metadataBase: new URL('https://www.sashkoratushnyi.com'),
};

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    var resolved = stored === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <PHProvider>
        <ThemeProvider>
          <body className={GeistSans.className}>
            <Header />
            {children}
            <Footer />
            <SpeedInsights />
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-ads-gtag" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GOOGLE_ADS_ID}');
                gtag('config', '${GOOGLE_ADS_SHOPS_ID}');
              `}
            </Script>
          </body>
        </ThemeProvider>
      </PHProvider>
    </html>
  );
}
