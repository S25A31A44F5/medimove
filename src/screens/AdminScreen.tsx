import { useState } from 'react';
import {
  Ambulance,
  ClipboardList,
  Info,
  Navigation,
  RotateCcw,
} from 'lucide-react';
import {
  AmbulanceStatusBadge,
  RequestStatusBadge,
} from '../components/StatusBadge';
import { ALL_REQUEST_STATUSES } from '../data/sampleData';
import type {
  AmbulanceStatus,
  DemoRequest,
  RequestStatus,
  SampleAmbulance,
  ScreenId,
} from '../types/medimove';

interface AdminScreenProps {
  requests: DemoRequest[];
  ambulances: SampleAmbulance[];
  onUpdateRequestStatus: (requestId: string, status: RequestStatus) => void;
  onUpdateAmbulanceStatus: (
    ambulanceId: string,
    status: AmbulanceStatus,
  ) => void;
  onInspectInTracking: (requestId: string) => void;
  onResetDemoData: () => void;
  onNavigate: (screen: ScreenId) => void;
}

const AMBULANCE_STATUSES: AmbulanceStatus[] = [
  'Available',
  'Busy',
  'Returning',
];

export function AdminScreen({
  requests,
  ambulances,
  onUpdateRequestStatus,
  onUpdateAmbulanceStatus,
  onInspectInTracking,
  onResetDemoData,
  onNavigate,
}: AdminScreenProps) {
  const [statusFilter, setStatusFilter] = useState<RequestStatus | 'All'>(
    'All',
  );
  const [announcement, setAnnouncement] = useState('');

  const filteredRequests =
    statusFilter === 'All'
      ? requests
      : requests.filter((req) => req.status === statusFilter);

  const availableUnitsCount = ambulances.filter(
    (unit) => unit.status === 'Available',
  ).length;
  const activeRequestsCount = requests.filter(
    (req) => req.status !== 'Arrived' && req.status !== 'Cancelled',
  ).length;

  const handleRequestStatusChange = (id: string, status: RequestStatus) => {
    onUpdateRequestStatus(id, status);
    setAnnouncement(`Updated demo request ${id} to "${status}".`);
  };

  const handleAmbulanceStatusChange = (
    id: string,
    callSign: string,
    status: AmbulanceStatus,
  ) => {
    onUpdateAmbulanceStatus(id, status);
    setAnnouncement(`Updated sample unit ${callSign} to "${status}".`);
  };

  const handleReset = () => {
    onResetDemoData();
    setStatusFilter('All');
    setAnnouncement('Reset all demo requests and sample fleet to defaults.');
  };

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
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
          <span className="section-eyebrow">Dispatcher Prototype View</span>
          <h1 className="section-title">Admin Dashboard (Demo Data Only)</h1>
          <p className="section-subtitle">
            Manage simulated ambulance requests and sample vehicle availability.
            Changes sync immediately with the Tracking screen in your browser.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={handleReset}
        >
          <RotateCcw size={16} aria-hidden="true" />
          Reset Sample Data
        </button>
      </div>

      <div className="alert alert-info" role="note">
        <Info size={20} className="alert-icon" aria-hidden="true" />
        <div>
          <strong>Sample Operations Console:</strong> No login or real backend
          dispatch is connected. All request rows, unit call signs, and status
          changes are local student prototype simulations.
        </div>
      </div>

      {/* Live region for screen reader feedback */}
      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>

      {/* Summary stats */}
      <section className="stats-strip" aria-label="Sample summary counts">
        <div className="stat-card">
          <div className="stat-value">{requests.length}</div>
          <div className="stat-label">Total Demo Requests</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{activeRequestsCount}</div>
          <div className="stat-label">Active Demo Requests</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{availableUnitsCount}</div>
          <div className="stat-label">Available Sample Units</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{ambulances.length}</div>
          <div className="stat-label">Sample Fleet Size</div>
        </div>
      </section>

      {/* Demo Requests Section */}
      <section aria-labelledby="admin-requests-heading" style={{ display: 'grid', gap: '1rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <h2 id="admin-requests-heading" style={{ fontSize: '1.35rem' }}>
            Demo Requests
          </h2>
          <div
            className="filter-pills"
            role="group"
            aria-label="Filter demo requests by status"
          >
            <button
              type="button"
              className={`filter-pill${statusFilter === 'All' ? ' active' : ''}`}
              aria-pressed={statusFilter === 'All'}
              onClick={() => setStatusFilter('All')}
            >
              All ({requests.length})
            </button>
            {ALL_REQUEST_STATUSES.map((status) => (
              <button
                key={status}
                type="button"
                className={`filter-pill${statusFilter === status ? ' active' : ''}`}
                aria-pressed={statusFilter === status}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {filteredRequests.length === 0 ? (
          <div className="empty-state">
            <span className="icon-box">
              <ClipboardList size={22} aria-hidden="true" />
            </span>
            <h3 style={{ fontSize: '1.2rem' }}>
              No demo requests in “{statusFilter}”
            </h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Switch the status filter or submit a new demo request to see items
              here.
            </p>
            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setStatusFilter('All')}
              >
                Show All Requests
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onNavigate('request')}
              >
                Create Demo Request
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '0.95rem' }}>
            {filteredRequests.map((req) => (
              <article key={req.id} className="card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem',
                  }}
                >
                  <div style={{ display: 'grid', gap: '0.35rem', maxWidth: '620px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        flexWrap: 'wrap',
                      }}
                    >
                      <strong style={{ fontSize: '1.1rem' }}>{req.id}</strong>
                      <RequestStatusBadge status={req.status} />
                      <span className="badge badge-neutral">
                        {req.emergencyType}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                      <strong>{req.patientName}</strong> · {req.phone}
                    </div>

                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      Location: {req.location}
                    </div>

                    <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                      Sample Unit: <strong>{req.assignedUnit}</strong> ·{' '}
                      {req.demoEtaLabel}
                      {req.medicalNote ? ` · Note: ${req.medicalNote}` : ''}
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.6rem',
                      minWidth: '220px',
                    }}
                  >
                    <label
                      htmlFor={`status-select-${req.id}`}
                      style={{ fontSize: '0.82rem', fontWeight: 700 }}
                    >
                      Change Demo Status
                    </label>
                    <select
                      id={`status-select-${req.id}`}
                      className="select"
                      style={{ minHeight: '42px', padding: '0.45rem 0.75rem' }}
                      value={req.status}
                      onChange={(e) =>
                        handleRequestStatusChange(
                          req.id,
                          e.target.value as RequestStatus,
                        )
                      }
                    >
                      {ALL_REQUEST_STATUSES.map((statusOption) => (
                        <option key={statusOption} value={statusOption}>
                          {statusOption}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => onInspectInTracking(req.id)}
                    >
                      <Navigation size={15} aria-hidden="true" />
                      View on Tracker
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Sample Ambulance Availability Section */}
      <section aria-labelledby="admin-fleet-heading" style={{ display: 'grid', gap: '1rem' }}>
        <div>
          <h2 id="admin-fleet-heading" style={{ fontSize: '1.35rem' }}>
            Sample Ambulance Availability
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
            Simulated fleet units showing Available, Busy, and Returning states.
          </p>
        </div>

        <div className="cards-grid-3">
          {ambulances.map((unit) => (
            <article key={unit.id} className="card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  marginBottom: '0.55rem',
                }}
              >
                <strong style={{ fontSize: '1.08rem', display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Ambulance size={18} color="#0F766E" aria-hidden="true" />
                  {unit.callSign}
                </strong>
                <AmbulanceStatusBadge status={unit.status} />
              </div>

              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                <div>{unit.vehicleType}</div>
                <div style={{ marginTop: '0.2rem', color: 'var(--text-muted)' }}>
                  Base: {unit.baseStation}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  gap: '0.4rem',
                  marginTop: '0.95rem',
                  flexWrap: 'wrap',
                }}
                role="group"
                aria-label={`Set availability for ${unit.callSign}`}
              >
                {AMBULANCE_STATUSES.map((statusOption) => (
                  <button
                    key={statusOption}
                    type="button"
                    className={`filter-pill${unit.status === statusOption ? ' active' : ''}`}
                    style={{ padding: '0.3rem 0.72rem', minHeight: '34px', fontSize: '0.82rem' }}
                    aria-pressed={unit.status === statusOption}
                    onClick={() =>
                      handleAmbulanceStatusChange(
                        unit.id,
                        unit.callSign,
                        statusOption,
                      )
                    }
                  >
                    {statusOption}
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
