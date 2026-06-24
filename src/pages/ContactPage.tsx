import { useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { RpgIcon, type RpgIconName } from '../components/RpgIcon';

const CONTACT_EMAIL = 'Info@sternlitkeep.nl';

type ContactServiceChoice = {
  id: string;
  value: string;
  title: string;
  description: string;
  tooltip: string;
  icon: RpgIconName;
  tooltipSide: 'left' | 'right';
};

type ContactIconCard = {
  title: string;
  description: string;
  icon: RpgIconName;
};

type SessionFormat = 'In person' | 'Online';

type SessionType =
  | ''
  | 'Introductory one-shot'
  | 'One-shot'
  | 'Campaign'
  | 'Hobbelpaartje'
  | 'Custom programme';

const sessionTypeOptions: Array<{
  value: Exclude<SessionType, ''>;
  label: string;
  inPersonOnly?: boolean;
}> = [
  {
    value: 'Introductory one-shot',
    label: 'Introductory one-shot',
  },
  {
    value: 'One-shot',
    label: 'One-shot',
  },
  {
    value: 'Campaign',
    label: 'Campaign',
  },
  {
    value: 'Hobbelpaartje',
    label: 'Hobbelpaartje',
    inPersonOnly: true,
  },
  {
    value: 'Custom programme',
    label: 'Custom programme / not sure',
  },
];

// Service choices drive both the interactive picker and the booking-form select.
const contactChoices: ContactServiceChoice[] = [
  {
    id: 'adventure',
    value: 'Adventure',
    title: 'Adventure',
    description: 'For Private groups, first adventures or special occasions.',
    tooltip:
      'For private groups up to six people, first-time or experienced players, birthdays, special occasions, or solo players that would like to participate in a group.',
    icon: 'crossed-swords',
    tooltipSide: 'left',
  },
  {
    id: 'edutainment',
    value: 'Edutainment',
    title: 'Edutainment',
    description: 'For schools and learning-oriented experiences.',
    tooltip:
      'For schools, youth clubs, and other learning-focused sessions where children learn social and emotional skills through playing.',
    icon: 'book',
    tooltipSide: 'right',
  },
  {
    id: 'business',
    value: 'Business',
    title: 'Business',
    description: 'A fun and educational experience designed for teams.',
    tooltip:
      'For businesses that are looking for a facilitated story experience for employees, built around collaboration, communication, and a fun shared experience.',
    icon: 'double-team',
    tooltipSide: 'left',
  },
  {
    id: 'not-sure',
    value: 'Not sure yet',
    title: 'Not sure yet',
    description: 'Not sure yet? Sternlit Keep is here to advise.',
    tooltip:
      'For those who are still unsure, Sternlit keep will recommend or create a custom format tailored to your needs. Just describe the situation, and Sternlit Keep will advise during a during follow-up.',
    icon: 'help',
    tooltipSide: 'right',
  },
];

function getServiceValueFromSearch(search: string) {
  const serviceParam = new URLSearchParams(search).get('service');

  if (!serviceParam) {
    return '';
  }

  const normalizedServiceParam = serviceParam.trim().toLowerCase();
  const matchingChoice = contactChoices.find((choice) => (
    choice.id.toLowerCase() === normalizedServiceParam ||
    choice.value.toLowerCase() === normalizedServiceParam
  ));

  return matchingChoice?.value ?? '';
}

// Follow-up steps match the current contact-page timeline.
const nextSteps: ContactIconCard[] = [
  {
    title: '1. Contact us',
    description: 'Share practical information, and describe special needs or ideas.',
    icon: 'scroll-unfurled',
  },
  {
    title: '2. Schedule intake',
    description: 'Sternlit Keep will respond and plan a follow-up meeting, in order to create the best tailored experience for you.',
    icon: 'hourglass',
  },
  {
    title: '3. Tailor session',
    description: 'Sternlit keep will prepare the story, and schedule the session. You will receive a final quote and confirmation.',
    icon: 'quill-ink',
  },
];

function getPricingEstimate({
  selectedServiceValue,
  sessionFormat,
  sessionType,
}: {
  selectedServiceValue: string;
  sessionFormat: SessionFormat;
  sessionType: SessionType;
}) {
  if (selectedServiceValue === 'Edutainment' || selectedServiceValue === 'Business') {
    return {
      label: 'Pricing',
      price: 'Custom quote',
      unit: '',
      note: 'These programmes are scoped around group size, objectives, preparation and delivery needs.',
    };
  }

  if (!sessionType) {
    if (sessionFormat === 'Online') {
      return {
        label: 'Starting at',
        price: '€15',
        unit: 'per person',
        note: 'Published minimum for an online introductory one-shot. Select a session type to refine the estimate.',
      };
    }

    return {
      label: 'Starting at',
      price: '€75',
      unit: '',
      note: 'Published minimum for an in-person introductory one-shot, for up to six people. Select a session type to refine the estimate.',
    };
  }

  if (sessionType === 'Custom programme') {
    return {
      label: 'Pricing',
      price: 'Custom quote',
      unit: '',
      note: 'The final quote is prepared after intake.',
    };
  }

  if (sessionFormat === 'In person') {
    const inPersonPricing = {
      'Introductory one-shot': {
        price: '€75',
        unit: '',
        note: 'Minimum price for an in-person introductory one-shot, for up to six people.',
      },
      'One-shot': {
        price: '€90',
        unit: '',
        note: 'Minimum price for an in-person one-shot, for up to six people.',
      },
      Campaign: {
        price: '€70',
        unit: 'per session',
        note: 'For up to six people. Campaigns are booked in blocks of four sessions (€280 minimum).',
      },
      Hobbelpaartje: {
        price: '€10',
        unit: 'per participant',
        note: 'Hobbelpaartje is available as an in-person booking.',
      },
    } as const;

    return {
      label: 'Starting at',
      ...inPersonPricing[sessionType],
    };
  }

  const onlinePricing = {
    'Introductory one-shot': {
      price: '€15',
      unit: 'per person',
      note: 'Minimum online introductory one-shot rate.',
    },
    'One-shot': {
      price: '€20',
      unit: 'per person',
      note: 'Minimum online one-shot rate.',
    },
    Campaign: {
      price: '€50',
      unit: 'per session',
      note: 'For up to six people. Campaigns are booked in blocks of four sessions (€200 minimum).',
    },
  } as const;

  if (sessionType === 'Hobbelpaartje') {
    return {
      label: 'Availability',
      price: 'In person only',
      unit: '',
      note: 'Switch the session format to in person to use the €10 per-participant rate.',
    };
  }

  return {
    label: 'Starting at',
    ...onlinePricing[sessionType],
  };
}

function getGroupSizeGuidance(
  selectedServiceValue: string,
  sessionFormat: SessionFormat,
  sessionType: SessionType,
) {
  if (selectedServiceValue === 'Edutainment') {
    return 'Edutainment requests are custom. Please specify participant count, age range and supervision needs in the description.';
  }

  if (selectedServiceValue === 'Business') {
    return 'Business requests are custom. Please specify participant count, team setup and any preferred group split in the description.';
  }

  if (sessionType === 'Hobbelpaartje') {
    return 'Pricing is per participant. Please specify the participant count in the description.';
  }

  if (sessionFormat === 'Online') {
    if (sessionType === 'Campaign') {
      return 'Up to six people. Please specify the participant count in the description.';
    }

    return 'Please specify in description.';
  }

  return 'Up to six people. For special requests, please specify in the description or contact us for further clarification.';
}

type PricingEstimate = ReturnType<typeof getPricingEstimate>;

type BookingEmailDetails = {
  name: string;
  email: string;
  phone: string;
  preferredLanguage: string;
  selectedServiceValue: string;
  sessionType: SessionType;
  sessionFormat: SessionFormat;
  message: string;
  pricingEstimate: PricingEstimate;
};

function getFormString(formData: FormData, fieldName: string) {
  const fieldValue = formData.get(fieldName);

  return typeof fieldValue === 'string' ? fieldValue.trim() : '';
}

function getServiceEmailCopy(selectedServiceValue: string) {
  switch (selectedServiceValue) {
    case 'Adventure':
      return {
        subjectLabel: 'Adventure',
        openingPhrase: 'an adventure booking for a private group, first adventure or special occasion',
      };
    case 'Edutainment':
      return {
        subjectLabel: 'Edutainment',
        openingPhrase: 'an edutainment experience for a learning-focused group',
      };
    case 'Business':
      return {
        subjectLabel: 'Business',
        openingPhrase: 'a business experience for a team or organisation',
      };
    case 'Not sure yet':
      return {
        subjectLabel: 'Advice needed',
        openingPhrase: 'a request where the best Sternlit Keep format still needs your advice',
      };
    default:
      return {
        subjectLabel: 'Booking enquiry',
        openingPhrase: 'a Sternlit Keep booking enquiry',
      };
  }
}

function getPlainValue(value: string, fallback = 'Not provided') {
  return value || fallback;
}

function getEmailOpening(details: BookingEmailDetails) {
  const serviceCopy = getServiceEmailCopy(details.selectedServiceValue);
  const sessionPhrase = details.sessionType
    ? `I selected ${details.sessionType} as the session type`
    : 'The exact session type still needs to be confirmed';
  const formatPhrase = details.sessionFormat === 'Online' ? 'online' : 'in person';

  return [
    `I am contacting you through the Sternlit Keep website about ${serviceCopy.openingPhrase}.`,
    `${sessionPhrase}, preferably ${formatPhrase}.`,
    'The details from the form are below for easy review.',
  ].join(' ');
}

function buildBookingEmailSubject(details: BookingEmailDetails) {
  const serviceCopy = getServiceEmailCopy(details.selectedServiceValue);
  const subjectParts = [
    'Sternlit Keep booking',
    serviceCopy.subjectLabel,
    details.sessionType,
    details.name,
  ].filter(Boolean);

  return subjectParts.join(' - ');
}

function buildBookingEmailBody(details: BookingEmailDetails) {
  const customerName = getPlainValue(details.name, 'Website visitor');
  const description = details.message || 'No extra description was provided in the form.';
  const pricingLine = [
    details.pricingEstimate.price,
    details.pricingEstimate.unit,
  ].filter(Boolean).join(' ');

  return [
    'Hello Sternlit Keep,',
    '',
    getEmailOpening(details),
    '',
    'Customer details',
    `Name: ${customerName}`,
    `Email: ${getPlainValue(details.email)}`,
    `Phone: ${getPlainValue(details.phone)}`,
    `Preferred language: ${getPlainValue(details.preferredLanguage)}`,
    '',
    'Booking request',
    `Service type: ${getPlainValue(details.selectedServiceValue, 'To be advised by Sternlit Keep')}`,
    `Session type: ${getPlainValue(details.sessionType, 'To be confirmed')}`,
    `Format: ${details.sessionFormat}`,
    `Website pricing indication: ${pricingLine || details.pricingEstimate.price}`,
    `Pricing note: ${details.pricingEstimate.note}`,
    '',
    'Description / extra context',
    description,
    '',
    'Could you please follow up with availability, next steps and any questions needed to prepare a quote?',
    '',
    'Kind regards,',
    customerName,
  ].join('\n');
}

function buildMailtoUrl(details: BookingEmailDetails) {
  const subject = buildBookingEmailSubject(details);
  const body = buildBookingEmailBody(details);

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactPage() {
  const serviceChoiceIdPrefix = useId();
  const bookingSectionRef = useRef<HTMLElement>(null);
  const bookingPanelRef = useRef<HTMLDivElement>(null);
  const [selectedServiceValue, setSelectedServiceValue] = useState(() => (
    getServiceValueFromSearch(window.location.search)
  ));
  const [previewedServiceId, setPreviewedServiceId] = useState<string | null>(null);
  const [preferredLanguage, setPreferredLanguage] = useState('English');
  const [sessionFormat, setSessionFormat] = useState<SessionFormat>('In person');
  const [sessionType, setSessionType] = useState<SessionType>('Introductory one-shot');
  const pricingEstimate = getPricingEstimate({
    selectedServiceValue,
    sessionFormat,
    sessionType,
  });
  const groupSizeGuidance = getGroupSizeGuidance(
    selectedServiceValue,
    sessionFormat,
    sessionType,
  );

  function selectService(value: string) {
    setSelectedServiceValue(value);
  }

  function scrollBookingPanelIntoView() {
    window.requestAnimationFrame(() => {
      const bookingSection = bookingSectionRef.current;
      const bookingPanel = bookingPanelRef.current;

      if (!bookingSection || !bookingPanel) {
        return;
      }

      const viewportHeight = window.innerHeight;
      const bookingPanelRect = bookingPanel.getBoundingClientRect();
      const bookingSectionRect = bookingSection.getBoundingClientRect();
      const bookingPanelTop = bookingPanelRect.top + window.scrollY;
      const bookingSectionTop = bookingSectionRect.top + window.scrollY;
      const bookingSectionBottom = bookingSectionTop + bookingSectionRect.height;
      const centeredPanelTop =
        bookingPanelTop + bookingPanelRect.height / 2 - viewportHeight / 2;
      const latestTopInsideSection = Math.max(
        bookingSectionTop,
        bookingSectionBottom - viewportHeight,
      );
      const maxPageScrollTop = Math.max(0, document.documentElement.scrollHeight - viewportHeight);
      const scrollTop = Math.min(
        Math.max(centeredPanelTop, bookingSectionTop),
        latestTopInsideSection,
        maxPageScrollTop,
      );
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      window.scrollTo({
        top: scrollTop,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  function selectServiceFromChoice(value: string) {
    selectService(value);
    scrollBookingPanelIntoView();
  }

  function selectSessionFormat(value: SessionFormat) {
    setSessionFormat(value);

    if (value === 'Online' && sessionType === 'Hobbelpaartje') {
      setSessionType('Introductory one-shot');
    }
  }

  function clearPreviewedService(choiceId: string) {
    setPreviewedServiceId((currentChoiceId) => (currentChoiceId === choiceId ? null : currentChoiceId));
  }

  function focusServiceChoice(choiceId: string) {
    window.requestAnimationFrame(() => {
      document.getElementById(`${serviceChoiceIdPrefix}-${choiceId}-trigger`)?.focus();
    });
  }

  function handleServiceChoiceKeyDown(event: KeyboardEvent<HTMLButtonElement>, choiceIndex: number) {
    let nextChoiceIndex = choiceIndex;

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextChoiceIndex = (choiceIndex + 1) % contactChoices.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextChoiceIndex = (choiceIndex - 1 + contactChoices.length) % contactChoices.length;
    } else if (event.key === 'Home') {
      nextChoiceIndex = 0;
    } else if (event.key === 'End') {
      nextChoiceIndex = contactChoices.length - 1;
    } else {
      return;
    }

    event.preventDefault();

    const nextChoice = contactChoices[nextChoiceIndex];
    selectService(nextChoice.value);
    setPreviewedServiceId(nextChoice.id);
    focusServiceChoice(nextChoice.id);
  }

  function handleContactFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) {
      return;
    }

    const formData = new FormData(form);
    const mailtoUrl = buildMailtoUrl({
      name: getFormString(formData, 'name'),
      email: getFormString(formData, 'email'),
      phone: getFormString(formData, 'phone'),
      preferredLanguage: getFormString(formData, 'preferred-language') || preferredLanguage,
      selectedServiceValue: getFormString(formData, 'service-type') || selectedServiceValue,
      sessionType: (getFormString(formData, 'session-type') || sessionType) as SessionType,
      sessionFormat: (getFormString(formData, 'session-format') || sessionFormat) as SessionFormat,
      message: getFormString(formData, 'message'),
      pricingEstimate,
    });

    window.location.href = mailtoUrl;
  }

  return (
    <div className="site-shell" id="top">
      <Header activePage="contact" />

      <main>
        {/* Hero follows the current contact wireframe with a large future background reserve. */}
        <section
          className="hero-section section-band section-band--light section-art-backdrop"
          aria-labelledby="contact-hero-title"
        >
          <div className="section-container contact-hero-layout">
            <div className="hero-content">
              <h1 id="contact-hero-title">Reserve your place at the table.</h1>
              <p className="hero-copy">
                Ready to start your adventure, edutainment experience or workshop? 
                Just fill in the form and we'll get back to you as soon as possible with opportunities tailored to you. 
              </p>
            </div>
          </div>
        </section>

        {/* Service choice comes before the form in the current Figma contact flow. */}
        <section className="section-band section-size--standard section-band--muted" id="contact-routes" aria-labelledby="contact-routes-title">
          <div className="section-container contact-choice-layout">
            <div className="contact-choice-center">
              <h2 id="contact-routes-title">Choose a service type:</h2>
              <div
                className="contact-choice-list"
                role="radiogroup"
                aria-labelledby="contact-routes-title"
              >
                {contactChoices.map((choice, choiceIndex) => {
                  const isSelected = selectedServiceValue === choice.value;
                  const isPreviewed = previewedServiceId === choice.id;
                  const isTooltipVisible = isSelected || isPreviewed;
                  const tooltipId = `${serviceChoiceIdPrefix}-${choice.id}-tooltip`;

                  return (
                    <div
                      className={`contact-choice-row contact-choice-row--tooltip-${choice.tooltipSide}`}
                      key={choice.id}
                    >
                      <div className="contact-choice-tooltip-slot">
                        <p
                          className={`contact-choice-tooltip contact-choice-tooltip--${choice.tooltipSide} ${
                            isTooltipVisible ? 'is-visible' : ''
                          }`}
                          id={tooltipId}
                          aria-hidden={!isTooltipVisible}
                        >
                          {choice.tooltip}
                        </p>
                      </div>
                      <button
                        className={`flow-card contact-choice-card contact-choice-trigger ${
                          isSelected ? 'is-selected' : ''
                        } ${isPreviewed ? 'is-previewed' : ''}`}
                        id={`${serviceChoiceIdPrefix}-${choice.id}-trigger`}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        aria-describedby={isTooltipVisible ? tooltipId : undefined}
                        onClick={() => selectServiceFromChoice(choice.value)}
                        onFocus={() => setPreviewedServiceId(choice.id)}
                        onBlur={() => clearPreviewedService(choice.id)}
                        onMouseEnter={() => setPreviewedServiceId(choice.id)}
                        onMouseLeave={() => clearPreviewedService(choice.id)}
                        onKeyDown={(event) => handleServiceChoiceKeyDown(event, choiceIndex)}
                      >
                        <RpgIcon name={choice.icon} />
                        <span className="contact-choice-card-copy">
                          <span className="contact-choice-card-title">{choice.title}</span>
                          <span className="contact-choice-card-description">{choice.description}</span>
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Booking form matches the current direct-contact panel plus form-panel layout. */}
        <section
          className="section-band section-size--form section-band--light"
          id="contact-enquiry"
          ref={bookingSectionRef}
          aria-labelledby="contact-enquiry-title"
        >
          <div className="section-container">
            <div className="section-title-line">
              <span aria-hidden="true" />
              <h2 id="contact-enquiry-title">Contact / booking form</h2>
              <span aria-hidden="true" />
            </div>

            <div className="contact-booking-layout" ref={bookingPanelRef}>
              <aside className="contact-direct-panel pricing-estimate-panel" aria-labelledby="pricing-estimate-title">
                <div className="pricing-estimate-copy">
                  <h3 id="pricing-estimate-title">Pricing</h3>
                  <p>
                    Every adventure is tailor-made, and requires a different amount of preparation, research,
                    travel and story design. this estimate is therefore a starting price;
                    the final quote is confirmed after intake.
                  </p>
                </div>

                <div className="pricing-estimate-card" aria-live="polite">
                  <span>{pricingEstimate.label}</span>
                  <div className="pricing-estimate-value">
                    <strong>{pricingEstimate.price}</strong>
                    {pricingEstimate.unit ? <small>{pricingEstimate.unit}</small> : null}
                  </div>
                  <p>{pricingEstimate.note}</p>
                </div>
              </aside>

              <form
                className="contact-form contact-form--figma"
                action={`mailto:${CONTACT_EMAIL}`}
                onSubmit={handleContactFormSubmit}
              >
                {/* Contact fields follow the Figma form panel: short details left, description right. */}
                <div className="contact-form-left">
                  <div className="form-field">
                    <label htmlFor="contact-name">Name*</label>
                    <input id="contact-name" name="name" type="text" autoComplete="name" required />
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-email">Email*</label>
                    <input id="contact-email" name="email" type="email" autoComplete="email" required />
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-phone">Phone</label>
                    <input id="contact-phone" name="phone" type="tel" autoComplete="tel" />
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-group-size">Group size</label>
                    <input id="contact-group-size" name="group-size" type="hidden" value={groupSizeGuidance} />
                    <p className="form-static-value" aria-live="polite">
                      {selectedServiceValue === 'Edutainment' || selectedServiceValue === 'Business' ? (
                        groupSizeGuidance
                      ) : sessionType === 'Hobbelpaartje' ? (
                        groupSizeGuidance
                      ) : sessionFormat === 'In person' ? (
                        <>
                          Up to six people. For special requests, please specify in the description or{' '}
                          <a href={`mailto:${CONTACT_EMAIL}`}>contact us</a> for further clarification.
                        </>
                      ) : sessionType === 'Campaign' ? (
                        groupSizeGuidance
                      ) : (
                        'Please specify in description.'
                      )}
                    </p>
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-preferred-language">Preferred language</label>
                    <select
                      id="contact-preferred-language"
                      name="preferred-language"
                      value={preferredLanguage}
                      onChange={(event) => setPreferredLanguage(event.target.value)}
                    >
                      <option value="English">English</option>
                      <option value="Dutch">Dutch</option>
                    </select>
                  </div>
                </div>

                <div className="contact-form-right">
                  <div className="form-field form-field--service-type">
                    <label htmlFor="contact-service-type">Service type*</label>
                    <select
                      id="contact-service-type"
                      name="service-type"
                      value={selectedServiceValue}
                      onChange={(event) => selectService(event.target.value)}
                      required
                    >
                      <option value="" disabled>
                        Select a service type
                      </option>
                      {contactChoices.map((choice) => (
                        <option key={choice.id} value={choice.value}>
                          {choice.value}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-session-type">Session type*</label>
                    <select
                      id="contact-session-type"
                      name="session-type"
                      value={sessionType}
                      onChange={(event) => setSessionType(event.target.value as SessionType)}
                      required
                    >
                      <option value="" disabled>
                        Select a session type
                      </option>
                      {sessionTypeOptions.map((option) => (
                        <option
                          key={option.value}
                          value={option.value}
                          disabled={option.inPersonOnly && sessionFormat === 'Online'}
                        >
                          {option.label}
                          {option.inPersonOnly ? ' (in person only)' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-session-format">In person / online</label>
                    <select
                      id="contact-session-format"
                      name="session-format"
                      value={sessionFormat}
                      onChange={(event) => selectSessionFormat(event.target.value as SessionFormat)}
                    >
                      <option value="In person">In person</option>
                      <option value="Online">Online</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-message">Description*</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={12}
                      placeholder={`Describe what your requested session looks like. Please include at least:
- Event type
- Story type
- Practical notes`}
                      required
                    />
                  </div>
                  <button className="button button-primary contact-send-button" type="submit">
                    Send enquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* Process section uses the calmer vertical timeline from the current Figma frame. */}
        <section
          className="section-band section-size--standard section-band--muted"
          id="contact-process"
          aria-labelledby="contact-process-title"
        >
          <div className="section-container contact-process-layout">
            <div className="section-copy">
              <h2 id="contact-process-title">What happens next</h2>
              <p>
                After your initial submission, 
                Sternlit keep will respond and schedule a follow-up meeting. Here, you can specify precise wishes in terms of world theme,
                 educational goals, characters, and more. Then, Sternlit will go hard at work creating the best personalized story for you, and reach out to for a final session date.  
              </p>
            </div>

            <div className="contact-process-list">
              {nextSteps.map((step) => (
                <article className="flow-card" key={step.title}>
                  <RpgIcon name={step.icon} />
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
