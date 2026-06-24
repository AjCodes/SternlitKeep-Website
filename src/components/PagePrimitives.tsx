import type { ReactNode } from 'react';

// Button links keep calls-to-action visually and semantically consistent.
export function ButtonLink({
  children,
  href,
  variant = 'primary',
}: {
  children: ReactNode;
  href: string;
  variant?: 'primary' | 'secondary';
}) {
  return (
    <a className={`button button-${variant}`} href={href}>
      {children}
    </a>
  );
}

// Media placeholders reserve real asset space without rough wireframe crosses.
export function MediaPlaceholder({
  label,
  className = '',
}: {
  label: string;
  className?: string;
}) {
  return (
    <div className={`media-placeholder ${className}`}>
      <span className="media-placeholder__icon" aria-hidden="true">
        Image
      </span>
      <p>{label}</p>
    </div>
  );
}

// Final CTA routes every foundation page into the shared contact journey.
export function FinalCallToAction({
  title = 'Start Your Adventure',
  body = 'Share your group size, date ideas and the kind of story you want to play.',
  primaryLabel = 'Plan an Adventure',
  secondaryLabel = 'Contact us',
}: {
  title?: string;
  body?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="section-band section-band--warm" id="contact" aria-labelledby="contact-title">
      <div className="section-container">
        <div className="final-cta">
          <img
            className="brand-badge"
            src="/assets/s2-sk-logo-shield-light.svg"
            alt=""
            aria-hidden="true"
          />
          <div className="final-cta__copy">
            <h2 id="contact-title">{title}</h2>
            <p>{body}</p>
          </div>
          <div className="button-row">
            <ButtonLink href="/contact">{primaryLabel}</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              {secondaryLabel}
            </ButtonLink>
          </div>
          <div className="contact-list" aria-label="Contact details">
            <p>Info@sternlitkeep.nl</p>
            <p>Sessions by appointment</p>
          </div>
        </div>
      </div>
    </section>
  );
}
