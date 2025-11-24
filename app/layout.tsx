import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'BMW ECU Programming & Tuning | Specialist',
  description:
    'Professional BMW ECU programming: MS41, MS42, MS43, ME7.2. Tuning, immo off, pops & bangs, hard cut, EWS delete, diagnostics.',
  metadataBase: new URL('https://agentic-edfe4fb3.vercel.app'),
  openGraph: {
    title: 'BMW ECU Programming & Tuning',
    description: 'Specialist services for MS41, MS42, MS43, ME7.2',
    url: 'https://agentic-edfe4fb3.vercel.app',
    siteName: 'BMW ECU Tuning Specialist',
    images: [
      {
        url:
          'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1600&auto=format&fit=crop',
        width: 1200,
        height: 630,
        alt: 'BMW ECU Tuning',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  themeColor: '#0b0f1a',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-background`}>
        <header className="sticky top-0 z-50 backdrop-blur bg-background/60 border-b border-white/10">
          <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-neon/80 to-accent/60 shadow-neon" />
              <span className="text-white font-semibold tracking-wide">ECU Tuning Specialist</span>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
              <a href="#services" className="hover:text-neon">Services</a>
              <a href="#supported" className="hover:text-neon">Supported ECUs</a>
              <a href="#about" className="hover:text-neon">About</a>
              <a href="#portfolio" className="hover:text-neon">Portfolio</a>
              <a href="#contact" className="hover:text-neon">Contact</a>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-10 md:py-16">{children}</main>
        <footer className="border-t border-white/10 py-8 text-center text-white/60">
          ? {new Date().getFullYear()} BMW ECU Tuning Specialist
        </footer>
      </body>
    </html>
  );
}
