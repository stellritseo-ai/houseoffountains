import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
  LocalSeoPageConfig,
  SERVICE_AREAS,
} from '../data/seoData';
import { PageBanner } from '../components/PageBanner';
import { SeoHead } from '../components/SeoHead';
import { FaqSection } from '../components/FaqSection';
import { ImageLightbox } from '../components/ImageLightbox';
import { DollarIcon, ExpandIcon, MapMarkedIcon, PhoneIcon } from '../components/Icons';

interface LocalServicePageProps {
  config: LocalSeoPageConfig;
}

export const LocalServicePage: React.FC<LocalServicePageProps> = ({ config }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const path = `/${config.slug}`;
  const schemas = [
    buildServiceSchema(config),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: config.anchorLabel, path },
    ]),
    buildFaqSchema(config.faqs),
  ];

  return (
    <>
      <SeoHead
        title={config.metaTitle}
        description={config.metaDescription}
        path={path}
        keywords={config.keywords}
        image={config.featureImage}
        jsonLd={schemas}
      />

      <PageBanner pageTitle={config.pageTitle} subtitle={config.bannerSubtitle} />

      {/* Editorial Split Overview (Follows Landing Page Warm Card) */}
      <section className="hof-split-section hof-local-split">
        <div className="hof-split-card bg-warm">
          <div className="hof-split-inner">
            <div className="hof-split-text-col">
              <img
                src="/uploads/2026/02/site-logo.png"
                alt="The House of Fountains Nashville TN"
                className="hof-split-logo"
                width={226}
              />
              <h2 className="hof-split-heading">{config.introHeading}</h2>
              <p className="hof-split-body">{config.introBody}</p>
              <div className="hof-local-btn-row">
                <Link
                  to={`/get-price?type=${encodeURIComponent(config.quoteCategory)}`}
                  className="hof-pill-btn"
                >
                  Request A Quote
                </Link>
                <Link
                  to={config.relatedCollectionPath}
                  className="hof-pill-btn hof-pill-btn-slate"
                >
                  {config.relatedCollectionLabel}
                </Link>
              </div>
            </div>
            <div className="hof-split-media-col">
              <img
                src={config.featureImage}
                alt={config.pageTitle}
                className="hof-split-image"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights & Middle Tennessee Service Areas */}
      <section className="hof-split-section hof-local-details">
        <div className="hof-split-card bg-white-shadow">
          <div className="hof-local-details-inner">
            <div className="hof-local-details-copy">
              <span className="hof-gallery-kicker">
                412 Ezell Pike · Nashville, TN 37217
              </span>
              <h2 className="hof-split-heading">{config.detailHeading}</h2>
              <p className="hof-split-body">{config.detailBody}</p>

              <ul className="hof-local-highlights">
                {config.highlights.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>

            <div className="hof-local-areas-box">
              <h3 className="hof-local-areas-title">
                Areas We Serve Around Nashville &amp; Nationwide
              </h3>
              <p className="hof-local-areas-note">
                Visit our Nashville showroom or arrange direct doorstep delivery
                and white-glove installation across Middle Tennessee and the US:
              </p>
              <div className="hof-material-pills">
                {SERVICE_AREAS.map((area) => (
                  <span key={area} className="hof-material-pill">
                    {area}
                  </span>
                ))}
              </div>
              <div className="hof-local-areas-cta">
                <a href="tel:(615) 568-3154" className="hof-btn hof-btn-phone">
                  <PhoneIcon size={14} />
                  <span>(615) 568-3154</span>
                </a>
                <a
                  href="https://maps.app.goo.gl/5PduLmz4gdtXhiMf7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hof-btn hof-btn-bronze"
                >
                  <MapMarkedIcon size={15} />
                  <span>Directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Gallery */}
      <section className="hof-gallery-section">
        <div className="hof-gallery-card">
          <div className="hof-gallery-header">
            <span className="hof-gallery-kicker">
              Featured Showroom Selection · Nashville, TN
            </span>
            <h2 className="hof-gallery-heading">{config.anchorLabel}</h2>
          </div>

          <div className="hof-gallery-grid">
            {config.gallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="hof-gallery-tile"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${item.alt}`}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
                <span className="hof-tile-badge" aria-hidden="true">
                  No. {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="hof-tile-zoom" aria-hidden="true">
                  <ExpandIcon size={15} />
                </span>
              </button>
            ))}
          </div>

          <div className="hof-gallery-cta-wrap">
            <div className="hof-gallery-actions">
              <Link to={config.relatedCollectionPath} className="hof-action-pill">
                <span>{config.relatedCollectionLabel}</span>
              </Link>
              <Link
                to={`/get-price?type=${encodeURIComponent(config.quoteCategory)}`}
                className="hof-action-pill hof-action-pill-slate"
              >
                <DollarIcon size={15} />
                <span>Request A Quote</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Local FAQ Section (Backed by FAQPage JSON-LD) */}
      <FaqSection
        badge={`${config.quoteCategory} FAQ · Nashville, TN`}
        heading={`Frequently Asked Questions About ${config.anchorLabel}`}
        items={config.faqs}
      />

      <ImageLightbox
        items={config.gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        quoteCategory={config.quoteCategory}
      />
    </>
  );
};
