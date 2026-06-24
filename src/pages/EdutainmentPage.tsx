import { Footer } from '../components/Footer';
import { FaqAccordion, type FaqItem } from '../components/FaqAccordion';
import { Header } from '../components/Header';
import { FinalCallToAction, MediaPlaceholder } from '../components/PagePrimitives';
import { RpgIcon, type RpgIconName } from '../components/RpgIcon';

// Learning value cards reserve the six-part grid shown in the current wireframe.
const learningMethods: { title: string; description: string; icon: RpgIconName }[] = [
  {
    title: 'Active participation',
    description: 'Learners make choices and see how those decisions shape the shared story.',
    icon: 'compass',
  },
  {
    title: 'Creative thinking',
    description: 'Open challenges encourage imagination, flexible ideas and original solutions.',
    icon: 'light-bulb',
  },
  {
    title: 'Communication',
    description: 'Players practise explaining ideas, listening and building on each other.',
    icon: 'speech-bubbles',
  },
  {
    title: 'Collaboration',
    description: 'The group works toward shared goals while every participant has a role.',
    icon: 'double-team',
  },
  {
    title: 'Reflection',
    description: 'Guided moments connect story choices back to the intended learning theme.',
    icon: 'scroll-unfurled',
  },
  {
    title: 'Safe experimentation',
    description: 'Fiction creates room to try, reconsider and learn without real-world pressure.',
    icon: 'shield',
  },
];

// Support cards explain how guided play stays focused and accessible.
const guidedSupport: { title: string; description: string; icon: RpgIconName }[] = [
  {
    title: 'Clear learning purpose',
    description: 'Each session starts with an agreed topic, skill or group objective.',
    icon: 'target-arrows',
  },
  {
    title: 'Adapted guidance',
    description: 'Prompts, pacing and complexity can be adjusted to the learners in the room.',
    icon: 'compass',
  },
];

// Customization cards create the four-column section from the current wireframe.
const customizationCards: { title: string; description: string; icon: RpgIconName }[] = [
  {
    title: 'Theme',
    description: 'Stories can connect to the topic, group interest or desired tone.',
    icon: 'crystal-ball',
  },
  {
    title: 'Age range',
    description: 'Complexity and prompts can be adapted to the learners involved.',
    icon: 'player',
  },
  {
    title: 'Learning goal',
    description: 'The scenario is prepared around the agreed educational purpose.',
    icon: 'target-arrows',
  },
  {
    title: 'Session format',
    description: 'The activity can support different group sizes and locations.',
    icon: 'gears',
  },
];

// Parent and school cards mirror the split section in Figma.
const parentSchoolCards: { title: string; description: string; icon: RpgIconName }[] = [
  {
    title: 'Parents',
    description: 'Guided activities that combine an engaging experience with purposeful practice.',
    icon: 'book',
  },
  {
    title: 'Schools',
    description: 'Story-led workshops connected to classroom themes or development goals.',
    icon: 'tower',
  },
];

// Practical cards reserve the final logistics section before the FAQ.
const educationPractical: { title: string; description: string; icon: RpgIconName }[] = [
  {
    title: 'Planning',
    description: 'Goals, age range and practical needs are discussed before the session.',
    icon: 'scroll-unfurled',
  },
  {
    title: 'Group size',
    description: 'The session format can be adjusted around the learning setting.',
    icon: 'double-team',
  },
  {
    title: 'Location',
    description: 'Online or in-person options can be reviewed during intake.',
    icon: 'compass',
  },
];

// FAQ copy stays centralized here so content edits do not require component changes.
const educationFaqItems: FaqItem[] = [
  {
    question: 'Which ages are suitable?',
    answer:
      'Age range and complexity can be discussed before the session so the activity fits the learners involved.',
  },
  {
    question: 'Can a session support a specific learning goal?',
    answer:
      'Yes. The story, prompts and reflection can be prepared around an agreed educational purpose.',
  },
  {
    question: 'How large can the group be?',
    answer:
      'Group size depends on the setting, learner needs and facilitation format. This can be finalized during intake.',
  },
  {
    question: 'Can sessions take place at our location?',
    answer:
      'Online and in-person options can be reviewed during planning, depending on the setting and availability.',
  },
];

export function EdutainmentPage() {
  return (
    <div className="site-shell" id="top">
      <Header activePage="edutainment" />

      <main>
        {/* Hero introduces story-led learning using the current wireframe's simple hero. */}
        <section className="hero-section section-band section-band--light" aria-labelledby="edutainment-hero-title">
          <div className="section-container contact-hero-layout">
            <div className="hero-content">
              <h1 id="edutainment-hero-title">
                Learn through play with story-led education.
              </h1>
              <p className="hero-copy">
                Guided roleplaying experiences that turn learning goals into
                collaborative choices, challenges and memorable stories.
              </p>
            </div>
          </div>
        </section>

        {/* Definition section pairs the educational premise with a large visual reserve. */}
        <section className="section-band section-size--standard section-band--muted" id="what-is-edutainment" aria-labelledby="what-is-edutainment-title">
          <div className="section-container education-intro-layout">
            <div className="section-copy">
              <h2 id="what-is-edutainment-title">What is edutainment?</h2>
              <p>
                Edutainment sessions use fictional situations to make abstract
                topics active. Learners communicate, solve problems and reflect
                while the facilitator keeps the experience tied to a clear purpose.
              </p>
              <p>
                The format can support classroom themes, social development or a
                focused group objective without feeling like another worksheet.
              </p>
            </div>

            <div className="education-definition-media">
              <MediaPlaceholder
                className="education-feature-visual"
                label="Reserved for learning visual or classroom story scene"
              />
              <p>
                This space can later hold a practical example or learning-session
                preview.
              </p>
            </div>
          </div>
        </section>

        {/* Learning value section follows the wireframe's centered heading and six-card grid. */}
        <section className="section-band section-size--standard section-band--light" id="learning-value" aria-labelledby="learning-value-title">
          <div className="section-container">
            <div className="section-title-line">
              <span aria-hidden="true" />
              <h2 id="learning-value-title">Learning value</h2>
              <span aria-hidden="true" />
            </div>

            <div className="education-method-grid">
              {learningMethods.map((method) => (
                <article className="info-card education-method-card" key={method.title}>
                  <RpgIcon name={method.icon} />
                  <div>
                    <h3>{method.title}</h3>
                    <p>{method.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <p className="center-note">
              Final session design can combine these methods differently depending
              on age, group context and the learning outcome agreed during intake.
            </p>
          </div>
        </section>

        {/* Safe guided environment section balances media, copy and two support cards. */}
        <section className="section-band section-size--standard section-band--muted" id="safe-guided-environment" aria-labelledby="safe-guided-title">
          <div className="section-container education-feature-layout">
            <MediaPlaceholder
              className="education-feature-visual"
              label="Reserved for workshop photography, learner materials, or an activity preview"
            />

            <div className="education-feature-content">
              <div className="section-copy">
                <h2 id="safe-guided-title">Safe guided environment</h2>
                <p>
                  Sternlit Keep prepares the scenario and guides the table, so
                  educators and group leaders can focus on the learners rather than
                  managing rules or improvising an entire story.
                </p>
              </div>

              <div className="guided-support-grid">
                {guidedSupport.map((item) => (
                  <article className="info-card" key={item.title}>
                    <RpgIcon name={item.icon} />
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Customization section reserves four equal columns and a future creative strip. */}
        <section className="section-band section-size--standard section-band--light" id="customization" aria-labelledby="customization-title">
          <div className="section-container">
            <div className="section-title-line">
              <span aria-hidden="true" />
              <h2 id="customization-title">Customization</h2>
              <span aria-hidden="true" />
            </div>

            <div className="education-outcome-grid">
              {customizationCards.map((outcome) => (
                <article className="education-outcome-card" key={outcome.title}>
                  <RpgIcon name={outcome.icon} />
                  <h3>{outcome.title}</h3>
                  <p>{outcome.description}</p>
                </article>
              ))}
            </div>

            <MediaPlaceholder
              className="education-creative-strip"
              label="Reserved for customization visual or learning material preview"
            />
          </div>
        </section>

        {/* Parent and school split follows the current two-card Figma section. */}
        <section className="section-band section-size--standard section-band--muted" id="parents-and-schools" aria-labelledby="parents-schools-title">
          <div className="section-container education-safeguard-layout">
            <div className="section-copy">
              <h2 id="parents-schools-title">Parents and schools</h2>
              <p>
                The same story-led foundation can be adapted for families, schools
                and other youth-focused learning contexts.
              </p>
            </div>

            <div className="education-safeguard-list">
              {parentSchoolCards.map((item) => (
                <article className="service-card" key={item.title}>
                  <RpgIcon name={item.icon} />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Practical info section matches the current three-card logistics section. */}
        <section className="section-band section-size--standard section-band--light" id="edutainment-practical" aria-labelledby="edutainment-practical-title">
          <div className="section-container">
            <div className="section-title-line">
              <span aria-hidden="true" />
              <h2 id="edutainment-practical-title">Edutainment practical info</h2>
              <span aria-hidden="true" />
            </div>

            <div className="education-audience-grid">
              {educationPractical.map((audience) => (
                <article className="service-card" key={audience.title}>
                  <span className="card-icon card-icon--large" aria-hidden="true">
                    {audience.icon}
                  </span>
                  <div>
                    <h3>{audience.title}</h3>
                    <p>{audience.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <p className="center-note">
              Session length, content and facilitation style can be shaped around
              the setting rather than forcing every group into one fixed format.
            </p>
          </div>
        </section>

        {/* FAQ content is editable in the educationFaqItems array above. */}
        <section className="section-band section-size--compact section-band--muted faq-section" id="edutainment-faq" aria-labelledby="edutainment-faq-title">
          <div className="section-container">
            <div className="section-title-line">
              <span aria-hidden="true" />
              <h2 id="edutainment-faq-title">Edutainment FAQ</h2>
              <span aria-hidden="true" />
            </div>

            <FaqAccordion items={educationFaqItems} />
          </div>
        </section>

        {/* Final CTA adapts the shared conversion block to education enquiries. */}
        <FinalCallToAction
          title="Plan a Learning Adventure"
          body="Tell us about the learners, setting and goal you want the session to support."
          primaryLabel="Discuss a Session"
        />
      </main>

      <Footer />
    </div>
  );
}
