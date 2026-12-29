import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import '@/styles/metro.css';
import { ThemeProvider } from '@/components/metro';
import { MetroLoader } from '@/components/MetroLoader';

export const metadata: Metadata = {
  title: 'faturnangin — Fullstack Developer | Retail, Finance & AI-Native',
  description:
    'Portfolio of faturnangin, a Fullstack Developer with 3+ years experience specializing in Retail & Finance domains, Web Marketplaces, ERP systems, and native AI adoption (agentic coding).',
  openGraph: {
    title: 'faturnangin — Fullstack Developer | Retail, Finance & AI-Native',
    description:
      '3+ years turning retail & finance business needs into web marketplaces and ERP systems — accelerated with agentic coding.',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/projects/erp.jpg', width: 1200, height: 675, alt: 'faturnangin portfolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'faturnangin — Fullstack Developer',
    description: 'Retail, Finance, Web Marketplaces, ERP & AI-Native Delivery.',
    images: ['/projects/erp.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-depth="flat3d"
      data-blur="on"
      data-palette="blue"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var r = document.documentElement;
                var t = localStorage.getItem('metro-ui-theme');
                var d = localStorage.getItem('metro-ui-depth');
                var b = localStorage.getItem('metro-ui-blur');
                var p = localStorage.getItem('metro-ui-palette');
                if (t) r.setAttribute('data-theme', t);
                if (d) r.setAttribute('data-depth', d);
                if (b) r.setAttribute('data-blur', b);
                if (p) r.setAttribute('data-palette', p);
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider defaultTheme="light" defaultDepth="flat3d" defaultBlur="on" defaultPalette="blue">
          <MetroLoader />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
