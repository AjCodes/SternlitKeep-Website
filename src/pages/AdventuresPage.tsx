import { Footer } from '../components/Footer';
import { FaqAccordion, type FaqItem } from '../components/FaqAccordion';
import { Header } from '../components/Header';
import { FinalCallToAction, MediaPlaceholder } from '../components/PagePrimitives';
import { RpgIcon, type RpgIconName } from '../components/RpgIcon';

// Problem prompts explain who the Adventures page is for.
const problemPrompts = [
  {
    title: 'Want to learn the game?',
    description: 'Our services are tailored for those who want to learn tabletop roleplaying games.',
  },
  {
    title: 'In need of a new story?',
    description: 'Our dungeon masters help you with creating a story based on your preferences.',
  },
  {
    title: 'An perfectfirst D&D experience',
    description: 'Sternlit Keep helps you with a complete, guided first session.',
  },
  {
    title: 'Perfect for special occasions',
    description: 'Our dungeon masters will create a custom adventure for your special occasions.',
  },
];

// Expectation cards show what a session includes.
const expectationCards: { title: string; description: string; icon: RpgIconName }[] = [
  {
    title: 'Guided session',
    description: 'Rules, pacing and storytelling that are handled by our Dungeon Masters.',
    icon: 'perspective-dice-random',
  },
  {
    title: 'Custom story',
    description: 'An story built around the group, the theme, the tone and the wanted occasion.',
    icon: 'quill-ink',
  },
  {
    title: 'No preparation needed',
    description: 'Players arrive, either online or in person, ready to play the story. There is no rulebook required.',
    icon: 'scroll-unfurled',
  },
];

// Audience cards split the page between new and experienced players.
const audienceCards: { title: string; description: string; icon: RpgIconName }[] = [
  {
    title: 'For beginners',
    description:
      'For beginners there are no prior rules needed to play. The session will introduce the rules naturally during play, so you can focus on enjoying the story and learn the game at the same time. The story can be tailored to your interests and preferences, so you will have a great first experience on how tabletop roleplaying works.',
    icon: 'help',
  },
  {
    title: 'For experienced players',
    description:
      'For experienced players we offer everything from custom adventures to ongoing campaigns. Depending on your needs, the session will be tailored to your group, your story preferences and your pacing. Whether you want a one-shot session or a longer campaign, our dungeon masters will provide a custom story together with a great session experience.',
    icon: 'crossed-swords',
  },
];

// Flow cards outline the practical journey from intake to continuation.
const adventureFlow: { title: string; icon: RpgIconName }[] = [
  {
    title: '1. Intake',
    icon: 'scroll-unfurled',
  },
  {
    title: '2. Story prep',
    icon: 'quill-ink',
  },
  {
    title: '3. Play session',
    icon: 'perspective-dice-random',
  },
  {
    title: '4. Continue',
    icon: 'trophy',
  },
];

// Practical cards reserve the real service details for later content work.
const practicalInfo: { title: string; description: string; icon: RpgIconName }[] = [
  {
    title: 'Group size',
    description: 'Small groups, families and friend groups can be discussed during intake.',
    icon: 'double-team',
  },
  {
    title: 'Duration',
    description: 'One-shot sessions or campaign arcs are the possible adventures your group can choose from.',
    icon: 'hourglass',
  },
  {
    title: 'Location',
    description: 'Either online or in-person depending on planning and availability.',
    icon: 'compass',
  },
];

// FAQ copy stays centralized here so content edits do not require component changes.
const faqItems: FaqItem[] = [
  {
    question: 'Do I need experience?',
    answer:
      'No previous tabletop roleplaying experience is needed. The session can introduce the rules naturally during play.',
  },
  {
    question: 'Do I need my own group?',
    answer:
      'You can discuss your situation during intake. This answer can be adjusted once the final booking format is confirmed.',
  },
  {
    question: 'Can we choose a theme?',
    answer:
      'Yes. Themes, tone, player interests and further needscan shape the custom adventure.',
  },
  {
    question: 'Can this become a longer campaign?',
    answer:
      'It either stays a one-shot campaign or it can be continued into follow-up sessions if the group wants a longer story.',
  },
];

export function AdventuresPage() {
  return (
    <div className="site-shell" id="top">
      <Header activePage="adventures" />

      <main>
        {/* Hero introduces the Adventures offer without adding extra CTAs. */}
        <section className="hero-section adventure-hero section-band section-band--light" aria-labelledby="adventure-hero-title">
          <div className="section-container adventure-hero__layout">
            <div className="hero-content">
              <h1 id="adventure-hero-title">
                Guided adventures for you and your group!
              </h1>
              <p className="hero-copy">
                Try our services to learn tabletop roleplaying without needing a rulebook, a prepared
                campaign or your own Dungeon Master.
              </p>
            </div>
            <MediaPlaceholder
              className="adventure-hero__media"
              label="Future fantasy background or adventure atmosphere visual"
            />
          </div>
        </section>

        {/* Problem section frames the page around visitors who are curious but unsure. */}
        <section className="section-band section-size--standard section-band--muted" id="adventure-fit" aria-labelledby="adventure-fit-title">
          <div className="section-container adventure-problem-layout">
            <div className="section-copy">
              <h2 id="adventure-fit-title">This is Sternlit Keep</h2>
              <p>
                Sternlit Keep assists people who are curious about playing a tabletop roleplaying game. Our services can
                remove the pressure of rules, preparation and running the game,
                while still giving your group a complete tabletop roleplaying
                experience.
              </p>
              <p>
                Our services leaves room for first-time players, returning groups
                and custom story ideas. Sternlit Keep guides the
                table so the group can focus on shared choices and enjoying the game. 
              </p>
            </div>

            <div className="prompt-grid">
              {problemPrompts.map((prompt) => (
                <article className="prompt-card" key={prompt.title}>
                  <h3>{prompt.title}</h3>
                  <p>{prompt.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Expectation section lists the core session ingredients. */}
        <section className="section-band section-size--standard section-band--light" id="adventure-expectations" aria-labelledby="expectations-title">
          <div className="section-container">
            <div className="section-title-line">
              <span aria-hidden="true" />
              <h2 id="expectations-title">What can you expect?</h2>
              <span aria-hidden="true" />
            </div>

            <div className="expectation-grid">
              {expectationCards.map((card) => (
                <article className="info-card" key={card.title}>
                  <RpgIcon name={card.icon} />
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="adventure-feature-layout">
              <MediaPlaceholder label="Adventure atmosphere placeholder" />
              <div className="section-copy section-copy--compact">
                <h3>You decide how the story goes!</h3>
                <p>
                  You and your team can choose the theme, tone and story elements that excite you.
                 Sternlit Keep will build a custom adventure around your preferences and make your perfect story.               
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Audience section separates beginner and experienced player needs. */}
        <section className="section-band section-size--standard section-band--muted" id="adventure-audience" aria-labelledby="audience-title">
          <div className="section-container">
            <div className="section-title-line">
              <span aria-hidden="true" />
              <h2 id="audience-title">For beginners and experienced players</h2>
              <span aria-hidden="true" />
            </div>

            <div className="audience-grid">
              {audienceCards.map((card) => (
                <article className="service-card" key={card.title}>
                  <RpgIcon name={card.icon} className="card-icon--large" />
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                </article>
              ))}
            </div>  
          </div>
        </section>

        {/* Flow section gives the Adventures page its own rhythm after the cards. */}
        <section className="section-band section-size--standard section-band--light" id="adventure-flow" aria-labelledby="flow-title">
          <div className="section-container adventure-flow-layout">
            <div className="section-copy">
              <h2 id="flow-title">How an adventure works</h2>
              <p>
               The process is very easy to follow. It starts with an intake where the group shares their preferences and needs. 
               Sternlit Keep then prepares a custom adventure based on that input.
               based on that input, the chosen Dungeon master will make a session based on the given input of the group.
                You can choose between a one-shot or an campaign arc, depending on how much story you want to explore together.
              </p>
            </div>

            <div className="flow-list">
              {adventureFlow.map((step) => (
                <article className="flow-card" key={step.title}>
                  <RpgIcon name={step.icon} />
                  <div>
                    <h3>{step.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Practical section reserves service logistics and a future map/art visual. */}
        <section className="section-band section-size--standard section-band--muted" id="adventure-practical" aria-labelledby="practical-title">
          <div className="section-container practical-layout">
            <div>
              <div className="section-copy">
                <h2 id="practical-title">Practical information</h2>
              </div>

              <div className="practical-list">
                {practicalInfo.map((item) => (
                  <article className="flow-card" key={item.title}>
                    <RpgIcon name={item.icon} />
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <MediaPlaceholder
              className="practical-visual"
              label="Reserved for map, character sketch, or party artwork"
            />
          </div>
        </section>

        {/* FAQ content is editable in the faqItems array above. */}
        <section className="section-band section-size--compact section-band--light faq-section" id="adventure-faq" aria-labelledby="faq-title">
          <div className="section-container">
            <div className="section-title-line">
              <span aria-hidden="true" />
              <h2 id="faq-title">Player FAQ</h2>
              <span aria-hidden="true" />
            </div>

            <FaqAccordion items={faqItems} />
          </div>
        </section>

        {/* Final CTA matches the homepage so shared conversion areas stay stable. */}
        <FinalCallToAction />
      </main>

      <Footer />
    </div>
  );
}
