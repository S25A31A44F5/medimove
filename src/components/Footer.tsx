import type { ScreenId } from '../types/medimove';

interface FooterProps {
  onNavigate: (screen: ScreenId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong style={{ color: 'var(--navy-900)' }}>
            MediMove — Student IDP Prototype
          </strong>
          <p style={{ marginTop: '0.2rem' }}>
            Educational UI prototype only. No real dispatch, SMS, or emergency
            service connections. All locations, hospitals, and ETAs are sample
            data.
          </p>
        </div>
        <div className="footer-links" aria-label="Footer navigation">
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => onNavigate('hospitals')}
          >
            Sample Hospitals
          </button>
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => onNavigate('first-aid')}
          >
            First Aid Info
          </button>
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => onNavigate('admin')}
          >
            Admin Demo
          </button>
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => onNavigate('about')}
          >
            About Prototype
          </button>
        </div>
      </div>
    </footer>
  );
}
