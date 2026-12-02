import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  ARCHITECTURAL_GALLERY,
  FOUNTAINS_GALLERY,
  GalleryItem,
  PLANTERS_GALLERY,
  STATUARY_GALLERY,
} from '../data/siteData';
import { PageBanner } from '../components/PageBanner';
import { ImageLightbox } from '../components/ImageLightbox';
import { SeoHead } from '../components/SeoHead';
import { buildBreadcrumbSchema, buildCollectionSchema } from '../data/seoData';
import { DollarIcon, ExpandIcon, MapMarkedIcon } from '../components/Icons';

const COLLECTION_TABS = [
  { label: 'Fountains', to: '/fountains', count: FOUNTAINS_GALLERY.length },
  { label: 'Architectural', to: '/architectural', count: ARCHITECTURAL_GALLERY.length },
  { label: 'Statuary', to: '/statuary', count: STATUARY_GALLERY.length },
  { label: 'Planters', to: '/planters', count: PLANTERS_GALLERY.length },
];

interface CategoryGalleryPageProps {
  pageTitle: string;
  sectionHeading: string;
  subtitle?: string;
  path: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  items: GalleryItem[];
}

export const CategoryGalleryPage: React.FC<CategoryGalleryPageProps> = ({
  pageTitle,
  sectionHeading,
  subtitle,
  path,
  seoTitle,
  seoDescription,
  seoKeywords,
  items,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const schemas = [
    buildCollectionSchema(seoTitle, seoDescription, path, items),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: pageTitle, path },
    ]),
  ];

  return (
    <>
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        path={path}
        keywords={seoKeywords}
        image={items[0]?.src || '/uploads/2026/02/b3.png'}
        jsonLd={schemas}
      />

      <PageBanner pageTitle={pageTitle} subtitle={subtitle} />

      <section className="hof-gallery-section">
        <div className="hof-gallery-card">
          <div className="hof-gallery-header">
            <span className="hof-gallery-kicker">
              Nashville Showroom · {items.length} Curated Pieces
            </span>
            <h2 className="hof-gallery-heading">{sectionHeading}</h2>
            <nav className="hof-collection-tabs" aria-label="Browse collections">
              {COLLECTION_TABS.map((tab) => (
                <NavLink
                  key={tab.to}
                  to={tab.to}
                  className={({ isActive }) =>
                    `hof-collection-tab${isActive ? ' active' : ''}`
                  }
                >
                  <span>{tab.label}</span>
                  <span className="hof-collection-tab-count">
                    {String(tab.count).padStart(2, '0')}
                  </span>
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="hof-gallery-grid">
            {items.map((item, idx) => (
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
            <p className="hof-gallery-cta-note">
              Visit our showroom at 412 Ezell Pike, Nashville, TN or request
              direct atelier pricing and delivery options.
            </p>
            <div className="hof-gallery-actions">
              <a
                href="https://maps.app.goo.gl/5PduLmz4gdtXhiMf7"
                target="_blank"
                rel="noopener noreferrer"
                className="hof-action-pill"
              >
                <MapMarkedIcon size={17} />
                <span>Visit Our Store</span>
              </a>
              <Link
                to={`/get-price?type=${encodeURIComponent(pageTitle)}`}
                className="hof-action-pill hof-action-pill-slate"
              >
                <DollarIcon size={15} />
                <span>Request A Quote</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ImageLightbox
        items={items}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        quoteCategory={pageTitle}
      />
    </>
  );
};
