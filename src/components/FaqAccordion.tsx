import { useId, useState } from 'react';

export type FaqItem = {
  question: string;
  answer: string;
};

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const baseId = useId();
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set());

  function toggleItem(index: number) {
    setOpenItems((currentOpenItems) => {
      const nextOpenItems = new Set(currentOpenItems);

      if (nextOpenItems.has(index)) {
        nextOpenItems.delete(index);
      } else {
        nextOpenItems.add(index);
      }

      return nextOpenItems;
    });
  }

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const isOpen = openItems.has(index);
        const answerId = `${baseId}-answer-${index}`;
        const questionId = `${baseId}-question-${index}`;

        return (
          <article className={`faq-row ${isOpen ? 'is-open' : ''}`} key={item.question}>
            <h3 className="faq-question" id={questionId}>
              <button
                className="faq-trigger"
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => toggleItem(index)}
              >
                <span>{item.question}</span>
                <span className="faq-row__icon" aria-hidden="true">
                  v
                </span>
              </button>
            </h3>
            <div
              className="faq-answer-wrap"
              id={answerId}
              role="region"
              aria-labelledby={questionId}
              aria-hidden={!isOpen}
            >
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
