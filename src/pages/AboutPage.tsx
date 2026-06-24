import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { FinalCallToAction, MediaPlaceholder } from '../components/PagePrimitives';
import { RpgIcon, type RpgIconName } from '../components/RpgIcon';



// Mike highlights match the compact proof cards in the current About wireframe.
const mikeHighlights: { title: string; description: string; icon: RpgIconName }[] = [
  {
    title: 'DM experience',
    description: 'Years of guided tabletop play.',
    icon: 'hourglass',
  },
  {
    title: 'Professional',
    description: 'Clear intake, preparation and facilitation.',
    icon: 'help',
  },
  {
    title: 'Story style',
    description: 'Responsive worlds shaped around the group.',
    icon: 'book',
  },
];

// DM style cards follow the centered three-column section in Figma.
const dmStyle: { title: string; description: string; icon: RpgIconName }[] = [
  {
    title: 'Guided',
    description: 'Rules and pacing are introduced through play instead of lecture.',
    icon: 'book',
  },
  {
    title: 'Adaptive',
    description: 'The story can shift around player decisions and group energy.',
    icon: 'book',
  },
  {
    title: 'Welcoming',
    description: 'Participants should feel invited into the story, not tested by it.',
    icon: 'book',
  },
];

// Principle labels mirror the simple six-pill layout in the current About frame.
const aboutPrinciples = [
  'People before rules',
  'Choices should matter',
  'Every group is different',
  'Prepared, not scripted',
  'Clear boundaries',
  'Memorable shared moments',
];

export function AboutPage() {
  return (
    <div className="site-shell" id="top">
      <Header activePage="about" />

      <main>
        {/* Hero introduces the person and purpose behind Sternlit Keep. */}
        <section className="hero-section section-band section-band--light" aria-labelledby="about-hero-title">
          <div className="section-container contact-hero-layout">
            <div className="hero-content">
              <h1 id="about-hero-title">
                Stories are built around the people at the table.
              </h1>
              <p className="hero-copy">
                Meet Mike, the Dungeon Master and facilitator behind Sternlit Keep's
                custom adventures, learning sessions and team experiences.
              </p>
            </div>
          </div>
        </section>

        {/* Company story now comes before the personal profile in the current Figma file. */}
        <section className="section-band section-size--standard section-band--muted" id="company-story" aria-labelledby="company-story-title">
          <div className="section-container about-story-layout">
            <div className="section-copy">
              <h2 id="company-story-title">The story behind Sternlit Keep</h2>
              <p>
                Sternlit Keep is built around guided tabletop experiences: prepared
                stories that still leave room for people to shape the outcome.
              </p>
              <p>
                The company foundation can later carry the final stakeholder-approved
                origin story, brand language and supporting visuals without changing
                the section structure.
              </p>
            </div>

            <MediaPlaceholder
              className="about-story-visual"
              label="Reserved for company story image or table scene"
            />
          </div>
        </section>

        {/* Meet Mike pairs the portrait reserve with three compact profile highlights. */}
        <section className="section-band section-size--standard section-band--light" id="meet-mike" aria-labelledby="meet-mike-title">
          <div className="section-container about-intro-layout">
            <MediaPlaceholder
              className="about-portrait"
              label="Reserved for Mike portrait and short profile caption"
            />

            <div className="about-profile-content">
              <div className="section-copy">
                <h2 id="meet-mike-title">Meet Mike</h2>
                <p>
                  Mike creates and guides tabletop roleplaying experiences for
                  groups that want a memorable story without carrying the rules,
                  preparation and facilitation themselves.
                </p>
              </div>

              <div className="about-profile-grid">
                {mikeHighlights.map((item) => (
                  <article className="info-card" key={item.title}>
                  <div className="card-content">
                  <span className="card-icon" aria-hidden="true">
                    <RpgIcon name={item.icon} />
                  </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DM style follows the current centered three-card section. */}
        <section className="section-band section-size--standard section-band--muted" id="dm-style" aria-labelledby="dm-style-title">
          <div className="section-container">
            <div className="section-title-line">
              <span aria-hidden="true" />
              <h2 id="dm-style-subtitle">DM style</h2>
              <span aria-hidden="true" />
            </div>

            <div className="about-approach-grid">
              {dmStyle.map((item) => (
                <article className="info-card" key={item.title}>
                  <span className="card-icon" aria-hidden="true">
                    <RpgIcon name={item.icon} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <p className="center-note">
              This note area can later hold final language about how Mike runs the
              table and adapts to different groups.
            </p>
          </div>
        </section>

        {/* Principle section uses the six compact labels shown in the current wireframe. */}
        <section className="section-band section-size--standard section-band--light" id="about-principles" aria-labelledby="about-principles-title">
          <div className="section-container about-principles-layout">
            <div className="section-copy">
              <h2 id="about-principles-title">What Sternlit Keep stands for</h2>
              <p>
                The final brand guide can sharpen these principles, but the section
                structure already matches the current wireframe.
              </p>
            </div>

            <div className="principle-grid">
              {aboutPrinciples.map((principle) => (
                <div className="principle-pill" key={principle}>
                  {principle}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* D20Raiders section reserves both media art and livestream embed space. */}
        <section className="section-band section-size--standard section-band--muted" id="d20raiders" aria-labelledby="d20raiders-title">
          <div className="section-container about-media-layout">
            <div className="about-media-stack">
              <MediaPlaceholder
                className="about-media-visual"
                label="Reserved for D20Raiders media image"
              />
              <MediaPlaceholder
                className="about-media-strip"
                label="Reserved for livestream embed"
              />
            </div>

            <div className="section-copy">
              <h2 id="d20raiders-title">D20Raiders connection</h2>
              <p>
                D20Raiders and future media embeds can give visitors a direct view
                of Mike's pacing, storytelling style and presence at the table.
              </p>
              <p>
                This section is prepared for live-play previews, channel links or
                behind-the-scenes material once final media assets are available.
              </p>
            </div>
          </div>
        </section>

        {/* Final CTA connects the personal story back to a practical enquiry. */}
        <FinalCallToAction
          title="Build a Story Together"
          body="Tell Mike about your group, setting and the experience you want to create."
          primaryLabel="Start a Conversation"
        />
      </main>

      <Footer />
    </div>
  );
}
