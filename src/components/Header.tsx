import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MenuIcon, PhoneIcon } from './Icons';

const HEADER_NAV_ITEMS = [
  { label: 'About Us', to: '/about-us' },
  { label: 'Fountains', to: '/fountains' },
  { label: 'Architectural', to: '/architectural' },
  { label: 'Statuary', to: '/statuary' },
  { label: 'Planters', to: '/planters' },
  { label: 'Contact Us', to: '/contact-us' },
];

const MOBILE_NAV_ITEMS = [
  ...HEADER_NAV_ITEMS,
  { label: 'Get Price', to: '/get-price' },
];

export const Header: React.FC = () => {
  const drawerRef = useRef<HTMLDialogElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  const openDrawer = () => {
    const dialog = drawerRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      setDrawerOpen(true);
    }
  };

  const closeDrawer = () => {
    const dialog = drawerRef.current;
    if (dialog && dialog.open) {
      dialog.close();
      setDrawerOpen(false);
    }
  };

  useEffect(() => {
    closeDrawer();
  }, [location.pathname]);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    const handleClose = () => setDrawerOpen(false);
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, []);

  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
      closeDrawer();
    }
  };

  return (
    <header className="hof-header-wrap">
      <div className="hof-header-bar">
        <div className="hof-header-logo-col">
          <Link to="/" className="hof-header-logo-link" aria-label="The House of Fountains Home">
            <img
              src="/uploads/2026/02/cropped-logo.png"
              alt="The House of Fountains"
              className="hof-header-logo-img"
              width={317}
              height={115}
            />
          </Link>
        </div>

        <nav className="hof-header-nav-col" aria-label="Main Menu">
          <ul className="hof-nav-list">
            {HEADER_NAV_ITEMS.map((item) => (
              <li key={item.to} className="hof-nav-item">
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `hof-nav-link${isActive ? ' active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hof-header-cta-col">
          <a href="tel:(615) 568-3154" className="hof-btn hof-btn-phone">
            <PhoneIcon size={14} />
            <span>(615) 568-3154</span>
          </a>
          <Link to="/get-price" className="hof-btn hof-btn-bronze">
            Get a Price
          </Link>
        </div>

        <button
          type="button"
          className="hof-mobile-toggle"
          aria-label="Open menu"
          aria-expanded={drawerOpen}
          aria-controls="hof-mobile-drawer"
          onClick={openDrawer}
        >
          <MenuIcon size={22} />
        </button>
      </div>

      <dialog
        ref={drawerRef}
        id="hof-mobile-drawer"
        className="hof-drawer"
        aria-label="Mobile Navigation"
        onClick={handleDialogClick}
      >
        <nav ref={sheetRef} className="hof-drawer-sheet" aria-label="Mobile Menu">
          <div className="hof-drawer-header">
            <Link to="/" onClick={closeDrawer} aria-label="The House of Fountains Home">
              <img
                src="/uploads/2026/02/logo.png"
                alt="The House of Fountains"
                className="hof-drawer-logo"
              />
            </Link>
            <button
              type="button"
              className="hof-drawer-close"
              aria-label="Close menu"
              onClick={closeDrawer}
              autoFocus
            >
              &times;
            </button>
          </div>

          <ul className="hof-drawer-nav">
            {MOBILE_NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={closeDrawer}
                  className={({ isActive }) =>
                    `hof-drawer-link${isActive ? ' active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <a href="tel:(615) 568-3154" className="hof-btn hof-btn-phone hof-drawer-phone">
            <PhoneIcon size={14} />
            <span>(615) 568-3154</span>
          </a>
        </nav>
      </dialog>
    </header>
  );
};
