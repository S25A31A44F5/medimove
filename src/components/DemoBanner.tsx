import { FlaskConical } from 'lucide-react';

export function DemoBanner() {
  return (
    <div className="demo-banner" role="region" aria-label="Prototype notice">
      <div className="container demo-banner-inner">
        <span className="demo-pill">
          <FlaskConical size={13} aria-hidden="true" />
          Student IDP Demo
        </span>
        <span>
          Prototype simulation only — not connected to real emergency services
          or live ambulance dispatch. In a real emergency, call your local
          emergency number immediately.
        </span>
      </div>
    </div>
  );
}
