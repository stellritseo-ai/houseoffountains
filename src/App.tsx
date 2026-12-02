import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { GeoGuard } from './components/GeoGuard';
import { HomePage } from './pages/HomePage';
import { CategoryGalleryPage } from './pages/CategoryGalleryPage';
import { ContactPage } from './pages/ContactPage';
import { GetPricePage } from './pages/GetPricePage';
import { AboutPage } from './pages/AboutPage';
import { LocalServicePage } from './pages/LocalServicePage';
import {
  ARCHITECTURAL_GALLERY,
  FOUNTAINS_GALLERY,
  PLANTERS_GALLERY,
  STATUARY_GALLERY,
} from './data/siteData';
import { LOCAL_SEO_PAGES } from './data/seoData';

export const App: React.FC = () => {
  return (
    <GeoGuard>
      <BrowserRouter>
        <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route
            path="/fountains"
            element={
              <CategoryGalleryPage
                pageTitle="Fountains"
                sectionHeading="Fountains In Our Store"
                subtitle="Hand-carved marble, Cantera stone, and tiered garden water features sculpted to anchor private estates and courtyards."
                path="/fountains"
                seoTitle="Luxury Outdoor Marble Fountains in Nashville, TN | The House of Fountains"
                seoDescription="Shop 24+ hand-carved marble fountains, Cantera stone water features, tiered estate fountains, and modern rolling ball fountains at our Nashville, TN showroom."
                seoKeywords="outdoor marble fountains Nashville TN, tiered stone fountains Tennessee, Cantera stone fountains, modern garden fountains Nashville"
                items={FOUNTAINS_GALLERY}
              />
            }
          />
          <Route
            path="/architectural"
            element={
              <CategoryGalleryPage
                pageTitle="Architectural"
                sectionHeading="Architectural In Our Store"
                subtitle="European marble fireplace mantels, carved stone gazebos, columns, and custom architectural surrounds."
                path="/architectural"
                seoTitle="Architectural Stonework, Marble Gazebos & Fireplace Mantels Nashville, TN"
                seoDescription="Explore European French marble fireplace mantels, outdoor marble gazebos, stone benches, and custom architectural stonework at 412 Ezell Pike, Nashville, TN."
                seoKeywords="architectural stonework Nashville TN, marble gazebos Nashville, French marble fireplace mantels Tennessee, carved stone benches Nashville"
                items={ARCHITECTURAL_GALLERY}
              />
            }
          />
          <Route
            path="/statuary"
            element={
              <CategoryGalleryPage
                pageTitle="Statuary"
                sectionHeading="Statuary In Our Store"
                subtitle="Classical marble figures, regal lion guardians, and bronze sculptures crafted for enduring outdoor elegance."
                path="/statuary"
                seoTitle="Marble Statuary, Lion Statues & Bronze Sculptures in Nashville, TN"
                seoDescription="Browse 16+ hand-carved marble statues, regal entrance lion pairs, bronze sculptures, and custom marble pedestals at The House of Fountains in Nashville, TN."
                seoKeywords="marble statuary Nashville TN, lion statues Nashville, bronze sculptures Tennessee, custom marble pedestals Nashville"
                items={STATUARY_GALLERY}
              />
            }
          />
          <Route
            path="/planters"
            element={
              <CategoryGalleryPage
                pageTitle="Planters"
                sectionHeading="Planters In Our Store"
                subtitle="Hand-carved stone urns, classical garden planters, and estate vessels available at our Nashville showroom."
                path="/planters"
                seoTitle="Luxury Outdoor Stone Planters & Marble Garden Urns in Nashville, TN"
                seoDescription="Shop 29+ luxury outdoor stone planters, carved marble Medici urns, and estate garden vessels at our Nashville, TN showroom (412 Ezell Pike)."
                seoKeywords="outdoor stone planters Nashville TN, marble garden urns Tennessee, luxury estate pots Nashville, carved stone urns"
                items={PLANTERS_GALLERY}
              />
            }
          />
          <Route path="/about-us" element={<AboutPage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="/get-price" element={<GetPricePage />} />
          {LOCAL_SEO_PAGES.map((cfg) => (
            <Route
              key={cfg.slug}
              path={`/${cfg.slug}`}
              element={<LocalServicePage config={cfg} />}
            />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
        </Routes>
      </BrowserRouter>
    </GeoGuard>
  );
};

export default App;
