import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Sudheer Kumar | Web Developer',
  description: 'Web Developer specializing in WordPress, Wix Studio, Shopify and Next.js.',
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/favicon.svg', type: 'image/svg+xml' }], apple: '/apple-touch-icon.png' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
