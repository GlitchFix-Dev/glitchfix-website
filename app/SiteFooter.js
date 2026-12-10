// Footer shared by every page: the logo and tagline, how to get in touch, and a bottom bar with the rules.

import { Logo } from './SiteHeader';
import { DISCORD_URL, LINKEDIN_NAME, LINKEDIN_URL, CONTACT_EMAIL, RULES_URL } from './links';

export default function SiteFooter() {
  return (
    <footer id="contact" className="site-footer">
      <div className="wrap footer-row">
        <p className="footer-brand">
          <a href="/" className="footer-logo">
            <Logo />
          </a>
          <span>· A guided AI game build for designers, hosted on Hop</span>
        </p>
        <p className="footer-contact">
          Questions? Get in touch:{' '}
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
            Discord
          </a>
          ,{' '}
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn: {LINKEDIN_NAME}
          </a>
          {CONTACT_EMAIL && (
            <>
              , <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </>
          )}
        </p>
      </div>
      <div className="footer-legal">
        <div className="wrap footer-legal-row">
          <a href={RULES_URL}>Rules of the road</a>
          <a href={`${RULES_URL}#terms`}>Terms of use</a>
          <a href={`${RULES_URL}#privacy`}>Privacy policy</a>
        </div>
      </div>
    </footer>
  );
}
