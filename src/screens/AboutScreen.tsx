import {
  CheckCircle2,
  FlaskConical,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import type { ScreenId } from '../types/medimove';

interface AboutScreenProps {
  onNavigate: (screen: ScreenId) => void;
}

export function AboutScreen({ onNavigate }: AboutScreenProps) {
  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', display: 'grid', gap: '1.35rem' }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <span className="section-eyebrow">Student IDP Project</span>
        <h1 className="section-title">About MediMove</h1>
        <p className="section-subtitle">
          MediMove (“Help is closer.”) is an academic Interdisciplinary Project
          (IDP) front-end prototype exploring accessible, calming UI design for
          emergency ambulance requests and transparent status tracking.
        </p>
      </div>

      <div className="cards-grid-2">
        <article className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
            <span className="icon-box">
              <FlaskConical size={20} aria-hidden="true" />
            </span>
            <h2 style={{ fontSize: '1.2rem' }}>What This Prototype Demonstrates</h2>
          </div>
          <ul
            style={{
              margin: 0,
              paddingLeft: '1.2rem',
              display: 'grid',
              gap: '0.5rem',
              color: 'var(--text-secondary)',
              fontSize: '0.95rem',
            }}
          >
            <li>
              High-contrast, low-stress ambulance request form with clear inline
              validation.
            </li>
            <li>
              Simulated location sharing via a sample “Use my location (Demo)”
              button.
            </li>
            <li>
              Four-stage progress timeline, demo ETA label, and schematic map
              illustration.
            </li>
            <li>
              Searchable sample hospital directory and non-diagnostic first-aid
              cards.
            </li>
            <li>
              Local browser-persisted Admin Demo dashboard synchronized with the
              user tracking screen.
            </li>
          </ul>
        </article>

        <article className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
            <span className="icon-box">
              <ShieldAlert size={20} aria-hidden="true" />
            </span>
            <h2 style={{ fontSize: '1.2rem' }}>Intentional Scope & Boundaries</h2>
          </div>
          <ul
            style={{
              margin: 0,
              paddingLeft: '1.2rem',
              display: 'grid',
              gap: '0.5rem',
              color: 'var(--text-secondary)',
              fontSize: '0.95rem',
            }}
          >
            <li>No real 911 / 112 / 108 or emergency-service API connections.</li>
            <li>No real SMS, voice calls, payments, or user authentication.</li>
            <li>
              No live GPS tracking—map visuals use clearly marked sample hubs
              and schematic coordinates.
            </li>
            <li>
              All hospital listings, ambulance units, and arrival times are
              sample student-demo records.
            </li>
          </ul>
        </article>
      </div>

      <section className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.65rem' }}>
          <Layers size={20} color="#0F766E" aria-hidden="true" />
          <h2 style={{ fontSize: '1.18rem' }}>How to Walk Through the Demo</h2>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          1. Open <strong>Request</strong> and click{' '}
          <strong>Use my location (Demo)</strong> or type a sample address.
          <br />
          2. Submit the form to receive a demo request ID and view the
          confirmation timeline.
          <br />
          3. Open <strong>Admin Demo</strong>, update that request’s status from{' '}
          <em>Request received</em> to <em>On the way</em> or <em>Arrived</em>,
          and return to <strong>Tracking</strong> to see the updated timeline
          and schematic map.
        </p>

        <div
          style={{
            marginTop: '1.15rem',
            display: 'flex',
            gap: '0.75rem',
            flexWrap: 'wrap',
          }}
        >
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate('request')}
          >
            <CheckCircle2 size={18} aria-hidden="true" />
            Try Demo Request Form
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => onNavigate('admin')}
          >
            Open Admin Demo
          </button>
        </div>
      </section>
    </div>
  );
}
