import React from 'react';
import { Link } from 'react-router-dom';
import { LOCAL_SEO_PAGES } from '../data/seoData';
import {
  EmailIcon,
  FacebookIcon,
  InstagramIcon,
  LocationArrowIcon,
  PhoneIcon,
  XTwitterIcon,
  YouTubeIcon,
} from './Icons';

const MARQUEE_TEXT =
  'Buy Residential Pool Supplies Now Click Here | Powered By Pools by Elio';

export const Footer: React.FC = () => {
  return (
    <footer className="hof-footer-root">
      <div className="hof-marquee-section">
        <a
          href="https://poolsbyelio.net/"
          target="_blank"
          rel="noopener noreferrer"
          className="hof-marquee-bar"
          aria-label={MARQUEE_TEXT}
        >
          <div className="hof-marquee-track">
            <span className="hof-marquee-item">{MARQUEE_TEXT}</span>
            <span className="hof-marquee-item" aria-hidden="true">
              {MARQUEE_TEXT}
            </span>
            <span className="hof-marquee-item" aria-hidden="true">
              {MARQUEE_TEXT}
            </span>
            <span className="hof-marquee-item" aria-hidden="true">
              {MARQUEE_TEXT}
            </span>
          </div>
        </a>
      </div>

      <div className="hof-footer-main-wrap">
        <div className="hof-footer-card">
          <div className="hof-footer-brand">
            <img
              src="/uploads/2026/02/Footer-Logo.png"
              alt="The House of Fountains — Luxury Marble Fountains & Stone Sculptures Nashville TN"
              className="hof-footer-logo"
              width={628}
              height={228}
            />
            <h2 className="hof-footer-tagline">
              Let&rsquo;s Build Something Beautiful Together
            </h2>
          </div>

          <div className="hof-footer-divider">
            <img
              src="/uploads/2026/02/Line-4-scaled.png"
              alt=""
              aria-hidden="true"
            />
          </div>

          <div className="hof-footer-columns">
            <div className="hof-footer-col">
              <h3 className="hof-footer-col-title">Contact Us</h3>
              <a href="tel:(615) 568-3154" className="hof-footer-contact-item">
                <span className="hof-footer-contact-icon">
                  <PhoneIcon size={18} />
                </span>
                <span>(615) 568-3154</span>
              </a>
              <a
                href="mailto:eliocustompools@live.com"
                className="hof-footer-contact-item"
              >
                <span className="hof-footer-contact-icon">
                  <EmailIcon size={18} />
                </span>
                <span>eliocustompools@live.com</span>
              </a>
              <a
                href="https://maps.app.goo.gl/5PduLmz4gdtXhiMf7"
                target="_blank"
                rel="noopener noreferrer"
                className="hof-footer-contact-item"
              >
                <span className="hof-footer-contact-icon">
                  <LocationArrowIcon size={18} />
                </span>
                <span>
                  412 Ezell Pike Nashville TN
                  <br />
                  37217 USA
                </span>
              </a>
            </div>

            <div className="hof-footer-col">
              <h3 className="hof-footer-col-title">Company</h3>
              <ul className="hof-footer-links">
                <li>
                  <Link to="/" className="hof-footer-link">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about-us" className="hof-footer-link">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/get-price" className="hof-footer-link">
                    Get a Price
                  </Link>
                </li>
                <li>
                  <Link to="/contact-us" className="hof-footer-link">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div className="hof-footer-col">
              <h3 className="hof-footer-col-title">Categories</h3>
              <ul className="hof-footer-links">
                <li>
                  <Link to="/fountains" className="hof-footer-link">
                    Fountains
                  </Link>
                </li>
                <li>
                  <Link to="/architectural" className="hof-footer-link">
                    Architectural
                  </Link>
                </li>
                <li>
                  <Link to="/statuary" className="hof-footer-link">
                    Statuary
                  </Link>
                </li>
                <li>
                  <Link to="/planters" className="hof-footer-link">
                    Planters
                  </Link>
                </li>
              </ul>
            </div>

            <div className="hof-footer-col">
              <h3 className="hof-footer-col-title">Follow Us</h3>
              <div className="hof-footer-socials">
                <a
                  href="#facebook"
                  aria-label="Facebook"
                  className="hof-social-circle"
                  onClick={(e) => e.preventDefault()}
                >
                  <FacebookIcon size={17} />
                </a>
                <a
                  href="#x-twitter"
                  aria-label="X Twitter"
                  className="hof-social-circle"
                  onClick={(e) => e.preventDefault()}
                >
                  <XTwitterIcon size={15} />
                </a>
                <a
                  href="#youtube"
                  aria-label="YouTube"
                  className="hof-social-circle"
                  onClick={(e) => e.preventDefault()}
                >
                  <YouTubeIcon size={17} />
                </a>
                <a
                  href="#instagram"
                  aria-label="Instagram"
                  className="hof-social-circle"
                  onClick={(e) => e.preventDefault()}
                >
                  <InstagramIcon size={17} />
                </a>
              </div>
            </div>
          </div>

          <nav aria-label="Nashville Local Services">
            <ul className="hof-footer-seo-links">
              {LOCAL_SEO_PAGES.map((page) => (
                <li key={page.slug}>
                  <Link to={`/${page.slug}`} className="hof-footer-seo-link">
                    {page.anchorLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hof-footer-copyright-pill">
            <a
              href="https://stellrit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hof-footer-copyright-link"
            >
              Copyright &copy; 2026 - The House Of Fountains. All Rights Reserved.
              Designed By: StellR IT LLC
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
