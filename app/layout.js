import Script from 'next/script';
import { Cinzel, Inter, Press_Start_2P } from 'next/font/google';
import './globals.css';

// next/font downloads these at build time and serves them from glitchfix.dev,
// so visitors' browsers never call Google.
// Type is Apple-like: SF Pro on Apple devices, Inter everywhere else.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
// Cinzel is a Trajan-style serif, close to the Final Fantasy logo lettering. Headlines only.
const cinzel = Cinzel({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-ff', display: 'swap' });
// The pixel font is only used for the GlitchFix.Dev logo and the game score.
const pressStart = Press_Start_2P({ subsets: ['latin'], weight: '400', variable: '--font-pixel', display: 'swap' });

export const metadata = {
  title: 'GlitchFix.Dev AI Game Jam',
  description:
    'Your pod of three ships a real video game with AI in 14 live hours. Two designers coach you. No coding needed.',
};

export const viewport = {
  themeColor: '#000000',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${pressStart.variable} ${cinzel.variable}`}>
      <body>
        {children}
        {/* Spellcasts micro-effects, recoloured to the GlitchFix palette. Wires up every
            data-spell / data-spell-hover element once the page is interactive. */}
        <Script src="/spellcasts.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
