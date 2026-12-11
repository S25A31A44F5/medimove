import {
  AlertCircle,
  HeartPulse,
  PhoneCall,
  ShieldAlert,
} from 'lucide-react';
import { FIRST_AID_GUIDES } from '../data/sampleData';

export function FirstAidScreen() {
  return (
    <div style={{ display: 'grid', gap: '1.35rem' }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <span className="section-eyebrow">General Guidance</span>
        <h1 className="section-title">First-Aid Information</h1>
        <p className="section-subtitle">
          Short, general awareness cards for common situations while waiting for
          qualified emergency assistance.
        </p>
      </div>

      <div className="alert alert-danger" role="alert">
        <PhoneCall size={22} className="alert-icon" aria-hidden="true" />
        <div>
          <strong style={{ display: 'block', fontSize: '1.02rem' }}>
            In a real emergency, contact local emergency services immediately
          </strong>
          <span>
            Call your local emergency number (such as 112, 911, or 108 depending
            on your region) right away. These cards are general educational
            summaries for a student prototype—they do not replace professional
            medical training, diagnosis, or personalized medical advice.
          </span>
        </div>
      </div>

      <div className="cards-grid-2">
        {FIRST_AID_GUIDES.map((guide) => (
          <article key={guide.id} className="card">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                marginBottom: '0.75rem',
              }}
            >
              <span className="badge badge-teal">{guide.category}</span>
              <HeartPulse size={20} color="#0F766E" aria-hidden="true" />
            </div>

            <h2 style={{ fontSize: '1.22rem', marginBottom: '0.4rem' }}>
              {guide.title}
            </h2>
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.94rem',
                marginBottom: '0.9rem',
              }}
            >
              {guide.summary}
            </p>

            <ol
              style={{
                margin: 0,
                paddingLeft: '1.2rem',
                display: 'grid',
                gap: '0.45rem',
                fontSize: '0.94rem',
                color: 'var(--text-primary)',
              }}
            >
              {guide.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <div
              style={{
                marginTop: '1rem',
                padding: '0.75rem 0.9rem',
                borderRadius: 'var(--radius-sm)',
                background: '#fffbeb',
                border: '1px solid #fde68a',
                display: 'flex',
                gap: '0.55rem',
                alignItems: 'flex-start',
                fontSize: '0.88rem',
                color: '#78350f',
              }}
            >
              <ShieldAlert
                size={17}
                aria-hidden="true"
                style={{ flexShrink: 0, marginTop: '2px' }}
              />
              <span>
                <strong>When to seek urgent help:</strong>{' '}
                {guide.whenToSeekImmediateHelp}
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="alert alert-info" role="note">
        <AlertCircle size={20} className="alert-icon" aria-hidden="true" />
        <div>
          <strong>Educational Disclaimer:</strong> Content shown here is
          general public-safety information only and is not medical diagnosis or
          individual treatment advice.
        </div>
      </div>
    </div>
  );
}
