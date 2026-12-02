import React from 'react';
import { Link } from 'react-router-dom';
import { HOME_CATEGORIES, HOME_FEATURES } from '../data/siteData';
import { PageBanner } from '../components/PageBanner';
import { SeoHead } from '../components/SeoHead';
import { buildBreadcrumbSchema, SITE_URL } from '../data/seoData';
import { DollarIcon, MapMarkedIcon, PhoneIcon } from '../components/Icons';

const ABOUT_STATS = [
  { value: '100,000+', label: 'Orders Fulfilled Across the US' },
  { value: '5', label: 'Signature Stone & Metal Materials' },
  { value: '24/7', label: 'Dedicated Live Client Support' },
  { value: '5.0 ★', label: 'Verified Google Client Rating' },
];

const SIGNATURE_MATERIALS = [
  'European Quarried Marble',
  'Hand-Carved Cantera Stone',
  'Patinated Cast Bronze',
  'Polished Stainless Steel',
  'Architectural Concrete',
];

const CRAFT_STEPS = [
  {
    step: '01',
    title: 'Design & Stone Selection',
    detail:
      'Choose from our Nashville showroom inventory or collaborate with our specialists on custom dimensions and stone finishes.',
  },
  {
    step: '02',
    title: 'Artisan Carving & Quality Control',
    detail:
      'Our dedicated quality control team oversees every stage of hand-carving with real-time progress updates before shipment.',
  },
  {
    step: '03',
    title: 'Delivery & Expert Installation',
    detail:
      'Direct local delivery and nationwide placement with our trusted traveling installation partners.',
  },
];

export const AboutPage: React.FC = () => {
  const schemas = [
    {
      '@type': 'AboutPage',
      name: 'About The House of Fountains — Nashville, TN',
      url: `${SITE_URL}/about-us`,
      mainEntity: { '@id': `${SITE_URL}/#business` },
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about-us' },
    ]),
  ];

  return (
    <>
      <SeoHead
        title="About Us | The House of Fountains — Luxury Stone Showroom in Nashville, TN"
        description="Learn about The House of Fountains at 412 Ezell Pike, Nashville, TN. Since 2020, we have crafted heirloom marble fountains, gazebos, fireplace mantels, bronze statues, and planters."
        path="/about-us"
        keywords="About The House of Fountains, Nashville marble fountain showroom, luxury architectural stone Tennessee, Cantera stone artisans Nashville"
        image="/uploads/2026/02/show1.png"
        jsonLd={schemas}
      />

      <PageBanner
        pageTitle="About Us"
        subtitle="Nashville’s premier destination for hand-carved marble fountains, bronze sculptures, Cantera stone gazebos, and European architectural stonework."
      />

      {/* Section 1: Manifesto + Key Milestones */}
      <section className="hof-about-page-intro">
        <div className="hof-craft-intro">
          <span className="hof-gallery-kicker">Nashville, Tennessee · Est. 2020</span>
          <h2 className="hof-craft-title">
            Proudly Crafting Timeless Sculptures &amp; Architectural Stone
          </h2>
          <div className="hof-craft-text">
            <p>
              Welcome to The House of Fountains—where meticulous artisan
              craftsmanship meets enduring architectural beauty for residences,
              gardens, and estates across the United States.
            </p>
          </div>
        </div>

        <div className="hof-stats-grid">
          {ABOUT_STATS.map((stat) => (
            <div key={stat.label} className="hof-stat-card">
              <p className="hof-stat-value">{stat.value}</p>
              <p className="hof-stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Brand Story Split Card (Matches Landing Page Warm Card) */}
      <section className="hof-split-section hof-about-split">
        <div className="hof-split-card bg-warm">
          <div className="hof-split-inner">
            <div className="hof-split-text-col">
              <img
                src="/uploads/2026/02/site-logo.png"
                alt="The House of Fountains"
                className="hof-split-logo"
                width={226}
              />
              <h2 className="hof-split-heading">Our Story &amp; Heritage</h2>
              <p className="hof-split-body">
                Inspired by the timeless elegance of Cantera stone and the classic
                beauty of bronze sculpture, The House of Fountains brings museum-grade
                artistry to your doorstep. Whether you are seeking a monumental
                estate centerpiece or a refined accent for a quiet garden nook,
                our curated selection of fountains, benches, fireplace mantels,
                regal lion statuary, and carved urns is crafted to transform your
                space into a sanctuary.
              </p>
              <Link to="/fountains" className="hof-pill-btn">
                Explore Our Collection
              </Link>
            </div>
            <div className="hof-split-media-col">
              <img
                src="/uploads/2026/02/show1.png"
                alt="Hand-carved marble sculpture craftsmanship"
                className="hof-split-image"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Four Value Pillars (Exact Landing Page Feature Cards Pattern) */}
      <section className="hof-about-section hof-about-pillars">
        <div className="hof-about-intro">
          <h2 className="hof-about-title">Why Choose The House of Fountains</h2>
          <div className="hof-about-text">
            <p>
              Every piece we offer is backed by rigorous quality inspection,
              transparent guidance, and reliable delivery from our Nashville
              showroom to your property.
            </p>
          </div>
        </div>

        <div className="hof-features-grid">
          {HOME_FEATURES.map((feat) => (
            <div key={feat.title} className="hof-feature-card">
              <img
                src={feat.image}
                alt={feat.title}
                className="hof-feature-icon"
                loading="lazy"
              />
              <h3 className="hof-feature-title">{feat.title}</h3>
              <p className="hof-feature-desc">{feat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Materials & Craftsmanship Split Card (Matches Landing Page Gradient Card) */}
      <section className="hof-split-section hof-about-split">
        <div className="hof-split-card bg-gradient-soft">
          <div className="hof-split-inner">
            <div className="hof-split-media-col align-start">
              <img
                src="/uploads/2026/02/bb11.png"
                alt="European quarried marble fireplace surround"
                className="hof-split-image"
                loading="lazy"
              />
            </div>
            <div className="hof-split-text-col">
              <img
                src="/uploads/2026/02/site-logo.png"
                alt="The House of Fountains"
                className="hof-split-logo"
                width={226}
              />
              <h2 className="hof-split-heading">
                Heirloom Materials Built to Last Centuries
              </h2>
              <p className="hof-split-body">
                We specialize in hand-carved luxury sculptures and architectural
                works sculpted from five enduring materials. Every fountain,
                gazebo, fireplace mantel, and statue is inspected by our quality
                control team from initial stone block selection through final
                hand-polishing.
              </p>
              <div className="hof-material-pills">
                {SIGNATURE_MATERIALS.map((mat) => (
                  <span key={mat} className="hof-material-pill">
                    {mat}
                  </span>
                ))}
              </div>
              <Link to="/architectural" className="hof-pill-btn">
                View Architectural Works
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: From Quarry to Estate — Video + 3-Step Process */}
      <section className="hof-split-section hof-about-split">
        <div className="hof-split-card bg-white-shadow">
          <div className="hof-split-inner">
            <div className="hof-split-text-col">
              <img
                src="/uploads/2026/02/site-logo.png"
                alt="The House of Fountains"
                className="hof-split-logo"
                width={226}
              />
              <h2 className="hof-split-heading">
                From Showroom to Installation
              </h2>
              <div className="hof-process-list">
                {CRAFT_STEPS.map((item) => (
                  <div key={item.step} className="hof-process-item">
                    <span className="hof-process-num">{item.step}</span>
                    <div>
                      <h3 className="hof-process-title">{item.title}</h3>
                      <p className="hof-process-detail">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/get-price" className="hof-pill-btn">
                Request A Custom Quote
              </Link>
            </div>
            <div className="hof-split-media-col">
              <video
                className="hof-split-video"
                src="/uploads/2026/02/WhatsApp-Video-2026-02-03-at-10.43.01-PM.mp4"
                poster="/uploads/2026/02/g1.png"
                autoPlay
                muted
                loop
                playsInline
                controls
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Browse Our Collections (Exact Landing Page Category Cards) */}
      <section className="hof-craft-section hof-about-categories">
        <div className="hof-row-header">
          <h2 className="hof-section-h2">Explore Our Collections</h2>
          <Link to="/fountains" className="hof-pill-btn">
            View All Category
          </Link>
        </div>

        <div className="hof-category-grid">
          {HOME_CATEGORIES.map((cat) => (
            <Link key={cat.title} to={cat.to} className="hof-category-card">
              <img
                src={cat.image}
                alt={cat.title}
                className="hof-category-img"
                loading="lazy"
              />
              <h3 className="hof-category-label">{cat.title}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 7: Visit Our Nashville Showroom CTA Banner */}
      <section className="hof-form-page-section">
        <div className="hof-gradient-panel hof-about-cta-panel">
          <span className="hof-badge-pill">Visit Our Nashville Showroom</span>
          <h2 className="hof-panel-heading" style={{ textAlign: 'center' }}>
            Experience Our Masterworks in Person
          </h2>
          <p className="hof-panel-lead" style={{ textAlign: 'center' }}>
            Come visit us at 412 Ezell Pike, Nashville, TN 37217 to walk our
            outdoor marble gazebos, fountains, fireplace surrounds, and bronze
            statuary gallery—or call our team for personalized guidance.
          </p>
          <div className="hof-map-actions">
            <a
              href="https://maps.app.goo.gl/5PduLmz4gdtXhiMf7"
              target="_blank"
              rel="noopener noreferrer"
              className="hof-badge-pill"
            >
              <MapMarkedIcon size={15} />
              <span>Visit Our Store</span>
            </a>
            <Link to="/get-price" className="hof-badge-pill hof-badge-pill-ghost">
              <DollarIcon size={14} />
              <span>Get a Price</span>
            </Link>
            <a href="tel:(615) 568-3154" className="hof-badge-pill hof-badge-pill-ghost">
              <PhoneIcon size={14} />
              <span>(615) 568-3154</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
