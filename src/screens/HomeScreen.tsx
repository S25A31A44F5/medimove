import {
  AlertTriangle,
  Ambulance,
  ArrowRight,
  Building2,
  HeartPulse,
  Info,
  MapPin,
  Navigation,
  ShieldCheck,
} from 'lucide-react';
import { MediMoveLogo } from '../components/MediMoveLogo';
import { RequestStatusBadge } from '../components/StatusBadge';
import type { DemoRequest, ScreenId } from '../types/medimove';

interface HomeScreenProps {
  onNavigate: (screen: ScreenId) => void;
  activeRequest: DemoRequest | null;
}

export function HomeScreen({ onNavigate, activeRequest }: HomeScreenProps) {
  return (
    <div style={{ display: 'grid', gap: '1.75rem' }}>
      <section className="hero-card" aria-labelledby="home-hero-heading">
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
            }}
          >
            <MediMoveLogo size={44} />
            <span className="badge badge-teal">Smart Ambulance Prototype</span>
          </div>

          <h1 id="home-hero-heading" className="hero-title">
            MediMove
            <span className="hero-tagline">Help is closer.</span>
          </h1>

          <p className="hero-description">
            An interactive student IDP prototype demonstrating how a calm,
            accessible workflow lets people request ambulance assistance, share
            location details, and follow demo response milestones.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => onNavigate('request')}
            >
              <Ambulance size={22} aria-hidden="true" />
              Request an Ambulance
              <ArrowRight size={19} aria-hidden="true" />
            </button>

            {activeRequest && (
              <button
                type="button"
                className="btn btn-outline btn-lg"
                onClick={() => onNavigate('tracking')}
              >
                <Navigation size={19} aria-hidden="true" />
                Track Demo Request
              </button>
            )}
          </div>
        </div>

        <aside
          className="hero-visual-panel"
          aria-label="Prototype overview and demo status"
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
            }}
          >
            <strong style={{ fontSize: '1rem' }}>
              How This Demo Works
            </strong>
            <span className="badge badge-neutral">Sample Flow</span>
          </div>

          <div style={{ display: 'grid', gap: '0.75rem', fontSize: '0.93rem' }}>
            <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
              <span className="badge badge-teal">1</span>
              <span>
                Submit a sample ambulance request with emergency type and demo
                location.
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
              <span className="badge badge-teal">2</span>
              <span>
                View the confirmation ID, progress timeline, and simulated
                schematic map.
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
              <span className="badge badge-teal">3</span>
              <span>
                Open Admin Demo to update request statuses and sample fleet
                availability.
              </span>
            </div>
          </div>

          {activeRequest && (
            <div
              style={{
                borderTop: '1px solid var(--border-light)',
                paddingTop: '0.85rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.45rem',
              }}
            >
              <span
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                }}
              >
                Current Saved Demo Request
              </span>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  flexWrap: 'wrap',
                }}
              >
                <strong>{activeRequest.id}</strong>
                <RequestStatusBadge status={activeRequest.status} />
              </div>
              <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                {activeRequest.demoEtaLabel}
              </span>
            </div>
          )}
        </aside>
      </section>

      <div className="alert alert-warning" role="note">
        <AlertTriangle size={20} className="alert-icon" aria-hidden="true" />
        <div>
          <strong>Demo Prototype Notice:</strong> MediMove is a student design
          and engineering prototype, <strong>not</strong> a real emergency
          service. Submitting a form does not contact real dispatchers, send
          SMS messages, or dispatch an ambulance. In an actual emergency, dial
          your local emergency number immediately.
        </div>
      </div>

      <section aria-labelledby="quick-links-heading">
        <h2
          id="quick-links-heading"
          style={{ fontSize: '1.35rem', marginBottom: '0.25rem' }}
        >
          Explore MediMove Screens
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Quickly jump to sample hospital listings, general first-aid guidance,
          or project information.
        </p>

        <div className="quick-grid">
          <button
            type="button"
            className="quick-card"
            onClick={() => onNavigate('hospitals')}
          >
            <span className="icon-box">
              <Building2 size={24} aria-hidden="true" />
            </span>
            <div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.3rem' }}>
                Hospitals
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                Browse sample hospitals, search locations, and filter by trauma,
                emergency, or children’s care.
              </p>
            </div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: 'var(--teal-800)',
                fontWeight: 700,
                fontSize: '0.92rem',
              }}
            >
              View sample directory <ArrowRight size={16} aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            className="quick-card"
            onClick={() => onNavigate('first-aid')}
          >
            <span className="icon-box">
              <HeartPulse size={24} aria-hidden="true" />
            </span>
            <div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.3rem' }}>
                First Aid
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                Read short, general first-aid guidance cards for common
                situations while waiting for help.
              </p>
            </div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: 'var(--teal-800)',
                fontWeight: 700,
                fontSize: '0.92rem',
              }}
            >
              Read guidance cards <ArrowRight size={16} aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            className="quick-card"
            onClick={() => onNavigate('about')}
          >
            <span className="icon-box">
              <Info size={24} aria-hidden="true" />
            </span>
            <div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.3rem' }}>
                About
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                Learn about the MediMove student IDP goals, prototype
                boundaries, and how to test the admin workflow.
              </p>
            </div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: 'var(--teal-800)',
                fontWeight: 700,
                fontSize: '0.92rem',
              }}
            >
              About this project <ArrowRight size={16} aria-hidden="true" />
            </span>
          </button>
        </div>

        <div
          className="card"
          style={{
            marginTop: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <span className="icon-box">
              <MapPin size={22} aria-hidden="true" />
            </span>
            <div>
              <strong style={{ display: 'block' }}>
                Testing the dispatcher side?
              </strong>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Open the Admin Demo dashboard to change request statuses and
                toggle sample ambulance availability.
              </span>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => onNavigate('admin')}
          >
            <ShieldCheck size={18} aria-hidden="true" />
            Open Admin Demo
          </button>
        </div>
      </section>
    </div>
  );
}
