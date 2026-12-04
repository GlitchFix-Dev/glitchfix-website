// GlitchFix.Dev AI Game Jam landing page.
//
// Effects come from /public/spellcasts.js (see the comment at its top for every spell).
// They only go on things you can click, so reading stays calm:
//   warp     in-page links throw a pink blade to the section and scroll there
//   wind     lime filaments along nav links while hovered
//   drift    lime + pink motes drift up off the main buttons while hovered
//   odin     pink sparks snap off the logo while hovered
//   phoenix  every "Register on Hop" button: a ring collapses and shoots right, then Hop opens
// Visitors who ask their device for reduced motion get no effects, and links work instantly.

const HOP_URL = 'https://hop.designbuddies.community/group-sessions/b5de26a3-4bd3-44d9-80d5-dbcec1ede15d';
const DISCORD_URL = 'https://discord.gg/pFPkVTbEX';
// TODO: replace these placeholders before launch.
// Dates are set once enough people have signed up. When they're known, replace DATES with e.g. 'March 6 – 20'.
const DATES = 'Dates announced once the jam fills';
const SEAT_COUNT = '[seat count]';
const RULES_URL = 'https://www.figma.com/board/EOgLyfbtTzPOsXPRhsDCxA/Game-Jam?node-id=1-10';

const NAV = [
  ['#how', 'How it works'],
  ['#schedule', 'Schedule'],
  ['#included', "What's included"],
  ['#faq', 'FAQ'],
];

const TAKEAWAYS = [
  [<b key="b">A live game</b>, ' with real players'],
  [<b key="b">Code you own</b>],
  [<b key="b">A case study</b>, ' with real metrics'],
  [<b key="b">Confidence</b>, ' to present your decisions'],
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

export default function Home() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="wrap header-row">
          <a href="#top" className="logo" data-spell-hover="odin">
            <Logo />
          </a>
          <nav aria-label="Main" className="nav">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="nav-link" data-spell="warp" data-spell-hover="wind">
                {label}
              </a>
            ))}
            <a href={HOP_URL} className="btn btn-primary btn-sm" data-spell="phoenix" data-spell-hover="drift">
              Register on Hop
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero: centred headline, two actions, then the game as the "product shot". */}
        <section id="top" className="hero">
          <div className="wrap hero-inner">
            <h1 className="hero-title">
              Get the <span className="nowrap">real-world</span> experience <span className="grad-fire">that sets you apart.</span>
            </h1>
            <p className="hero-lede">
              Your pod of three ships a real video game with AI in 14 live hours. Two designers coach you. No coding
              needed.
            </p>
            <div className="hero-ctas">
              <a href="#register" className="btn btn-primary" data-spell="warp" data-spell-hover="drift">
                Save your spot
              </a>
              <a href="#how" className="text-link" data-spell="warp" data-spell-hover="wind">
                See how it works <span aria-hidden="true">›</span>
              </a>
            </div>
            <p className="hero-meta">
              {DATES} · Online · 2 designer coaches
            </p>
          </div>
          <div className="wrap">
            <div aria-hidden="true" className="court">
              <div className="court-net" />
              <div className="paddle paddle-left" />
              <div className="paddle paddle-right" />
              <div className="ball" />
              <p className="court-score">
                3<span>2</span>
              </p>
            </div>
          </div>
        </section>

        {/* What you leave with: a row of four tiles. */}
        <section className="section section-black">
          <div className="wrap">
            <h2 className="h2 center">What you walk away with.</h2>
            <div className="bento bento-4">
              {TAKEAWAYS.map((parts, i) => (
                <div key={i} className={`tile tile-sm tile-accent-${i}`}>
                  <p className="tile-statement">{parts}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* School vs jam: two tiles side by side. */}
        <section className="section section-grey">
          <div className="wrap">
            <h2 className="h2 center">
              You&apos;re ready. <span className="muted">You just need the reps.</span>
            </h2>
            <div className="bento bento-2">
              <div className="tile tile-plain">
                <p className="tile-kicker muted">In school</p>
                <ul className="tile-list muted">
                  {SCHOOL_VS_JAM.map(([school]) => (
                    <li key={school}>{school}</li>
                  ))}
                </ul>
              </div>
              <div className="tile tile-glow-magenta">
                <p className="tile-kicker grad-magenta">In the jam</p>
                <ul className="tile-list">
                  {SCHOOL_VS_JAM.map(([school, jam]) => (
                    <li key={school}>{jam}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="section-close center">Real stakes, real decisions, real confidence. Extra lives not included.</p>
          </div>
        </section>

        {/* Skills: a bento grid. */}
        <section className="section section-black">
          <div className="wrap">
            <h2 className="h2 center">
              Put your skills to work. <span className="grad-crystal">Build confidence fast.</span>
            </h2>
            <p className="section-lede center">You&apos;re already good at design. This is where you get the reps.</p>
            <div className="bento bento-skills">
              {SKILLS.map(([title, body], i) => (
                <div key={title} className={`tile ${i < 2 ? 'tile-wide' : ''}`}>
                  <h3 className="tile-title">{title}</h3>
                  <p className="tile-body">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works: four steps on the grey band, no boxes. */}
        <section id="how" className="section section-grey">
          <div className="wrap">
            <h2 className="h2 center">
              Work like a real product team, <span className="grad-crystal">with you in the lead.</span>
            </h2>
            <ol className="steps">
              {LEVELS.map(([title, body], i) => (
                <li key={title}>
                  <span className="step-num" aria-hidden="true">
                    {['I', 'II', 'III', 'IV'][i]}
                  </span>
                  <h3 className="step-title">{title}</h3>
                  <p className="step-body">{body}</p>
                </li>
              ))}
            </ol>
            <p className="section-close center muted">
              Never coded or shipped a product? You&apos;re in the right place. It&apos;s a guided build, not a
              competition.
            </p>
          </div>
        </section>

        {/* Schedule: two tiles. */}
        <section id="schedule" className="section section-black">
          <div className="wrap">
            <h2 className="h2 center">14 live hours, two sprints.</h2>
            <p className="section-lede center muted">
              Plus build time with your pod. Session times are set to suit everyone&apos;s time zones.
            </p>
            <div className="bento bento-2">
              {WEEKS.map((week) => (
                <div key={week.title} className={`tile week week-${week.accent}`}>
                  <h3 className="tile-title">{week.title}</h3>
                  {week.days.map(([day, what], i) => (
                    <div key={i} className="day">
                      <p className="day-name">{day}</p>
                      <p className="day-what">{what}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tools: one quiet line. */}
        <section className="section section-grey section-tight">
          <div className="wrap center">
            <h2 className="h2 h2-small">The tools real product teams use.</h2>
            <p className="tools">
              {TOOLS.map((tool, i) => (
                <span key={tool}>
                  {tool}
                  {i < TOOLS.length - 1 && (
                    <span className="dot" aria-hidden="true">
                      {' '}
                      ·{' '}
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>
        </section>

        {/* Included + price: one wide tile. */}
        <section id="included" className="section section-black">
          <div className="wrap">
            <h2 className="h2 center">Everything you need to lead and ship.</h2>
            <div className="tile tile-split">
              <ul className="included-list">
                {INCLUDED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="price-block">
                <p className="price-label muted">Entry fee</p>
                <p className="price grad-fire">$150</p>
                <p className="price-note">$125 after the $25 completion rebate</p>
                <a href={HOP_URL} className="btn btn-primary" data-spell="phoenix" data-spell-hover="drift">
                  Register on Hop
                </a>
                <p className="price-fine muted">About $11 per live hour. Limited to {SEAT_COUNT} spots.</p>
              </div>
            </div>
          </div>
        </section>

        {/* House rules: plain columns. */}
        <section id="rules" className="section section-grey">
          <div className="wrap">
            <h2 className="h2 center">How we work together.</h2>
            <ol className="steps steps-plain">
              {RULES.map(([title, body]) => (
                <li key={title}>
                  <h3 className="step-title">{title.replace(/^\d+\.\s*/, '')}</h3>
                  <p className="step-body">{body}</p>
                </li>
              ))}
            </ol>
            <p className="section-close center muted">
              By signing up, you agree to the <a href={RULES_URL}>full rules of the road</a>.
            </p>
          </div>
        </section>

        {/* FAQ: one narrow centred column. */}
        <section id="faq" className="section section-black">
          <div className="wrap faq">
            <h2 className="h2 center">Questions you might have.</h2>
            {FAQ.map(([q, a]) => (
              <div key={q} className="faq-item">
                <h3 className="faq-q">{q}</h3>
                <p className="faq-a">{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="register" className="section register">
          <div className="wrap center">
            <h2 className="register-title">
              Build like an owner. <span className="grad-fire">Talk like a peer.</span>
            </h2>
            <p className="register-lede">14 live hours. A real game. Real confidence.</p>
            <div className="register-cta">
              <a href={HOP_URL} className="btn btn-primary btn-lg" data-spell="phoenix" data-spell-hover="phoenix">
                Register on Hop <span data-spell-arrow aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-row">
          <p>
            <span className="logo-small">
              <Logo />
            </span>{' '}
            · A guided AI game build for designers, hosted on Hop
          </p>
          <p>
            Questions?{' '}
            <a href={DISCORD_URL} data-spell-hover="drift">
              Join the Discord
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
