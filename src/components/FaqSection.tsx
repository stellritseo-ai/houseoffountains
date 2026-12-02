import React from 'react';
import { FaqItem } from '../data/seoData';

interface FaqSectionProps {
  badge?: string;
  heading?: string;
  items: FaqItem[];
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  badge = 'Frequently Asked Questions',
  heading = 'Common Questions About Our Nashville Showroom & Stonework',
  items,
}) => {
  return (
    <section className="hof-faq-section" aria-label={heading}>
      <div className="hof-faq-card">
        <div className="hof-faq-header">
          <span className="hof-reviews-badge">{badge}</span>
          <h2 className="hof-faq-heading">{heading}</h2>
        </div>

        <div className="hof-faq-list">
          {items.map((item, idx) => (
            <details
              key={item.question}
              className="hof-faq-item"
              open={idx === 0}
            >
              <summary className="hof-faq-question">
                <span>{item.question}</span>
                <span className="hof-faq-icon" aria-hidden="true" />
              </summary>
              <div className="hof-faq-answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
