import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BLOG_POSTS,
  FEATURED_PRODUCTS,
  GOOGLE_REVIEWS,
  HERO_SLIDES,
  HOME_CAROUSEL_ITEMS,
  HOME_CATEGORIES,
  HOME_FEATURES,
  RECENT_PROJECTS_GALLERY,
} from '../data/siteData';
import { ChevronLeftIcon, ChevronRightIcon } from '../components/Icons';
import { ImageLightbox } from '../components/ImageLightbox';
import { SeoHead } from '../components/SeoHead';
import { FaqSection } from '../components/FaqSection';
import { buildFaqSchema, HOME_FAQS } from '../data/seoData';

function useViewportSlides(desktop: number, tablet: number, mobile: number) {
  const getCount = () => {
    if (typeof window === 'undefined') return desktop;
    if (window.innerWidth <= 767) return mobile;
    if (window.innerWidth <= 1024) return tablet;
    return desktop;
  };
  const [count, setCount] = useState(getCount);

  useEffect(() => {
    const onResize = () => setCount(getCount());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [desktop, tablet, mobile]);

  return count;
}

export const HomePage: React.FC = () => {
  const [heroIndex, setHeroIndex] = useState(0);
  const [fountainSlide, setFountainSlide] = useState(0);
  const [reviewSlide, setReviewSlide] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const fountainVisible = useViewportSlides(4, 2, 1);
  const reviewVisible = useViewportSlides(3, 2, 1);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const fountainMaxIndex = Math.max(0, HOME_CAROUSEL_ITEMS.length - fountainVisible);
  const clampedFountainSlide = Math.min(fountainSlide, fountainMaxIndex);

  const reviewMaxIndex = Math.max(0, GOOGLE_REVIEWS.length - reviewVisible);
  const clampedReviewSlide = Math.min(reviewSlide, reviewMaxIndex);

  const nextFountain = () => {
    if (fountainMaxIndex === 0) return;
    setFountainSlide((prev) => (prev >= fountainMaxIndex ? 0 : prev + 1));
  };

  const prevFountain = () => {
    if (fountainMaxIndex === 0) return;
    setFountainSlide((prev) => (prev <= 0 ? fountainMaxIndex : prev - 1));
  };

  const nextReview = () => {
    if (reviewMaxIndex === 0) return;
    setReviewSlide((prev) => (prev >= reviewMaxIndex ? 0 : prev + 1));
  };

  const prevReview = () => {
    if (reviewMaxIndex === 0) return;
    setReviewSlide((prev) => (prev <= 0 ? reviewMaxIndex : prev - 1));
  };

  return (
    <>
      <SeoHead
        title="The House of Fountains – Luxury Marble Fountains, Gazebos & Sculptures in Nashville, TN"
        description="Luxury outdoor marble fountains, Cantera stone gazebos, French marble fireplace mantels, bronze & stone statuary, benches, and planters. Visit our Nashville, TN showroom at 412 Ezell Pike or call (615) 568-3154."
        path="/"
        keywords="Fountains store in Nashville TN, outdoor marble fountains Nashville, marble gazebos Nashville TN, stone benches Nashville TN, lion statues Nashville TN, French marble fireplace mantels Nashville, architectural stonework Nashville TN, luxury outdoor planters Nashville"
        image="/uploads/2026/02/b1.png"
        jsonLd={buildFaqSchema(HOME_FAQS)}
      />

      {/* Section 1: Hero Slideshow */}
      <section className="hof-hero-section">
        <div className="hof-hero-inner">
          {HERO_SLIDES.map((src, idx) => (
            <div
              key={src}
              className={`hof-hero-slide${idx === heroIndex ? ' is-active' : ''}`}
              style={{ backgroundImage: `url(${src})` }}
              aria-hidden="true"
            />
          ))}
          <div className="hof-hero-overlay" aria-hidden="true" />
          <div className="hof-hero-content">
            <h1 className="hof-hero-heading">
              Luxury Sculptures Available in Marble, Stainless Steel, Bronze ,Cantera
              &amp; Concrete Materials.&nbsp; We Specialize in Exquisite Outdoor
              Fountains, Gazebos and Sculptures.
              <br />
              Marble Gazebos Come Visit Us At 412 Ezell Pike, Nashville, TN
            </h1>
            <div className="hof-hero-buttons">
              <Link to="/fountains" className="hof-hero-btn liquid-glass">
                View Our Collection
              </Link>
              <Link to="/get-price" className="hof-hero-btn liquid-glass">
                Book Fountains
              </Link>
            </div>
          </div>
          <div className="hof-hero-dots" aria-label="Hero slide navigation">
            {HERO_SLIDES.map((src, idx) => (
              <button
                key={src}
                type="button"
                className={`hof-hero-dot${idx === heroIndex ? ' is-active' : ''}`}
                aria-label={`Show slide ${idx + 1}`}
                onClick={() => setHeroIndex(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Proudly Crafting & Browse By Category */}
      <section className="hof-craft-section">
        <div className="hof-craft-intro">
          <h2 className="hof-craft-title">
            Proudly Crafting the Stunning Sculpture
          </h2>
          <div className="hof-craft-text">
            <p>
              We are dedicated to creating beautiful, durable, and affordable
              sculpture artworks, combining meticulous craftsmanship with artistic
              integrity to bring
            </p>
            <p>timeless beauty to your space.</p>
          </div>
        </div>

        <div className="hof-row-header">
          <h2 className="hof-section-h2">Browse By Category</h2>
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

      {/* Section 3: The House of Fountains + 4 Feature Cards */}
      <section id="about" className="hof-about-section">
        <div className="hof-about-intro">
          <h2 className="hof-about-title">The House of Fountains</h2>
          <div className="hof-about-text">
            <p>
              Welcome to The House of Fountains, Nashville&rsquo;s premier
              destination for exquisite outdoor living and architectural stone.
              Inspired by the timeless elegance of Cantera stone and the classic
              beauty of bronze sculpture, we bring artistry to your doorstep.
              Whether you are looking for a grand centerpiece or a charming
              addition to a garden nook, our curated selection of fountains is
              designed to transform your space into a sanctuary. Beyond our
              signature water features, we specialize in high-quality benches,
              fireplace mantels, and regal lion statuary. We also offer a diverse
              collection of pots and urns to perfect your landscape. Visit us
              today to experience the perfect blend of craftsmanship and
              tranquility.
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

      {/* Section 4: 4-Slide Flip-Box Carousel */}
      <section className="hof-carousel-section">
        <div className="hof-carousel-wrap">
          <button
            type="button"
            className="hof-carousel-arrow hof-carousel-prev"
            aria-label="Previous slide"
            onClick={prevFountain}
          >
            <ChevronLeftIcon size={15} />
          </button>

          <div className="hof-carousel-viewport">
            <div
              className="hof-carousel-track"
              style={{
                gridAutoColumns: `calc((100% - ${(fountainVisible - 1) * 50}px) / ${fountainVisible})`,
                gap: '50px',
                transform: `translateX(calc(-${clampedFountainSlide} * ((100% + 50px) / ${fountainVisible})))`,
              }}
            >
              {HOME_CAROUSEL_ITEMS.map((item) => (
                <div key={item.id} className="hof-flip-card-wrap">
                  <div className="hof-flip-box">
                    <div
                      className="hof-flip-layer"
                      style={{ backgroundImage: `url(${item.image})` }}
                      aria-hidden="true"
                    />
                    <div
                      className="hof-flip-layer hof-flip-back"
                      style={{ backgroundImage: `url(${item.image})` }}
                    >
                      <Link to="/get-price" className="hof-flip-book-btn">
                        Book Now
                      </Link>
                    </div>
                  </div>
                  <p className="hof-flip-subtitle">{item.brand}</p>
                  <h3 className="hof-flip-title">
                    <Link to={item.to}>{item.title}</Link>
                  </h3>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="hof-carousel-arrow hof-carousel-next"
            aria-label="Next slide"
            onClick={nextFountain}
          >
            <ChevronRightIcon size={15} />
          </button>
        </div>
      </section>

      {/* Section 5: Quality Is Our Life */}
      <section className="hof-split-section sec-quality">
        <div className="hof-split-card bg-warm">
          <div className="hof-split-inner">
            <div className="hof-split-text-col">
              <img
                src="/uploads/2026/02/site-logo.png"
                alt="The House of Fountains"
                className="hof-split-logo"
                width={226}
              />
              <h2 className="hof-split-heading">Quality Is Our Life</h2>
              <p className="hof-split-body">
                The House of Fountains has a quality control team that oversees
                the entire sculpture production process. A professional sales team
                provides real-time progress feedback to ensure that your sculptures
                are of excellent quality and can last for hundreds of years.
              </p>
              <Link to="/statuary" className="hof-pill-btn">
                Browse Now
              </Link>
            </div>
            <div className="hof-split-media-col">
              <img
                src="/uploads/2026/02/show1.png"
                alt="Quality marble craftsmanship"
                className="hof-split-image"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Featured Products */}
      <section className="hof-featured-section">
        <div className="hof-featured-header">
          <h2 className="hof-section-h2">Featured Products</h2>
          <Link to="/statuary" className="hof-pill-btn">
            View All Category
          </Link>
        </div>

        <div className="hof-featured-grid">
          {FEATURED_PRODUCTS.map((prod) => (
            <div key={prod.id} className="hof-product-card">
              <div className="hof-product-media">
                <img src={prod.image} alt={prod.title} loading="lazy" />
              </div>
              <p className="hof-product-cat">{prod.category}</p>
              <h3 className="hof-product-title">{prod.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Section 7: Recent Projects + 4-Image Gallery */}
      <section className="hof-recent-section">
        <div className="hof-split-card bg-white-shadow">
          <div className="hof-split-inner">
            <div className="hof-split-media-col align-start">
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
            <div className="hof-split-text-col">
              <img
                src="/uploads/2026/02/site-logo.png"
                alt="The House of Fountains"
                className="hof-split-logo"
                width={226}
              />
              <h2 className="hof-split-heading">Recent Projects</h2>
              <p className="hof-split-body">
                Browse some of our impressive recent projects, installed with the
                help of our reliable and well-regarded traveling installation
                partner
              </p>
              <Link to="/fountains" className="hof-pill-btn">
                Browse Now
              </Link>
            </div>
          </div>
        </div>

        <div className="hof-recent-gallery">
          {RECENT_PROJECTS_GALLERY.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="hof-recent-gallery-btn"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View ${item.alt}`}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
            </button>
          ))}
        </div>
      </section>

      {/* Section 8: Modern Marble Fountains */}
      <section className="hof-split-section sec-modern">
        <div className="hof-split-card bg-gradient-soft">
          <div className="hof-split-inner">
            <div className="hof-split-text-col">
              <img
                src="/uploads/2026/02/site-logo.png"
                alt="The House of Fountains"
                className="hof-split-logo"
                width={226}
              />
              <h2 className="hof-split-heading">Modern Marble Fountains</h2>
              <p className="hof-split-body">
                Discover sleek, modern garden fountain designs at The House of
                Fountains. The non-traditional cuts of these water features make
                them instant statement pieces, and their expert hand-carved
                craftsmanship ensures these pieces will turn heads for a lifetime.
              </p>
              <Link to="/fountains" className="hof-pill-btn">
                Browse Now
              </Link>
            </div>
            <div className="hof-split-media-col">
              <img
                src="/uploads/2026/02/aa1.png"
                alt="Modern Marble Fountains"
                className="hof-split-image"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: From The Blog */}
      <section className="hof-blog-section">
        <div className="hof-blog-inner">
          <h2 className="hof-blog-title">From The Blog</h2>
          <p className="hof-blog-subtitle">
            Get expert advice on selecting, designing, owning, and caring for fine
            Marble and Bronze products.
          </p>

          <div className="hof-blog-grid">
            {BLOG_POSTS.map((post) => (
              <article key={post.id} className="hof-blog-card">
                <img
                  src={post.image}
                  alt={post.title}
                  className="hof-blog-card-img"
                  loading="lazy"
                />
                <div className="hof-blog-overlay-meta">
                  <div className="hof-blog-badges">
                    <span className="hof-blog-badge">{post.date}</span>
                    <span className="hof-blog-badge">{post.author}</span>
                  </div>
                  <h3 className="hof-blog-card-title">{post.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10: Luxury French Marble Fireplace Surrounds */}
      <section className="hof-split-section sec-fireplace">
        <div className="hof-split-card bg-warm-alt">
          <div className="hof-split-inner">
            <div className="hof-split-media-col align-start">
              <img
                src="/uploads/2026/02/bb11.png"
                alt="Luxury French Marble Fireplace Surrounds"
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
                Luxury French Marble Fireplace Surrounds
              </h2>
              <p className="hof-split-body">
                Explore our curated collection of fine French-style marble
                fireplace mantels &amp; surrounds from European quarried marble.
                Bespoke mantels available.
              </p>
              <Link to="/architectural" className="hof-pill-btn">
                Browse Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: Google Reviews Carousel */}
      <section className="hof-reviews-section">
        <div className="hof-reviews-header">
          <span className="hof-reviews-badge">Google Review</span>
          <h2 className="hof-reviews-heading">
            What Are People Saying About The House Of Fountains
          </h2>
        </div>

        <div className="hof-reviews-carousel-wrap">
          <button
            type="button"
            className="hof-carousel-arrow hof-carousel-prev"
            aria-label="Previous review"
            onClick={prevReview}
          >
            <ChevronLeftIcon size={15} />
          </button>

          <div className="hof-carousel-viewport">
            <div
              className="hof-carousel-track"
              style={{
                gridAutoColumns: `calc((100% - ${(reviewVisible - 1) * 25}px) / ${reviewVisible})`,
                gap: '25px',
                transform: `translateX(calc(-${clampedReviewSlide} * ((100% + 25px) / ${reviewVisible})))`,
              }}
            >
              {GOOGLE_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className={`hof-review-card ${review.variant}`}
                >
                  <div className="hof-review-top">
                    <img
                      src="/uploads/2026/02/google.png"
                      alt="Google"
                      className="hof-review-google-icon"
                    />
                    <div className="hof-review-top-meta">
                      <p className="hof-review-label">Google Review</p>
                      <img
                        src="/uploads/2026/02/star.png"
                        alt="5 out of 5 stars"
                        className="hof-review-stars"
                      />
                    </div>
                  </div>

                  <p className="hof-review-body">{review.text}</p>

                  <div className="hof-review-author">
                    <img
                      src="/uploads/2026/02/testi-icon.png"
                      alt=""
                      aria-hidden="true"
                      className="hof-review-avatar"
                    />
                    <div>
                      <p className="hof-review-author-name">{review.author}</p>
                      <p className="hof-review-author-date">{review.date}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="hof-carousel-arrow hof-carousel-next"
            aria-label="Next review"
            onClick={nextReview}
          >
            <ChevronRightIcon size={15} />
          </button>
        </div>
      </section>

      {/* Section 12: FAQ Accordion (Answer Engine & Google Rich Snippet Ready) */}
      <FaqSection items={HOME_FAQS} />

      <ImageLightbox
        items={RECENT_PROJECTS_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
};
