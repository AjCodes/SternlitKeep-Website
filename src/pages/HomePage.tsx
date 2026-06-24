import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { ButtonLink, FinalCallToAction, MediaPlaceholder } from '../components/PagePrimitives';
import { RpgIcon, type RpgIconName } from '../components/RpgIcon';

type IconCard = {
  title: string;
  description: string;
  icon: RpgIconName;
  href?: string;
  serviceType?: string;
};

// Service cards route homepage visitors toward the future service pages.
const serviceCards: IconCard[] = [
  {
    title: 'Adventures',
    description:
      'For private groups, first adventures or special occasions.',
    icon: 'crossed-swords',
    href: '/adventures',
    serviceType: 'Adventure',
  },
  {
    title: 'Edutainment',
    description:
      'For schools and learning-oriented experiences.',
    icon: 'book',
    href: '/edutainment',
    serviceType: 'Edutainment',
  },
  {
    title: 'Business',
    description:
      'A fun and educational experience designed for teams.',
    icon: 'double-team',
    href: '/business',
    serviceType: 'Business',
  },
];

// Process steps explain the basic customer journey in a reusable card pattern.
const processSteps: IconCard[] = [
  {
    title: '1. Describe your session',
    description: 'Choose your adventure type, and inform us about your group, goals, and preferences. So Sternlit keep can discuss the options.',
    icon: 'compass',
  },
  {
    title: '2. We tailor the story',
    description: 'Sternlit Keep schedules a meeting to discuss the world, tone and challenges that would fit your group. We then get to work creating a unique story just for you.',
    icon: 'quill-ink',
  },
  {
    title: '3. Play without worries',
    description: 'A professional dungeon master guides you during your exciting adventures, whether online or in-person, for a one-shot experience or multi-session long campaign.',
    icon: 'perspective-dice-random',
  },
];

// Small notes keep repeated homepage highlights consistent and easy to extend.
const conceptNotes: IconCard[] = [
  {
    title: 'Custom story',
    description: 'The adventure is shaped around your group, goals and preferences. No pre-made modules, a story made for you.',
    icon: 'scroll-unfurled',
  },
  {
    title: 'Guided play',
    description: 'Our professional dungeon masters guide the session, keeping the adventure engaging, welcoming and easy to follow.',
    icon: 'shield',
  },
  {
    title: 'For any experience level',
    description: 'Whether this is your first tabletop roleplaying game or you are an experienced player looking for a professional dungeon master, Sternlit Keep meets you at your level.',
    icon: 'player',
  },
];

// Trust cards reserve space for future proof points and media embeds.
const trustCards: IconCard[] = [
  {
    title: 'Online presence',
    description: 'Sternlit keep owns the active D20Raiders channel on Youtube/twitch. We also attend various conventions. Come meet us!',
    icon: 'crystal-ball',
  },
  {
    title: 'Years of Experience',
    description: 'Besides being an impressive D&D player and storyteller, Our lead DM Mike also has years of professional experience as a Sr. IT manager, guiding teams through complex challenges. ',
    icon: 'trophy',
  },
];

export function HomePage() {
  return (
    <div className="site-shell" id="top">
      <Header activePage="home" />

      <main className="home-main">
        {/* Hero introduces the main promise and primary conversion actions. */}
        <section className="hero-section section-band hero-section--wallpaper" aria-labelledby="hero-title">
          <div className="section-container hero-layout">
            <div className="hero-content">
              <h1 id="hero-title">
                Within the Keep, every tale finds its light.
              </h1>
              <p className="hero-copy">
                Sternlit Keep provides custom guided tabletop roleplaying experiences, made for groups
                , schools, teams and solo-adventurers. 
              </p>
              <div className="button-row" aria-label="Primary actions">
                <ButtonLink href="/contact#contact-routes">Reserve Your Seat</ButtonLink>
                <ButtonLink href="#services" variant="secondary">
                  Explore Services
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>

        {/* Concept section explains what Sternlit Keep is before routing visitors. */}
        <section className="section-band section-size--standard section-band--light" id="concept" aria-labelledby="concept-title">
          <div className="section-container concept-layout">
            <div className="section-copy">
              <h2 id="concept-title">Tailored stories, acessible for everyone</h2>
              <p>
                Sternlit Keep creates custom tabletop adventures for people who want
                the magic of shared storytelling without the hassle of learning rules and writing scenarios themselves.
              </p>
              <p>
                Just describe your group, experience level, goal and ideas. Sternlit Keep creates
                the session, provides a professional dungeon master, and keeps experience welcoming for any level of experience..
              </p>
            </div>

            <div className="concept-support">
              <div className="note-grid">
                {conceptNotes.map((note, index) => (
                  <article
                    className={`info-card info-card--compact${index === conceptNotes.length - 1 ? ' info-card--wide' : ''}`}
                    key={note.title}
                  >
                    <RpgIcon name={note.icon} />
                    <div>
                      <h3>{note.title}</h3>
                      <p>{note.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Service routing sends each audience toward a clearer future page. */}
        <section className="section-band section-size--standard section-band--muted" id="services" aria-labelledby="services-title">
          <div className="section-container service-layout">
            <div className="section-copy">
              <h2 id="services-title">Choose the path your adventure will take</h2>
              <p>
                Whether you are just looking for a fun friday night avtivity, are searching for a fun learning experience or a one-of-a-kind business workshop, Sternlit keep is ready for you. Just pick the direction that fits your group and goals, and reach out.  
              </p>
            </div>

            <div className="service-card-list" aria-label="Service categories">
              {serviceCards.map((service) => {
                const bookingHref = service.serviceType
                  ? `/contact?service=${encodeURIComponent(service.serviceType)}#contact-enquiry`
                  : '/contact#contact-enquiry';

                return (
                  <article className="service-card" key={service.title}>
                    <RpgIcon name={service.icon} className="card-icon--large" />
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                      <div className="service-card-actions">
                        <ButtonLink href={service.href ?? '#contact'} variant="secondary">
                          Learn more
                        </ButtonLink>
                        <ButtonLink href={bookingHref}>Book now</ButtonLink>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Process section keeps the booking journey simple and scannable. */}
        <section className="section-band section-size--standard section-band--light" id="how-it-works" aria-labelledby="process-title">
          <div className="section-container">
            <div className="section-title-line">
              <span aria-hidden="true" />
              <h2 id="process-title">How it works</h2>
              <span aria-hidden="true" />
            </div>

            <div className="process-grid">
              {processSteps.map((step) => (
                <article className="info-card" key={step.title}>
                  <RpgIcon name={step.icon} />
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="process-visual" aria-hidden="true">
              <img
                src="/assets/home-how-it-works-background-v2.png"
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </section>

        {/* Trust section reserves room for Mike's story and future media proof. */}
        <section className="section-band section-size--standard section-band--muted" id="trust" aria-labelledby="trust-title">
          <div className="section-container trust-layout">
            <MediaPlaceholder className="about-preview" label="Picture of Mike" />

            <div className="trust-copy">
              <h2 id="trust-title">Professional guidance by enthousiastic experts</h2>
              <p>
                We care about the authenticity of your experience, ensuring every moment is engaging, fun and real. We do not make use of AI-technologies in our storywriting. Each session is maticulously crafted just for you. Click below to meet our Dungeon Masters:
              </p>
              <ButtonLink href="/about#meet-mike" variant="secondary">
                Learn more
              </ButtonLink>
            </div>

            <div className="media-embed">
              <iframe
                src="https://www.youtube.com/embed/lqDIxTorxsA"
                title="D20Raiders livestream clip"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="trust-card-list">
              {trustCards.map((card) => (
                <article className="info-card" key={card.title}>
                  <RpgIcon name={card.icon} />
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA gives the static homepage a clear next step. */}
        <FinalCallToAction />
      </main>

      <Footer />
    </div>
  );
}
