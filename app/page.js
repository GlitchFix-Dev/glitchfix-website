// GlitchFix.Dev AI Game Jam landing page.
// Layout, colours and type follow the "GlitchFix.Dev AI Game Jam — Event Page" design artifact.
// Where the artifact has placeholders ([Start date], [Hop event link], [seat count] …) this page
// uses the real values below.

import Court from './Court';
import LadderLaser from './LadderLaser';

// One letter of the hero title with a glitch flicker. The copies drawn on top are hidden from screen readers.
function Glitch({ children, delay = 0 }) {
  return (
    <span className="glitch" data-text={children} style={{ '--glitch-delay': `${delay}s` }}>
      {children}
    </span>
  );
}

const HOP_URL = 'https://hop.designbuddies.community/group-sessions/b5de26a3-4bd3-44d9-80d5-dbcec1ede15d';
const DISCORD_URL = 'https://discord.gg/pFPkVTbEX';
// Contact links. Each one only shows on the page once it's filled in.
const CONTACT_EMAIL = ''; // e.g. 'hello@glitchfix.dev' once there's an inbox
const LINKEDIN_NAME = 'Matthew J. Galley';
const LINKEDIN_URL = 'https://www.linkedin.com/in/matthew-j-galley';
// TODO before launch: dates are set once enough people have signed up. When they're known, replace DATES with e.g. 'March 6 – 20'.
const DATES = 'Dates announced once the jam fills';
const RULES_URL = '/rules';

const NAV = [
  ['#how', 'How it works'],
  ['#schedule', 'Schedule'],
  ['#included', "What's included"],
  ['#faq', 'FAQ'],
];

const TAKEAWAYS = [
  ['A live game', ' with real players'],
  ['Code you own', ''],
  ['A case study', ' with real metrics'],
  ['Confidence', ' to present your decisions'],
];

const SCHOOL_VS_JAM = [
  ["You're the designer.", "You're the designer, PM, engineer and owner."],
  ["You polish until it's perfect.", 'You ship fast, then improve.'],
  ['Your designs stay in Figma.', 'Your work ships to real players.'],
  ['You present for a grade.', 'You present decisions and win people over.'],
  ['Feedback comes from a critique.', 'Feedback comes from real users and metrics.'],
];

const SKILLS = [
  ['Present decisions with confidence', 'Explain your choices and bring people with you.'],
  ['Move fast to the outcome', 'Ship something that works, then improve it.'],
  ['Wear every hat', 'Designer, PM, engineer and product owner.'],
  ['Get real users and metrics', "Find players, track what they do, decide what's next."],
  ['Collaborate with influence', 'Negotiate tradeoffs with other pods as an equal.'],
  ['Build with AI', 'Turn ideas into working features. No coding experience needed.'],
];

const LEVELS = [
  ['Join a pod of three', "Form one at kickoff, or we'll place you."],
  ['Own one part of the game', 'Gameplay, multiplayer or look and feel.'],
  ['Ship in two sprints', 'Plan, build with AI and ship to real players.'],
  ['Get coached throughout', 'Two designers in every session and on Discord.'],
];

const WEEKS = [
  {
    title: 'Week 1 · Sprint 1',
    accent: 'lime',
    days: [
      ['Fri', <><b>Kickoff</b> · 2 hrs</>],
      ['Sat–Sun', 'Build with your pod'],
      ['Mon', 'Check-in · 90 min'],
      ['Tue–Thu', 'Office hours · 1 hr'],
      ['Fri', <><b>Sprint 1 review</b> · 2 hrs</>],
    ],
  },
  {
    title: 'Week 2 · Sprint 2',
    accent: 'pink',
    days: [
      ['Sat–Sun', 'Build with your pod'],
      ['Mon', 'Sprint 2 kickoff · 90 min'],
      ['Tue', 'Office hours · 1 hr'],
      ['Wed', <><b>Case study session</b> · 1 hr</>],
      ['Fri', <><b>Final showcase</b> · 2 hrs, then we play</>],
    ],
  },
];

const TOOLS = ['Claude Code', 'GitHub', 'Vercel', 'Supabase', 'Linear', 'Discord', 'PostHog', 'shadcn/ui', 'Figma'];

const INCLUDED = [
  '14 live hours of sessions and office hours',
  'Coaching from two experienced designers',
  'Discord support between sessions',
  '$85 in tools and hosting, including a month of Claude',
  '$25 back when you finish with your pod',
];

const RULES = [
  ['1. Be kind', "We're all learning together."],
  ['2. Tools are for the jam', 'Use them for your game and case study only.'],
  ['3. Finish for the rebate', 'Stay through both sprints and present at the showcase.'],
  ['4. Show your work', 'Put the game, code and case study in your portfolio.'],
];

const FAQ = [
  ['Do I need to know how to code?', 'No. AI does the heavy lifting, and we help you set up at kickoff.'],
  ["Is this for me if I'm early in my career?", 'Yes. It was built for you.'],
  ['How much time does it take?', '14 live hours over two weeks, plus build time with your pod whenever suits you.'],
  [
    'When are the live sessions?',
    "We group people in similar time zones and set session times that work for everyone in the group.",
  ],
  [
    'What is Hop?',
    <>
      Hop is where the jam is hosted: you register there and join the live sessions. Need an invite link to get into Hop
      faster? <a href={DISCORD_URL}>Message us on Discord</a>.
    </>,
  ],
  ["I don't have a pod. Is that OK?", "Most people don't. We'll place you in one at kickoff."],
  ['What if I miss a session?', 'Let your pod know and catch up on Discord.'],
];

function Logo() {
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

function Bullet() {
  return <span aria-hidden="true" className="bullet" />;
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="wrap header-row">
          <a href="#top" className="logo">
            <LogoMark />
            <span>
              <Logo />
            </span>
          </a>
          <nav aria-label="Main" className="nav">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="nav-link">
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

      <main>
        {/* The game is the hero: a full-width stage at the very top, with the intro just below it. */}
        <section id="top" className="game-hero">
          <Court />
          <a href="#intro" className="game-hero-cue">
            About the jam <span aria-hidden="true">↓</span>
          </a>
        </section>

        <section id="intro" className="wrap hero">
          <div className="hero-copy">
            <p className="eyebrow">A guided AI build for designers · 14 live hours</p>
            {/* Pixel filter for the hero title: samples the text on a 3px grid, makes each sample fully
                solid or fully empty (so edges stay crisp, not fuzzy), then grows it into a 3px square. */}
            <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
              <filter id="soft-pixel" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
                <feFlood x="1" y="1" width="1" height="1" floodColor="#000" />
                <feComposite width="3" height="3" />
                <feTile result="grid" />
                <feComposite in="SourceGraphic" in2="grid" operator="in" />
                <feComponentTransfer>
                  <feFuncA type="discrete" tableValues="0 1" />
                </feComponentTransfer>
                <feMorphology operator="dilate" radius="1" />
              </filter>
              {/* Finer 2px version for the smaller section headings, so dots and thin strokes survive. */}
              <filter id="pixel-fine" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
                <feFlood x="0" y="0" width="1" height="1" floodColor="#000" />
                <feComposite width="2" height="2" />
                <feTile result="grid" />
                <feComposite in="SourceGraphic" in2="grid" operator="in" />
                <feComponentTransfer>
                  <feFuncA type="discrete" tableValues="0 0 1 1 1" />
                </feComponentTransfer>
                <feOffset dx="0.5" dy="0.5" result="dot" />
                <feMorphology in="dot" operator="dilate" radius="0.5" />
              </filter>
            </svg>
            <h1 className="hero-title">
              <Glitch>G</Glitch>et the real-<Glitch delay={1.3}>w</Glitch>orld experience that sets you ap
              <Glitch delay={2.4}>a</Glitch>rt.
            </h1>
            <p className="hero-lede">
              Your pod of three ships a real video game with AI in 14 live hours. Two designers coach you. No coding
              needed.
            </p>
            <p className="eyebrow hero-kicker">You walk away with</p>
            <ul className="takeaways">
              {TAKEAWAYS.map(([bold, rest]) => (
                <li key={bold}>
                  <Bullet />
                  <span>
                    <b>{bold}</b>
                    {rest}
                  </span>
                </li>
              ))}
            </ul>
            <div className="hero-ctas">
              <a href="#register" className="btn btn-primary">
                Save your spot
              </a>
              <a href="#how" className="btn btn-outline">
                See how it works
              </a>
            </div>
            <p className="hero-meta">{DATES} · 14 live hours over two weeks · 2 designer coaches · Online</p>
          </div>
        </section>

        <section className="light">
          <div className="wrap section-short">
            <p className="eyebrow">Level up</p>
            <h2 className="h2 vs-title">
              <Glitch delay={0.4}>Y</Glitch>ou&apos;re ready. You just need the <Glitch delay={2.1}>r</Glitch>eps.
            </h2>
            <div className="vs-head">
              <p className="vs-school">In school</p>
              <p className="vs-jam">In the jam</p>
            </div>
            {SCHOOL_VS_JAM.map(([school, jam]) => (
              <div key={school} className="vs-row">
                <p className="vs-school">{school}</p>
                <p className="vs-jam">{jam}</p>
              </div>
            ))}
            <p className="vs-close">Real stakes, real decisions, real confidence. Extra lives not included.</p>
          </div>
        </section>

        <section className="band-raised">
          <div className="wrap section">
            <p className="eyebrow">Skill tree</p>
            <h2 className="h2 h2-tight">
              <Glitch delay={1}>P</Glitch>ut your skills to work and build confidence <Glitch delay={3}>f</Glitch>ast
            </h2>
            <p className="lede">You&apos;re already good at design. This is where you get the reps.</p>
            <div className="grid grid-skills">
              {SKILLS.map(([title, body], i) => (
                <div key={title} className="card card-night">
                  <p className="card-num">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="card-title">{title}</h3>
                  <p className="card-body">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="wrap section">
          <p className="eyebrow">Game plan</p>
          <h2 className="h2">
            <Glitch delay={0.6}>W</Glitch>ork like a real product <Glitch delay={2.6}>t</Glitch>eam, with you in the lead
          </h2>
          <div className="grid grid-levels">
            {LEVELS.map(([title, body], i) => (
              <div key={title} className="card card-raised">
                <p className="card-num">Level {i + 1}</p>
                <h3 className="card-title">{title}</h3>
                <p className="card-body">{body}</p>
              </div>
            ))}
          </div>
          <LadderLaser />
          <p className="note">
            Never coded or shipped a product? You&apos;re in the right place. It&apos;s a guided build, not a
            competition.
          </p>
        </section>

        <section id="schedule" className="wrap section">
          <p className="eyebrow">Level map</p>
          <h2 className="h2 h2-tight">
            14 live <Glitch delay={1.6}>h</Glitch>ours, two s<Glitch delay={3.2}>p</Glitch>rints
          </h2>
          <p className="lede lede-meta">
            14 live hours plus build time with your pod · Session times are set to suit everyone&apos;s time zones
          </p>
          <div className="grid grid-weeks">
            {WEEKS.map((week) => (
              <div key={week.title} className="card card-raised">
                <h3 className={`week-title week-${week.accent}`}>{week.title}</h3>
                {week.days.map(([day, what], i) => (
                  <div key={i} className="day">
                    <p className="day-name">{day}</p>
                    <p className="day-what">{what}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="band-raised">
          <div className="wrap section-short">
            <p className="eyebrow">Your loadout</p>
            <h2 className="h2 h2-loadout">
              <Glitch delay={0.2}>T</Glitch>he tools real pro<Glitch delay={2.2}>d</Glitch>uct teams use
            </h2>
            <ul className="chips">
              {TOOLS.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="included" className="wrap section included">
          <div className="included-copy">
            <p className="eyebrow">Power-ups included</p>
            <h2 className="h2">
              <Glitch delay={1.1}>E</Glitch>verything you need to lead and <Glitch delay={3.1}>s</Glitch>hip
            </h2>
            <ul className="included-list">
              {INCLUDED.map((item) => (
                <li key={item}>
                  <Bullet />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="price-card">
            <p className="price-label">Entry fee</p>
            <p className="price">
              $1<Glitch delay={1.9}>5</Glitch>0
            </p>
            <p className="price-note">$125 after the $25 completion rebate</p>
            <a href={HOP_URL} className="btn btn-dark">
              Register on Hop
            </a>
            <p className="price-fine">
              Spots are limited; <a href={HOP_URL}>see what&apos;s left on Hop</a>.
            </p>
          </div>
        </section>

        <section id="rules" className="light">
          <div className="wrap section">
            <p className="eyebrow">House rules</p>
            <h2 className="h2">
              <Glitch delay={0.8}>H</Glitch>ow we work to<Glitch delay={2.8}>g</Glitch>ether
            </h2>
            <div className="grid grid-levels">
              {RULES.map(([title, body]) => (
                <div key={title} className="card card-light">
                  <h3 className="card-title">{title}</h3>
                  <p className="card-body">{body}</p>
                </div>
              ))}
            </div>
            <p className="note">
              By signing up, you agree to the <a href={RULES_URL}>full rules of the road</a>.
            </p>
          </div>
        </section>

        <section id="faq" className="wrap section">
          <p className="eyebrow">Before you press start</p>
          <h2 className="h2">
            <Glitch delay={1.4}>Q</Glitch>uestions you <Glitch delay={3.4}>m</Glitch>ight have
          </h2>
          {FAQ.map(([q, a]) => (
            <div key={q} className="faq-item">
              <h3 className="faq-q">{q}</h3>
              <p className="faq-a">{a}</p>
            </div>
          ))}
        </section>

        <section id="register" className="wrap register">
          <p className="eyebrow">Ready? Press start</p>
          <h2 className="register-title">
            <Glitch delay={0.3}>B</Glitch>uild like an owner. <Glitch delay={2.3}>T</Glitch>alk like a peer.
          </h2>
          <p className="register-lede">14 live hours. A real game. Real confidence.</p>
          <div className="register-cta">
            <a href={HOP_URL} className="btn btn-primary btn-lg">
              Register on Hop
            </a>
          </div>
        </section>
      </main>

      <footer id="contact" className="site-footer">
        <div className="wrap footer-row">
          <p>
            <span className="footer-logo">
              <Logo />
            </span>{' '}
            · A guided AI game build for designers, hosted on Hop
          </p>
          <div className="footer-contact">
            <p>Questions? Get in touch</p>
            <ul className="contact-links">
              <li>
                <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
                  Discord
                </a>
              </li>
              <li>
                <a href={RULES_URL}>Rules, terms &amp; privacy</a>
              </li>
              {LINKEDIN_URL && (
                <li>
                  <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                    LinkedIn · {LINKEDIN_NAME}
                  </a>
                </li>
              )}
              {CONTACT_EMAIL && (
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
