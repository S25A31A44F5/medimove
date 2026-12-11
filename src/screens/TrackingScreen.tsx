import { useState } from 'react';
import {
  AlertTriangle,
  Ambulance,
  CheckCircle2,
  Clock,
  FilePlus2,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { MockMap } from '../components/MockMap';
import { RequestStatusBadge } from '../components/StatusBadge';
import { REQUEST_STATUS_STEPS } from '../data/sampleData';
import type { DemoRequest, ScreenId } from '../types/medimove';

interface TrackingScreenProps {
  requests: DemoRequest[];
  activeRequest: DemoRequest | null;
  onSelectRequest: (id: string) => void;
  onCancelRequest: (id: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

export function TrackingScreen({
  requests,
  activeRequest,
  onSelectRequest,
  onCancelRequest,
  onNavigate,
}: TrackingScreenProps) {
  const [confirmingCancel, setConfirmingCancel] = useState(false);

  if (!activeRequest) {
    return (
      <div className="empty-state">
        <span className="icon-box">
          <Ambulance size={24} aria-hidden="true" />
        </span>
        <h1 style={{ fontSize: '1.5rem' }}>No Active Demo Request Selected</h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '48ch' }}>
          Submit a new sample ambulance request to view a confirmation ID,
          progress timeline, and simulated schematic route map.
        </p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onNavigate('request')}
        >
          <FilePlus2 size={18} aria-hidden="true" />
          Request an Ambulance (Demo)
        </button>
      </div>
    );
  }

  const isCancelled = activeRequest.status === 'Cancelled';
  const currentStepIndex = REQUEST_STATUS_STEPS.indexOf(
    activeRequest.status as (typeof REQUEST_STATUS_STEPS)[number],
  );

  const handleConfirmCancel = () => {
    onCancelRequest(activeRequest.id);
    setConfirmingCancel(false);
  };

  return (
    <div style={{ display: 'grid', gap: '1.35rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div className="section-header" style={{ marginBottom: 0 }}>
          <span className="section-eyebrow">
            Step 2 · Confirmation & Demo Tracking
          </span>
          <h1 className="section-title">Request Confirmation & Progress</h1>
          <p className="section-subtitle">
            Simulated progress view for your student demo request. Updates made
            in Admin Demo appear here immediately.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          {requests.length > 1 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <label
                htmlFor="demo-request-switcher"
                style={{ fontSize: '0.88rem', fontWeight: 700 }}
              >
                Switch demo ID:
              </label>
              <select
                id="demo-request-switcher"
                className="select"
                style={{ width: 'auto', minHeight: '40px', padding: '0.35rem 0.75rem' }}
                value={activeRequest.id}
                onChange={(e) => {
                  setConfirmingCancel(false);
                  onSelectRequest(e.target.value);
                }}
              >
                {requests.map((req) => (
                  <option key={req.id} value={req.id}>
                    {req.id} ({req.status})
                  </option>
                ))}
              </select>
            </div>
          )}

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => onNavigate('admin')}
          >
            <ShieldCheck size={16} aria-hidden="true" />
            Update in Admin Demo
          </button>
        </div>
      </div>

      {/* Confirmation summary card */}
      <section className="card card-elevated" aria-label="Demo request summary">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            paddingBottom: '1.1rem',
            borderBottom: '1px solid var(--border-light)',
          }}
        >
          <div>
            <span
              style={{
                fontSize: '0.82rem',
                fontWeight: 700,
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
              }}
            >
              Demo Request ID
            </span>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                flexWrap: 'wrap',
                marginTop: '0.2rem',
              }}
            >
              <h2 style={{ fontSize: '1.55rem' }}>{activeRequest.id}</h2>
              <RequestStatusBadge status={activeRequest.status} />
            </div>
          </div>

          <div
            style={{
              background: isCancelled
                ? 'var(--bg-red-soft)'
                : 'var(--bg-teal-soft)',
              padding: '0.75rem 1.15rem',
              borderRadius: 'var(--radius-md)',
              textAlign: 'left',
            }}
          >
            <span
              style={{
                display: 'block',
                fontSize: '0.76rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: isCancelled ? 'var(--danger-800)' : 'var(--teal-800)',
              }}
            >
              Sample Estimated Arrival (Demo estimate)
            </span>
            <strong
              style={{
                fontSize: '1.18rem',
                color: isCancelled ? 'var(--danger-800)' : 'var(--navy-900)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              <Clock size={18} aria-hidden="true" />
              {activeRequest.demoEtaLabel}
            </strong>
          </div>
        </div>

        {/* Progress Timeline */}
        {isCancelled ? (
          <div
            className="alert alert-danger"
            role="status"
            style={{ marginTop: '1.15rem' }}
          >
            <XCircle size={20} className="alert-icon" aria-hidden="true" />
            <div>
              <strong>Demo Request Cancelled:</strong> This simulated request
              has been cancelled. You can submit a new demo request anytime.
            </div>
          </div>
        ) : (
          <div
            className="timeline"
            role="list"
            aria-label="Demo request progress timeline"
          >
            {REQUEST_STATUS_STEPS.map((step, index) => {
              const isCompleted = currentStepIndex > index;
              const isCurrent = currentStepIndex === index;
              return (
                <div
                  key={step}
                  role="listitem"
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`timeline-step${
                    isCurrent ? ' current' : isCompleted ? ' completed' : ''
                  }`}
                >
                  <div className="timeline-step-head">
                    {isCompleted || (isCurrent && step === 'Arrived') ? (
                      <CheckCircle2
                        size={18}
                        color="#0F766E"
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.78rem',
                          fontWeight: 800,
                          background: isCurrent ? '#0F766E' : '#CBD5E1',
                          color: isCurrent ? '#FFFFFF' : '#0F294A',
                        }}
                      >
                        {index + 1}
                      </span>
                    )}
                    <span>{step}</span>
                  </div>
                  <span
                    style={{
                      fontSize: '0.84rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {isCurrent
                      ? 'Current demo stage'
                      : isCompleted
                        ? 'Completed (Demo)'
                        : 'Pending'}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Request details */}
        <div
          style={{
            display: 'grid',
            gap: '0.85rem',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            marginTop: '1rem',
            paddingTop: '1rem',
            borderTop: '1px solid var(--border-light)',
            fontSize: '0.94rem',
          }}
        >
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
            <UserCheck size={18} color="#0F766E" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong style={{ display: 'block' }}>Patient & Emergency</strong>
              <span>
                {activeRequest.patientName} · {activeRequest.emergencyType}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
            <MapPin size={18} color="#0F766E" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong style={{ display: 'block' }}>Location Provided</strong>
              <span>{activeRequest.location}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
            <Phone size={18} color="#0F766E" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong style={{ display: 'block' }}>Phone & Emergency Contact</strong>
              <span>
                {activeRequest.phone} · Contact: {activeRequest.emergencyContact}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
            <Ambulance size={18} color="#0F766E" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong style={{ display: 'block' }}>Sample Unit & Note</strong>
              <span>
                {activeRequest.assignedUnit}
                {activeRequest.medicalNote
                  ? ` — ${activeRequest.medicalNote}`
                  : ' — No medical note'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mock Map */}
      <MockMap
        status={activeRequest.status}
        locationLabel={activeRequest.location}
        assignedUnit={activeRequest.assignedUnit}
      />

      {/* Cancel / New Request Controls */}
      <div
        className="card"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        {!isCancelled && activeRequest.status !== 'Arrived' ? (
          confirmingCancel ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.75rem',
                width: '100%',
                justifyContent: 'space-between',
              }}
              role="alert"
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontWeight: 700,
                  color: 'var(--danger-800)',
                }}
              >
                <AlertTriangle size={18} aria-hidden="true" />
                Cancel demo request {activeRequest.id}?
              </span>
              <div style={{ display: 'flex', gap: '0.65rem' }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setConfirmingCancel(false)}
                >
                  Keep Demo Request
                </button>
                <button
                  type="button"
                  className="btn btn-danger-outline btn-sm"
                  onClick={handleConfirmCancel}
                >
                  Yes, Cancel Demo Request
                </button>
              </div>
            </div>
          ) : (
            <>
              <div>
                <strong style={{ display: 'block' }}>
                  Need to stop this simulation?
                </strong>
                <span
                  style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}
                >
                  You can cancel this demo request or start a fresh request.
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-danger-outline"
                  onClick={() => setConfirmingCancel(true)}
                >
                  <XCircle size={18} aria-hidden="true" />
                  Cancel Demo Request
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onNavigate('request')}
                >
                  <FilePlus2 size={18} aria-hidden="true" />
                  New Demo Request
                </button>
              </div>
            </>
          )
        ) : (
          <>
            <div>
              <strong style={{ display: 'block' }}>
                Ready to run another scenario?
              </strong>
              <span
                style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}
              >
                Submit a new sample request to test another emergency type or
                location.
              </span>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate('request')}
            >
              <FilePlus2 size={18} aria-hidden="true" />
              Submit Another Demo Request
            </button>
          </>
        )}
      </div>
    </div>
  );
}
