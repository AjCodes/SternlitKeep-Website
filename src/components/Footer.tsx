type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
  placeholderHref?: string;
};

type FooterLinkGroup = {
  heading: string;
  links: FooterLink[];
};

const footerLinkGroups: FooterLinkGroup[] = [
  {
    heading: 'Quick Links',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Adventures', href: '/adventures' },
      { label: 'Edutainment', href: '/edutainment' },
      { label: 'Business', href: '/business' },
      { label: 'About', href: '/about' },
      { label: 'Contact / Book', href: '/contact' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'How it works', href: '/#how-it-works' },
      { label: 'Meet Mike', href: '/about#meet-mike' },
      { label: 'Company story', href: '/about#company-story' },
      { label: 'D20Raiders', href: '/about#d20raiders' },
      { label: 'Booking process', href: '/contact#contact-process' },
      { label: 'Privacy Policy', href: '#', placeholderHref: '/privacy-policy' },
      { label: 'Terms of Service', href: '#', placeholderHref: '/terms-of-service' },
    ],
  },
  {
    heading: 'Contact',
    links: [
      { label: 'info@sternlitkeep.nl', href: 'mailto:info@sternlitkeep.nl' },
      { label: 'www.sternlitkeep.com', href: 'https://www.sternlitkeep.com', external: true },
      { label: 'Contact form', href: '/contact#contact-enquiry' },
    ],
  },
  {
    heading: 'Social',
    links: [
      { label: 'YouTube', href: 'https://www.youtube.com/@D20Raiders', external: true },
      { label: 'Twitch', href: 'https://www.twitch.tv/d20raiders', external: true },
      { label: 'Instagram', href: 'https://www.instagram.com/d20raiders/', external: true },
      {
        label: 'LinkedIn',
        href: 'https://nl.linkedin.com/in/mike-sternfeld-349769a',
        external: true,
      },
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-container footer-layout">
        <div className="footer-columns">
          {footerLinkGroups.map((group) => (
            <section className="footer-column" key={group.heading}>
              <h2>{group.heading}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      data-placeholder-href={link.placeholderHref}
                      href={link.href}
                      onClick={
                        link.placeholderHref
                          ? (event) => {
                              event.preventDefault();
                            }
                          : undefined
                      }
                      rel={link.external ? 'noreferrer' : undefined}
                      target={link.external ? '_blank' : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* Footer brand lockup reserves the logo area until final assets exist. */}
        <div className="footer-brand" aria-label="Sternlit Keep">
          <img
            className="brand-mark"
            src="/assets/s2-sk-logo-shield.png"
            alt=""
            aria-hidden="true"
          />
          <strong>
            Sternlit
            <br />
            Keep
          </strong>
        </div>
      </div>
    </footer>
  );
}
