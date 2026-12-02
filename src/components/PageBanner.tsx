import React from 'react';
import { Link } from 'react-router-dom';

interface PageBannerProps {
  pageTitle: string;
  subtitle?: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({ pageTitle, subtitle }) => {
  return (
    <section className="hof-page-banner">
      <div className="hof-page-banner-inner">
        <nav className="hof-page-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>{pageTitle}</span>
        </nav>
        <p className="hof-page-banner-site-title">The House of Fountains</p>
        <span className="hof-page-banner-rule" aria-hidden="true" />
        <h1 className="hof-page-banner-page-title">{pageTitle}</h1>
        {subtitle && <p className="hof-page-banner-subtitle">{subtitle}</p>}
      </div>
    </section>
  );
};
