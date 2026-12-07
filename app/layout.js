import { DM_Sans, Pixelify_Sans, Press_Start_2P } from 'next/font/google';
import './globals.css';

// The three typefaces from the design artifact. next/font downloads them at build time and
// serves them from glitchfix.dev, so visitors' browsers never call Google.
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' });
const pixelify = Pixelify_Sans({ subsets: ['latin'], variable: '--font-pixelify', display: 'swap' });
const pressStart = Press_Start_2P({ subsets: ['latin'], weight: '400', variable: '--font-press-start', display: 'swap' });

export const metadata = {
  title: 'GlitchFix.Dev AI Game Jam',
  description:
    'Your pod of three ships a real video game with AI in 14 live hours. Two designers coach you. No coding needed.',
};

export const viewport = {
  themeColor: '#14121F',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${pixelify.variable} ${pressStart.variable}`}>
      <body>{children}</body>
    </html>
  );
}
