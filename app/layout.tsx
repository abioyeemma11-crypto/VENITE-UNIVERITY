import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Configure Google Fonts
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Venite University | Pursuing Excellence, Empowering Leaders',
  description: 'A modern, professional university info portal. Discover our world-class academic programs, elite scholarships, dynamic campus life, and pioneering research.',
  metadataBase: new URL('https://venite.edu'),
  openGraph: {
    title: 'Venite University | Pursuing Excellence, Empowering Leaders',
    description: 'Discover your pathway to global academic recognition at Venite University.',
    images: ['https://picsum.photos/seed/venite_campus/1200/630'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Venite University',
    description: 'Pioneering research and elite instruction for the next generation of global leaders.',
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 antialiased selection:bg-blue-600 selection:text-white transition-colors duration-300 flex flex-col min-h-screen">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="grow">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
