import React, { useEffect, useState } from 'react';

interface GeoGuardProps {
  children: React.ReactNode;
}

export const GeoGuard: React.FC<GeoGuardProps> = ({ children }) => {
  const [blocked, setBlocked] = useState(false);
  const [message, setMessage] = useState(
    'We are sorry, but this website is currently unavailable in your region.',
  );

  useEffect(() => {
    let active = true;
    fetch('/api/geo-status', {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    })
      .then(async (res) => {
        const data = await res.json().catch(() => null);
        if (!active) return;
        if (res.status === 403 || data?.blocked === true) {
          setBlocked(true);
          if (data?.message) setMessage(data.message);
        }
      })
      .catch(() => {
        // Fail open on network/dev startup hiccups; server still enforces 403 on all API calls
      });

    return () => {
      active = false;
    };
  }, []);

  if (blocked) {
    return (
      <main className="hof-geo-blocked">
        <div className="hof-geo-blocked-card">
          <span className="hof-geo-blocked-badge">Access Restricted</span>
          <h1>The House of Fountains</h1>
          <p>{message}</p>
        </div>
      </main>
    );
  }

  return <>{children}</>;
};
