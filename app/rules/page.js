// Rules of the road: tuition, refunds, tools, license, portfolio use, code of conduct, terms of use,
// privacy policy and liability. Participants agree to this page when the jam starts.
// Facts that change per jam (tuition, rebate) are constants at the top.

import SiteHeader, { Logo } from '../SiteHeader';
import { HOP_URL, DISCORD_URL } from '../links';

const LICENSE_URL = 'https://polyformproject.org/licenses/noncommercial/1.0.0/';
const ANTHROPIC_USAGE_POLICY_URL = 'https://www.anthropic.com/legal/aup';

const FEE = '$150';
const REBATE = '$25';
const LAST_UPDATED = 'December 10, 2026';

export const metadata = {
  title: 'Rules of the road · GlitchFix.Dev AI Game Jam',
  description:
    'Tuition, refunds, tool access, the project license, portfolio use, code of conduct, terms of use and privacy policy for the GlitchFix.Dev AI Game Jam.',
};

const CONTENTS = [
  ['road', 'Rules of the road'],
  ['fees', 'What your tuition covers'],
  ['refunds', 'Refunds'],
  ['tools', 'Tools and access'],
  ['license', 'The project license'],
  ['portfolio', 'Your work and your portfolio'],
  ['conduct', 'Code of conduct'],
  ['terms', 'Terms of use'],
  ['privacy', 'Privacy policy'],
  ['liability', 'Liability and the fine print'],
  ['agreement', 'How you agree'],
];

function Section({ id, title, children }) {
  return (
    <section id={id} className="policy-section">
      <h2 className="policy-h2">{title}</h2>
      {children}
    </section>
  );
}

export default function Rules() {
  return (
    <>
      <SiteHeader />

      <main className="wrap policy">
        <p className="eyebrow">Rules of the road</p>
        <h1 className="h2 policy-h1">Rules, terms and policies</h1>
        <p className="policy-updated">Last updated {LAST_UPDATED}</p>

        <nav aria-label="On this page" className="policy-toc">
          <p className="policy-toc-title">On this page</p>
          <ol>
            {CONTENTS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <Section id="road" title="1. Rules of the road">
          <p>We want this to be a great project for everyone. Here are a few simple rules.</p>
          <h3 className="policy-h3">Be kind</h3>
          <p>
            Be kind and respectful to every participant. Everyone is growing and learning together. See the{' '}
            <a href="#conduct">code of conduct</a>.
          </p>
          <h3 className="policy-h3">Use the tools for the project only</h3>
          <p>
            The Claude access, software tools and server we give you are only for working on the jam game, not
            for personal projects, paid work, automated scraping or heavy use. We need that capacity so every team has
            what it needs. Using the jam, the game, its code or any of the tools for anything illegal or malicious,
            at any time, will not be tolerated: you will be removed from the jam right away, with no refund. Your access runs for one month from
            kickoff. After that, the game&apos;s code stays in a public GitHub repository you can always access. See{' '}
            <a href="#tools">Tools and access</a>.
          </p>
          <h3 className="policy-h3">Finish for the {REBATE} rebate</h3>
          <p>We love rewarding people who finish. You get a {REBATE} gift card after the jam when you:</p>
          <ul>
            <li>
              <b>Stay involved:</b> work with your pod through both sprints, for example by joining check-ins and
              sharing progress.
            </li>
            <li>
              <b>Finish:</b> present your pod&apos;s part of the game at the final showcase.
            </li>
            <li>
              <b>Follow the rules:</b> be respectful and use the tools fairly.
            </li>
          </ul>
          <p>
            If you leave partway through or don&apos;t follow these rules, you don&apos;t get the {REBATE} back. If a
            teammate leaves, everyone who stays and presents still gets theirs.
          </p>
          <h3 className="policy-h3">Show your work</h3>
          <p>
            Everyone shares ownership of the game and has access to the code, for portfolios and personal use. You own
            what you did, and nothing from the jam is off limits for your case study. See{' '}
            <a href="#portfolio">Your work and your portfolio</a>.
          </p>
        </Section>

        <Section id="fees" title="2. What your tuition covers">
          <p>
            Tuition is <b>{FEE}</b>, paid when you register on <a href={HOP_URL}>Hop</a>. It covers:
          </p>
          <ul>
            <li>14 live hours of sessions and office hours over two weeks.</li>
            <li>Coaching from two experienced designers, in sessions and on Discord.</li>
            <li>
              All the tools and hosting you&apos;ll need for one month, including a seat on our Claude Team plan (see{' '}
              <a href="#tools">Tools and access</a>).
            </li>
            <li>Platform and payment fees from Hop and Stripe.</li>
            <li>
              A <b>{REBATE} completion rebate</b>, paid as a gift card when you finish (see{' '}
              <a href="#road">Rules of the road</a>).
            </li>
          </ul>
        </Section>

        <Section id="refunds" title="3. Refunds">
          <ul>
            <li>
              <b>Before the jam starts:</b> cancel any time before the kickoff session and we refund your tuition in full.
            </li>
            <li>
              <b>After the jam starts:</b> no refunds. By then we&apos;ve paid Hop and Stripe fees and set up paid tool
              seats for you, and we can&apos;t get that money back. This applies if you stop attending, miss sessions or
              leave early.
            </li>
            <li>
              <b>If we cancel the jam:</b> you get a full refund.
            </li>
            <li>
              <b>If we remove you</b> under the <a href="#conduct">code of conduct</a>, there&apos;s no refund and no
              rebate, and your access to everything ends straight away.
            </li>
          </ul>
          <p>
            Refunds go back to the payment method you used on Hop. To cancel or ask about a refund, message us on{' '}
            <a href={DISCORD_URL}>Discord</a>.
          </p>
        </Section>

        <Section id="tools" title="4. Tools and access">
          <p>
            We give you access to Claude (on our Claude Team plan) and the other tools the jam uses, such as GitHub,
            Vercel, Supabase, Linear, PostHog and Figma. It&apos;s an industry-standard tech stack, the same tools
            (or close equivalents) that teams use every day, so you get used to the concepts you&apos;ll meet on the job.
          </p>
          <ul>
            <li>
              <b>For one month from kickoff.</b> That covers the two-week jam and the month after, when you can keep
              contributing to the game.
            </li>
            <li>
              <b>For the project only.</b> Use the tools only to work on the jam game. Don&apos;t use them for anything
              else, including personal projects, other games, paid work, automated scraping or heavy use that leaves
              less for other teams.
            </li>
            <li>
              <b>Nothing illegal or malicious.</b> Never use the jam, the game, its code or any of the tools for
              anything illegal or malicious, at any time, such as malware, hacking, fraud, phishing, spam, collecting people&apos;s data without
              permission, or attacking other systems. This will not be tolerated. It means immediate removal from the jam
              with no refund, and we cut off your access to the tools, the Discord and everything else.
            </li>
            <li>
              <b>Follow each tool&apos;s own rules</b>, including Anthropic&apos;s{' '}
              <a href={ANTHROPIC_USAGE_POLICY_URL}>Usage Policy</a> for Claude.
            </li>
            <li>
              <b>Keep logins to yourself.</b> Don&apos;t share your seat or invite people outside the jam.
            </li>
            <li>
              <b>When the month ends</b>, we remove you from our tool accounts. To keep working on the game, use your own
              accounts. The code stays in the project&apos;s public GitHub repository.
            </li>
          </ul>
        </Section>

        <Section id="license" title="5. The project license">
          <p>
            The game&apos;s code is public and released under the{' '}
            <a href={LICENSE_URL}>PolyForm Noncommercial License 1.0.0</a>. In plain terms:
          </p>
          <ul>
            <li>Anyone can read, download, run, change and build on the code.</li>
            <li>
              <b>Nobody can use it commercially.</b> You can&apos;t sell the game or a version of it, charge for access,
              run ads on it, or use it in paid client work. That applies to everyone, including us.
            </li>
            <li>Copies and changed versions must keep the license and the credit to the GlitchFix.Dev contributors.</li>
          </ul>
          <p>
            <b>Your contributions:</b> you keep the copyright to what you make. By contributing code, art, sound, writing
            or anything else to the project, you license it to everyone under the same terms, and you confirm it&apos;s
            yours to share. Don&apos;t add anything you don&apos;t have the rights to, such as copied art, music or
            code with an incompatible license.
          </p>
          <p>
            Because it doesn&apos;t allow commercial use, this is technically a <i>source-available</i> license rather
            than an OSI-approved &quot;open source&quot; one. The code is still open for everyone to see and build on.
          </p>
        </Section>

        <Section id="portfolio" title="6. Your work and your portfolio">
          <p>
            Everyone who takes part shares ownership of the game and keeps access to the code, to use in a portfolio or
            to keep building on for personal use. You own what you did.
          </p>
          <p>
            <b>Nothing from the jam is off limits for your case study.</b> You can show anything your team made, the
            live game, the code, the art and the process, and talk about everything you did together, in your
            portfolio, résumé, LinkedIn, job applications, interviews and posts.
          </p>
          <p>
            The one thing to keep out is other people&apos;s personal details. Showing your work isn&apos;t commercial
            use.
          </p>
        </Section>

        <Section id="conduct" title="7. Code of conduct">
          <p>
            Be polite, considerate and professional with everyone: participants, coaches and players. Everyone is learning
            together.
          </p>
          <p>We won&apos;t tolerate:</p>
          <ul>
            <li>Hate speech, slurs or discrimination of any kind.</li>
            <li>Harassment, bullying, threats, or unwanted sexual attention or content.</li>
            <li>Abusing the tools: breaking their rules, using them for anything outside the jam, or misusing shared access.</li>
            <li>Sharing someone&apos;s personal information without their permission.</li>
            <li>Recording sessions, or bringing an AI notetaker or transcription bot into them.</li>
            <li>Using the jam, the game, its code or any of the tools for anything illegal or malicious, at any time.</li>
            <li>Putting hateful, sexual or violent content into the game.</li>
          </ul>
          <p>
            <b>Any of these is grounds for immediate removal.</b> If we remove you, we end your access to Claude, every
            jam tool, the GitHub organization, the Discord and all other parts of the jam. There&apos;s no refund and
            no rebate.
          </p>
          <p>
            <b>To report something</b>, message a GlitchFix.Dev organizer privately on{' '}
            <a href={DISCORD_URL}>Discord</a>. We&apos;ll keep it as private as we can and follow up.
          </p>
        </Section>

        <Section id="terms" title="8. Terms of use">
          <ul>
            <li>
              <b>Who can join:</b> you must be 18 or older. GlitchFix.Dev is based in the United States, and you can
              join from anywhere. You&apos;re responsible for following the laws where you live, and the jam tools
              must be available in your country.
            </li>
            <li>
              <b>What you&apos;re signing up for:</b> a guided learning event. We can change the schedule, session times,
              tools or format if we need to, and we&apos;ll tell you on Discord.
            </li>
            <li>
              <b>Sessions:</b> we group people in similar time zones and pick times that work for the group.
            </li>
            <li>
              <b>No recording:</b> sessions are never recorded, and AI notetakers, transcription bots and recording
              tools aren&apos;t allowed, from us or from anyone else. We want a space where people feel comfortable
              trying things out and asking questions.
            </li>
            <li>
              <b>AI-generated work:</b> you&apos;re responsible for what you add to the game, including code and content
              made with AI. Review it before you ship it.
            </li>
            <li>
              <b>Keep private things private:</b> don&apos;t put confidential work, an employer&apos;s or client&apos;s
              information, or anyone&apos;s personal data into the tools or the game.
            </li>
            <li>
              <b>Players:</b> if your part of the game collects anything from players, such as analytics in PostHog,
              keep it to what the game needs and tell players about it.
            </li>
            <li>
              <b>Changes:</b> we may update these terms. If we change anything important during a jam, we&apos;ll tell
              participants on Discord.
            </li>
          </ul>
        </Section>

        <Section id="privacy" title="9. Privacy policy">
          <h3 className="policy-h3">What we collect</h3>
          <ul>
            <li>
              <b>When you register on Hop:</b> your name, email and payment. Stripe handles the payment, and we never see
              your full card details.
            </li>
            <li>
              <b>When you agree to these rules:</b> your name, email, time zone and the date you agreed.
            </li>
            <li>
              <b>To give you tool access:</b> your email, and usernames for Discord, GitHub and the other tools.
            </li>
            <li>
              <b>When you visit this website:</b> no tracking or analytics. Our host, Vercel, keeps standard server logs
              (such as IP address and browser type) for security.
            </li>
          </ul>
          <h3 className="policy-h3">How we use it</h3>
          <p>
            Only to run the jam: to place you in a pod, set session times, give you tool access, send jam updates and pay
            refunds and rebates. We don&apos;t sell your information or use it for advertising.
          </p>
          <h3 className="policy-h3">Who else sees it</h3>
          <p>
            The services the jam runs on: Hop, Stripe, Google (for the agreement form), Discord, GitHub, Anthropic
            (Claude) and the other jam tools. Each handles your information under its own privacy policy. Your pod and
            other participants can see what you post in shared spaces like Discord and GitHub.
          </p>
          <h3 className="policy-h3">How long we keep it</h3>
          <p>
            We remove you from our tool accounts when your month of access ends. We delete the rest of your information
            once the jam is wrapped up, apart from payment records we must keep. Your contributions to the game stay in
            the public repository, because they&apos;re part of the project.
          </p>
          <h3 className="policy-h3">Where it&apos;s stored</h3>
          <p>
            GlitchFix.Dev is based in the United States, and most of the services we use store data there. If you join
            from another country, your information will be transferred to and handled in the United States.
          </p>
          <h3 className="policy-h3">Your choices</h3>
          <p>
            To see, correct, export or delete the information we hold about you, message us on{' '}
            <a href={DISCORD_URL}>Discord</a>. You can do this wherever you live. If your country gives you extra privacy
            rights, such as under the GDPR in the EU or UK, we&apos;ll respect them.
          </p>
        </Section>

        <Section id="liability" title="10. Liability and the fine print">
          <ul>
            <li>
              <b>No guarantees:</b> the jam is for learning. We can&apos;t promise a job, a particular result or that the
              game will succeed.
            </li>
            <li>
              <b>Third-party tools:</b> the tools we use are run by other companies. We&apos;re not responsible for
              their outages, changes or the way they handle your data.
            </li>
            <li>
              <b>As is:</b> the game, its code and the jam materials are provided &quot;as is&quot;, without warranties.
            </li>
            <li>
              <b>Limit on our liability:</b> as far as the law allows, our total liability to you for anything related
              to the jam is limited to the tuition you paid.
            </li>
            <li>
              <b>Your responsibility:</b> you&apos;re responsible for what you contribute and how you use the tools. If
              your contribution or your use of the tools breaks the law or someone else&apos;s rights, that&apos;s on
              you, not on GlitchFix.Dev or the other participants.
            </li>
            <li>
              <b>Not a job:</b> taking part doesn&apos;t make you an employee, contractor or partner of GlitchFix.Dev,
              and nobody is paid for their contributions.
            </li>
            <li>
              <b>Which laws apply:</b> GlitchFix.Dev is based in the United States, and these terms are governed by
              United States law. If you live somewhere else, nothing here takes away consumer rights your local law
              gives you that can&apos;t be waived.
            </li>
          </ul>
        </Section>

        <Section id="agreement" title="11. How you agree">
          <p>
            When the jam starts, we&apos;ll send everyone a short form to agree to these rules, terms and policies.
            You&apos;ll get access to the tools, the GitHub organization and the jam channels once you&apos;ve agreed.
          </p>
          <p>
            Questions about anything here? Ask us on <a href={DISCORD_URL}>Discord</a> before you register.
          </p>
        </Section>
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
            <a href="/">Back to the jam</a>
          </p>
        </div>
      </footer>
    </>
  );
}
