import { Footer } from '../components/Footer';
import { FaqAccordion, type FaqItem } from '../components/FaqAccordion';
import { Header } from '../components/Header';
import { FinalCallToAction, MediaPlaceholder } from '../components/PagePrimitives';
import { RpgIcon, type RpgIconName } from '../components/RpgIcon';

// Team need cards reserve the six-part grid shown near the top of the wireframe.
const teamNeeds: { title: string; description: string; icon: RpgIconName }[] = [
  {
    title: 'Communication',
    description: 'Teams practise communicating ideas while to solve the game. ', 
    icon: 'quill-ink',
  },
  {
    title: 'Collaboration',
    description: 'Everyone who participates helps each other and learn how to work together.',
    icon: 'double-team',
  },
  {
    title: 'Creative thinking',
    description: 'Teams try new methods of creative way of solving problems.',
    icon: 'crystal-ball',
  },
  {
    title: 'Decision making',
    description: 'Groups learn how to discuss and make decisions as a team.',
    icon: 'shield',
  },
  {
    title: 'Role awareness',
    description: 'Team members understand what their best roles are when there in a team.',
    icon: 'scroll-unfurled',
  },
  {
    title: 'Reflection',
    description: 'A reflection session helps connecting the game experience to real job contexts.',
    icon: 'trophy',
  },
];

// Workflow stages match the current four-column Business Workflow section.
const businessWorkflow: { title: string; description: string; icon: RpgIconName }[] = [
  {
    title: 'Align the goal',
    description: 'Define what the goal is for the team to achieve. either a specific business outcome or a general team objective.',
    icon: 'compass',
  },
  {
    title: 'Tailor the scenario',
    description: 'Make the story and game mechanics fit the team objective and group size. It will be adjusted to your needs.',
    icon: 'quill-ink',
  },
  {
    title: 'Guide the session',
    description: 'The dungeon master facilitates the game based on the team needs. So the team can focus on working together and solving the given problems. ',
    icon: 'shield',
  },
  {
    title: 'Debrief together',
    description: 'reflect certain moments from the game that are connected to real world situations. See what your strong and weak points are and how to improve them.',
    icon: 'scroll-unfurled',
  },
];

// Use case labels mirror the compact six-label grid in the current Figma file.
const businessUseCases = [
  'Team building',
  'Communication workshops',
  'Offsites and events',
  'Leadership practice',
  'Creative problem-solving',
  'Team connection',
];

// Practical cards reserve the business logistics and reassurance section.
const businessPractical: { title: string; description: string; icon: RpgIconName }[] = [
  {
    title: 'Group fit',
    description: 'Amount of praticipants can be descused during intake. Multiple session formats can be designed to fit different group sizes and needs.',
    icon: 'double-team',
  },
  {
    title: 'Facilitation',
    description: 'The session will be made by our dungeon master, so the team can focus on participation. No need to learn the game system, just play and have fun.',
    icon: 'perspective-dice-random',
  },
  {
    title: 'Reflection',
    description: 'An reflection session connects the session back to work context. Reflect on decisions, communication and collaboration moments that happened during the game.',
    icon: 'scroll-unfurled',
  },
];

// FAQ copy stays centralized here so content edits do not require component changes.
const businessFaqItems: FaqItem[] = [
  {
    question: 'How many people can join?',
    answer:
      'Group size can be discussed during intake so the session format fits the team and facilitation goal.',
  },
  {
    question: 'Can the session support a specific team goal?',
    answer:
      'Yes. The scenario can be shaped around communication, collaboration, reflection or another agreed workshop focus.',
  },
  {
    question: 'How long does a business session take?',
    answer:
      'The timing depends on the objective, group size and debrief needs. This copy can be finalized with the commercial details.',
  },
  {
    question: 'Can the workshop run online or at our location?',
    answer:
      'Online and in-person options can be reviewed during planning, depending on availability and practical constraints.',
  },
];

export function BusinessPage() {
  return (
    <div className="site-shell" id="top">
      <Header activePage="business" />

      <main>
        {/* Hero introduces the business offer and reserves the main team visual. */}
        <section className="hero-section section-band section-band--light" aria-labelledby="business-hero-title">
          <div className="section-container contact-hero-layout">
            <div className="hero-content">
              <h1 id="business-hero-title">
                Turn team goals into a shared adventure.
              </h1>
              <p className="hero-copy">
                New interactive roleplaying workshops that make communication,
                collaboration and creative problem solving active and memorable for you and your 
                team. Work on your team goals while also having fun and experiencing a new way of working. 
              </p>
            </div>
          </div>
        </section>

        {/* Business value section pairs the core premise with six working themes. */}
        <section className="section-band section-size--standard section-band--muted" id="business-value" aria-labelledby="business-value-title">
          <div className="section-container business-needs-layout">
            <div className="section-copy">
              <h2 id="business-value-title">A team challenge where everyone has a role</h2>
              <p>
                Business sessions place the group inside a fictional problem that
                cannot be solved by one person. Participants need to share information,
                negotiate decisions and create a plan together.
              </p>
              <p>
                The stories that are made by our dungeon masters keeps the experience engaging, while a clear workshop
                objective gives the facilitator a practical focus before, during
                and after play.
              </p>
            </div>

            <div className="business-needs-grid">
              {teamNeeds.map((need) => (
                <article className="info-card business-need-card" key={need.title}>
                  <RpgIcon name={need.icon} />
                  <div>
                    <h3>{need.title}</h3>
                    <p>{need.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Storytelling section balances future media with the facilitation promise. */}
        <section className="section-band section-size--standard section-band--light" id="why-storytelling-works" aria-labelledby="why-storytelling-title">
          <div className="section-container business-feature-layout">
            <MediaPlaceholder
              className="business-feature-visual"
              label="Reserved for facilitated team session photography or workshop preview"
            />

            <div className="business-feature-content">
              <div className="section-copy">
                <h2 id="why-storytelling-title">Why storytelling works</h2>
                <p>
                  Sternlit Keep prepares the experience and guides the table. The
                  team has then only to focus on making choices together rather than learning a
                  the entire game system. This makes the session format be usable for everyone, even those who do not usually play games.
                </p>
              </div>

              <MediaPlaceholder
                className="business-workshop-visual"
                label="Reserved for workshop embed or activity preview"
              />
            </div>
          </div>
        </section>

        {/* Workflow section follows the current centered four-card composition. */}
        <section className="section-band section-size--standard section-band--muted" id="business-workflow" aria-labelledby="business-workflow-title">
          <div className="section-container">
            <div className="section-title-line">
              <span aria-hidden="true" />
              <h2 id="business-workflow-title">Business workflow</h2>
              <span aria-hidden="true" />
            </div>

            <div className="business-workflow-grid">
              {businessWorkflow.map((stage) => (
                <article className="business-outcome-card" key={stage.title}>
                  <RpgIcon name={stage.icon} />
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </article>
              ))}
            </div>

            
          </div>
        </section>

        {/* Use cases mirror the current two-column label grid. */}
        <section className="section-band section-size--standard section-band--light" id="business-use-cases" aria-labelledby="business-use-cases-title">
          <div className="section-container business-use-case-layout">
            <div className="section-copy">
              <h2 id="business-use-cases-title">Use cases</h2>
              <p>
                The business offer can support different workplace moments without
                forcing every group into the same workshop script. An workshop can help
                with team building, communication in a remote setting, solving events
                in a creative way, and many more needs that require a group to work together.
                It helps to improve the work environment and team performance, while also being a fun and memorable experience.
              </p>
            </div>

            <div className="principle-grid">
              {businessUseCases.map((useCase) => (
                <div className="principle-pill" key={useCase}>
                  {useCase}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Practical section matches the Figma reassurance band before the FAQ. */}
        <section className="section-band section-size--standard section-band--muted" id="business-practical" aria-labelledby="business-practical-title">
          <div className="section-container">
            <div className="section-title-line">
              <span aria-hidden="true" />
              <h2 id="business-practical-title">Practical and reassurance</h2>
              <span aria-hidden="true" />
            </div>

            <div className="business-practical-grid">
              {businessPractical.map((item) => (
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
        </section>

        {/* FAQ content is editable in the businessFaqItems array above. */}
        <section className="section-band section-size--compact section-band--light faq-section" id="business-faq" aria-labelledby="business-faq-title">
          <div className="section-container">
            <div className="section-title-line">
              <span aria-hidden="true" />
              <h2 id="business-faq-title">Business FAQ</h2>
              <span aria-hidden="true" />
            </div>

            <FaqAccordion items={businessFaqItems} />
          </div>
        </section>

        {/* Final CTA adapts the shared conversion block to business enquiries. */}
        <FinalCallToAction
          title="Plan a Team Adventure"
          body="Share your team size, context and the outcome you want the session to support."
          primaryLabel="Discuss a Workshop"
        />
      </main>

      <Footer />
    </div>
  );
}
