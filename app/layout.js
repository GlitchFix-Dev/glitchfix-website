import { DM_Sans, Pixelify_Sans, Press_Start_2P, Orbitron } from 'next/font/google';
import './globals.css';
import PixelCursor from './PixelCursor';
import NavLaser from './NavLaser';

// The three typefaces from the design artifact, plus Orbitron for the hero title. next/font downloads them at build time and
// serves them from glitchfix.dev, so visitors' browsers never call Google.
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' });
const pixelify = Pixelify_Sans({ subsets: ['latin'], variable: '--font-pixelify', display: 'swap' });
const orbitron = Orbitron({ subsets: ['latin'], weight: '800', variable: '--font-orbitron', display: 'swap' });
const pressStart = Press_Start_2P({ subsets: ['latin'], weight: '400', variable: '--font-press-start', display: 'swap' });

export const metadata = {
  title: 'GlitchFix.Dev AI Game Jam',
  description:
    'Your pod of three ships a real video game with AI in 14 live hours. Two designers coach you. No coding experience needed.',
  // Ask search engines and AI crawlers not to index the page or follow its links. robots.js and the
  // X-Robots-Tag header in next.config.mjs say the same thing.
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
    nocache: true,
  },
  other: {
    robots: 'noai, noimageai',
  },
};

export const viewport = {
  themeColor: '#14121F',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${pixelify.variable} ${pressStart.variable} ${orbitron.variable}`}>
      <body>
        {children}
        <PixelCursor />
        <NavLaser />
      </body>
    </html>
  );
}
