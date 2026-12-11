import { useEffect, useMemo, useState } from 'react';
import {
  Building2,
  Info,
  MapPin,
  Phone,
  Search,
  X,
} from 'lucide-react';
import {
  HOSPITAL_SERVICE_FILTERS,
  SAMPLE_HOSPITALS,
} from '../data/sampleData';
import type { HospitalService } from '../types/medimove';

export function HospitalsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState<
    HospitalService | 'All'
  >('All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 300);
    return () => window.clearTimeout(timer);
  }, []);

  const filteredHospitals = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SAMPLE_HOSPITALS.filter((hospital) => {
      const matchesService =
        selectedService === 'All' ||
        hospital.services.includes(selectedService);
      if (!matchesService) return false;
      if (!query) return true;

      return (
        hospital.name.toLowerCase().includes(query) ||
        hospital.address.toLowerCase().includes(query) ||
        hospital.services.some((service) =>
          service.toLowerCase().includes(query),
        )
      );
    });
  }, [searchQuery, selectedService]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedService('All');
  };

  return (
    <div style={{ display: 'grid', gap: '1.35rem' }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <span className="section-eyebrow">Sample Directory</span>
        <h1 className="section-title">Hospital Directory (Sample Data)</h1>
        <p className="section-subtitle">
          Browse fictional sample hospitals and filter by care services. Phone
          numbers, addresses, and distances are placeholder prototype data only.
        </p>
      </div>

      <div className="alert alert-info" role="note">
        <Info size={20} className="alert-icon" aria-hidden="true" />
        <div>
          <strong>Sample Directory Notice:</strong> These hospitals and phone
          numbers are illustrative sample records for this student demo and do
          not reflect live hospital capacity or real emergency contacts.
        </div>
      </div>

      <section className="card" aria-label="Search and filter sample hospitals">
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div className="field-group">
            <label htmlFor="hospital-search" className="field-label">
              Search sample hospitals by name, address, or service
            </label>
            <div style={{ position: 'relative' }}>
              <Search
                size={18}
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '0.9rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                id="hospital-search"
                type="search"
                className="input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="e.g., Trauma, Children's, Harborview, Eastside..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div>
            <span
              className="field-label"
              style={{ marginBottom: '0.55rem', display: 'block' }}
            >
              Filter by service
            </span>
            <div
              className="filter-pills"
              role="group"
              aria-label="Filter hospitals by service"
            >
              <button
                type="button"
                className={`filter-pill${selectedService === 'All' ? ' active' : ''}`}
                aria-pressed={selectedService === 'All'}
                onClick={() => setSelectedService('All')}
              >
                All Services
              </button>
              {HOSPITAL_SERVICE_FILTERS.map((service) => (
                <button
                  key={service}
                  type="button"
                  className={`filter-pill${selectedService === service ? ' active' : ''}`}
                  aria-pressed={selectedService === service}
                  onClick={() => setSelectedService(service)}
                >
                  {service}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div
        aria-live="polite"
        style={{
          fontSize: '0.92rem',
          fontWeight: 600,
          color: 'var(--text-secondary)',
        }}
      >
        {isLoading
          ? 'Loading sample hospital directory...'
          : `Showing ${filteredHospitals.length} of ${SAMPLE_HOSPITALS.length} sample hospitals`}
      </div>

      {isLoading ? (
        <div className="cards-grid-2" aria-hidden="true">
          <div className="loading-skeleton" style={{ height: '210px' }} />
          <div className="loading-skeleton" style={{ height: '210px' }} />
        </div>
      ) : filteredHospitals.length === 0 ? (
        <div className="empty-state">
          <span className="icon-box">
            <Building2 size={24} aria-hidden="true" />
          </span>
          <h2 style={{ fontSize: '1.3rem' }}>No sample hospitals found</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '44ch' }}>
            No sample hospitals matched your current search or service filter.
            Try clearing filters to view all sample facilities.
          </p>
          <button
            type="button"
            className="btn btn-outline"
            onClick={clearFilters}
          >
            <X size={16} aria-hidden="true" />
            Clear Search & Filters
          </button>
        </div>
      ) : (
        <div className="cards-grid-2">
          {filteredHospitals.map((hospital) => (
            <article key={hospital.id} className="card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <div>
                  <span className="badge badge-neutral" style={{ marginBottom: '0.5rem' }}>
                    {hospital.sampleDistance}
                  </span>
                  <h2 style={{ fontSize: '1.2rem' }}>{hospital.name}</h2>
                </div>
                <span className="icon-box" style={{ flexShrink: 0 }}>
                  <Building2 size={20} aria-hidden="true" />
                </span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gap: '0.5rem',
                  marginTop: '0.9rem',
                  fontSize: '0.94rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                  <MapPin size={17} color="#0F766E" aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>{hospital.address}</span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <Phone size={17} color="#0F766E" aria-hidden="true" style={{ flexShrink: 0 }} />
                  <span>{hospital.phone}</span>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.45rem',
                  marginTop: '1rem',
                }}
                aria-label="Available sample services"
              >
                {hospital.services.map((service) => (
                  <span key={service} className="badge badge-teal">
                    {service}
                  </span>
                ))}
              </div>

              <p
                style={{
                  marginTop: '0.85rem',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid var(--border-light)',
                  fontSize: '0.84rem',
                  color: 'var(--text-muted)',
                  fontWeight: 600,
                }}
              >
                {hospital.availabilityNote}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
