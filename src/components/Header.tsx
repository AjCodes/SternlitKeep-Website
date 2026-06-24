// Primary navigation mirrors the Figma page structure for future routing.
const navigationItems = [
  { label: 'Home', href: '/', page: 'home' },
  { label: 'Adventures', href: '/adventures', page: 'adventures' },
  { label: 'Edutainment', href: '/edutainment', page: 'edutainment' },
  { label: 'Business', href: '/business', page: 'business' },
  { label: 'About', href: '/about', page: 'about' },
  { label: 'Contact / Book', href: '/contact', page: 'contact' },
];

type ActivePage = 'home' | 'adventures' | 'edutainment' | 'business' | 'about' | 'contact';

export function Header({ activePage = 'home' }: { activePage?: ActivePage }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        {/* Brand link returns users to the homepage. */}
        <a className="brand-link" href="/" aria-label="Sternlit Keep home">
          <img
            className="brand-mark"
            src="/assets/s2-sk-logo-shield.png"
            alt=""
            aria-hidden="true"
          />
          <span>Sternlit Keep</span>
        </a>

        {/* Navigation labels match the planned site sections and pages. */}
        <nav className="site-nav" aria-label="Main navigation">
          {navigationItems.map((item) => (
            <a
              aria-current={item.page === activePage ? 'page' : undefined}
              className={item.page === activePage ? 'is-active' : undefined}
              href={item.href}
              key={item.label}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Header CTA duplicates the key booking action from the hero. */}
        <a className="button button-primary site-header__cta" href="/contact">
          Book a Session
        </a>
      </div>
    </header>
  );
}
