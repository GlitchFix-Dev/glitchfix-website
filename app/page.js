// GlitchFix.Dev AI Game Jam landing page.
// Layout, colours and type follow the "GlitchFix.Dev AI Game Jam — Event Page" design artifact.
// Where the artifact has placeholders ([Start date], [Hop event link], [seat count] …) this page
// uses the real values below.

const HOP_URL = 'https://hop.designbuddies.community/group-sessions/b5de26a3-4bd3-44d9-80d5-dbcec1ede15d';
const DISCORD_URL = 'https://discord.gg/pFPkVTbEX';
// TODO before launch: dates are set once enough people have signed up. When they're known, replace DATES with e.g. 'March 6 – 20'.
const DATES = 'Dates announced once the jam fills';
const RULES_URL = 'https://www.figma.com/board/EOgLyfbtTzPOsXPRhsDCxA/Game-Jam?node-id=1-10';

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
  ['Build with AI', 'Turn ideas into working features. No coding needed.'],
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
  ['4. You own your work', 'The code, game and case study are yours.'],
];

const FAQ = [
  ['Do I need to know how to code?', 'No. AI does the heavy lifting, and we help you set up at kickoff.'],
  ["Is this for me if I'm early in my career?", 'Yes. It was built for you.'],
  ['How much time does it take?', '14 live hours over two weeks, plus build time with your pod whenever suits you.'],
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

function Bullet() {
  return <span aria-hidden="true" className="bullet" />;
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="wrap header-row">
          <a href="#top" className="logo">
            <Logo />
          </a>
          <nav aria-label="Main" className="nav">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="nav-link">
                {label}
              </a>
            ))}
            <a href={HOP_URL} className="btn btn-primary btn-sm">
              Register on Hop
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section id="top" className="wrap hero">
          <div className="hero-copy">
            <p className="eyebrow">A guided AI build for designers · 14 live hours</p>
            <h1 className="hero-title">Get the real-world experience that sets you apart.</h1>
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
          <div aria-hidden="true" className="court">
            <div className="court-net" />
            <div className="paddle paddle-left" />
            <div className="paddle paddle-right" />
            <div className="ball" />
            <p className="court-score">
              3<span>2</span>
            </p>
          </div>
        </section>

        <section className="light">
          <div className="wrap section-short">
            <p className="eyebrow">Level up</p>
            <h2 className="h2 vs-title">You&apos;re ready. You just need the reps.</h2>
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
            <h2 className="h2 h2-tight">Put your skills to work and build confidence fast</h2>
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
          <h2 className="h2">Work like a real product team, with you in the lead</h2>
          <div className="grid grid-levels">
            {LEVELS.map(([title, body], i) => (
              <div key={title} className="card card-raised">
                <p className="card-num">Level {i + 1}</p>
                <h3 className="card-title">{title}</h3>
                <p className="card-body">{body}</p>
              </div>
            ))}
          </div>
          <p className="note">
            Never coded or shipped a product? You&apos;re in the right place. It&apos;s a guided build, not a
            competition.
          </p>
        </section>

        <section id="schedule" className="wrap section">
          <p className="eyebrow">Level map</p>
          <h2 className="h2 h2-tight">14 live hours, two sprints</h2>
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
            <h2 className="h2 h2-loadout">The tools real product teams use</h2>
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
            <h2 className="h2">Everything you need to lead and ship</h2>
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
            <p className="price">$150</p>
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
            <h2 className="h2">How we work together</h2>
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
          <h2 className="h2">Questions you might have</h2>
          {FAQ.map(([q, a]) => (
            <div key={q} className="faq-item">
              <h3 className="faq-q">{q}</h3>
              <p className="faq-a">{a}</p>
            </div>
          ))}
        </section>

        <section id="register" className="wrap register">
          <p className="eyebrow">Ready? Press start</p>
          <h2 className="register-title">Build like an owner. Talk like a peer.</h2>
          <p className="register-lede">14 live hours. A real game. Real confidence.</p>
          <div className="register-cta">
            <a href={HOP_URL} className="btn btn-primary btn-lg">
              Register on Hop
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-row">
          <p>
            <span className="footer-logo">
              <Logo />
            </span>{' '}
            · A guided AI game build for designers, hosted on Hop
          </p>
          <p>
            Questions? <a href={DISCORD_URL}>Join the Discord</a>
          </p>
        </div>
      </footer>
    </>
  );
}
