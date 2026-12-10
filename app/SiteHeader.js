// The site header, shared by the homepage and the rules page so the navigation is the same everywhere.
// On the homepage the links scroll to each section; on other pages they go back to that section of the homepage.

import { HOP_URL, DISCORD_URL } from './links';

const NAV = [
  ['#how', 'How it works'],
  ['#schedule', 'Schedule'],
  ['#included', "What's included"],
  ['#faq', 'FAQ'],
];

export function Logo() {
  return (
    <>
      GlitchFix<span className="lime">.Dev</span>
    </>
  );
}

function LogoShape({ cutId, className = '' }) {
  return (
    <svg className={`logo-mark ${className}`} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <mask id={cutId}>
          <rect width="100" height="100" fill="#fff" />
          <path d="M25 41 C26 33 36 28 48.5 28 C61 28 71 33 72 41 Q48.5 35 25 41 Z" fill="#000" />
          <path d="M37 47 Q36 44 40 44 L58 44 Q62 44 61 47 L51 55 Q49.5 56.5 48 55 Z" fill="#000" />
          <path d="M35.5 61 L47.5 61 L47.5 83 Q42 85 38.5 82.5 Z" fill="#000" />
          <path d="M49.5 61 L61.5 61 L58.5 82.5 Q55 85 49.5 83 Z" fill="#000" />
        </mask>
      </defs>
      <path d="M17 24 Q48.5 4 80 24" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <rect x="9" y="19" width="10" height="16" rx="2.5" fill="currentColor" />
      <rect x="78" y="19" width="10" height="16" rx="2.5" fill="currentColor" />
      <path
        d="M20 30 Q48.5 10 77 30 C86 40 88 52 86 62 C84 78 70 88 48.5 88 C27 88 13 78 11 62 C9 52 11 40 20 30 Z"
        fill="currentColor"
        mask={`url(#${cutId})`}
      />
    </svg>
  );
}

// The header mark glitches like the heading letters: the mark jolts while lime and pink slices flicker.
function LogoMark() {
  return (
    <span className="logo-glitch" aria-hidden="true">
      <LogoShape cutId="logo-cut" />
      <LogoShape cutId="logo-cut-lime" className="logo-ghost logo-ghost-lime" />
      <LogoShape cutId="logo-cut-pink" className="logo-ghost logo-ghost-pink" />
    </span>
  );
}

export default function SiteHeader({ home = false }) {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a href={home ? '#top' : '/'} className="logo">
          <LogoMark />
          <span>
            <Logo />
          </span>
        </a>
        <nav aria-label="Main" className="nav">
          {NAV.map(([href, label]) => (
            <a key={href} href={home ? href : `/${href}`} className="nav-link">
              {label}
            </a>
          ))}
          <a href={DISCORD_URL} className="btn btn-outline btn-sm" target="_blank" rel="noopener noreferrer">
            Join the Discord
          </a>
          <a href={HOP_URL} className="btn btn-primary btn-sm">
            Register on Hop
          </a>
        </nav>
      </div>
    </header>
  );
}
