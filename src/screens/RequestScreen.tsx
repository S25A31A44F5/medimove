import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Ambulance,
  CheckCircle2,
  Crosshair,
  Heart,
  HelpCircle,
  Info,
  Loader2,
  Wind,
} from 'lucide-react';
import {
  EMERGENCY_TYPES,
  SAMPLE_DEMO_LOCATIONS,
} from '../data/sampleData';
import type { EmergencyType, RequestFormValues } from '../types/medimove';

interface RequestScreenProps {
  onSubmitRequest: (values: RequestFormValues) => void;
  onCancelBack: () => void;
}

type FormErrors = Partial<Record<keyof RequestFormValues, string>>;

function getEmergencyIcon(type: EmergencyType) {
  switch (type) {
    case 'Accident':
      return Ambulance;
    case 'Breathing difficulty':
      return Wind;
    case 'Chest pain':
      return Heart;
    case 'Other':
      return HelpCircle;
  }
}

export function RequestScreen({
  onSubmitRequest,
  onCancelBack,
}: RequestScreenProps) {
  const [values, setValues] = useState<RequestFormValues>({
    patientName: '',
    phone: '',
    emergencyType: '',
    location: '',
    medicalNote: '',
    emergencyContact: '',
    isDemoLocationUsed: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [sampleIndex, setSampleIndex] = useState(0);
  const [locating, setLocating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const validate = (form: RequestFormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.patientName.trim()) {
      nextErrors.patientName = 'Please enter the patient name.';
    } else if (form.patientName.trim().length < 2) {
      nextErrors.patientName = 'Patient name should be at least 2 characters.';
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    if (!form.phone.trim()) {
      nextErrors.phone = 'Please enter a contact phone number.';
    } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone =
        'Please enter a valid sample phone number (7–15 digits).';
    }

    if (!form.emergencyType) {
      nextErrors.emergencyType =
        'Please select an emergency type so responders know what to expect.';
    }

    if (!form.location.trim()) {
      nextErrors.location =
        'Please enter an address or click “Use my location (Demo)”.';
    }

    if (!form.emergencyContact.trim()) {
      nextErrors.emergencyContact =
        'Please provide an emergency contact name or number.';
    }

    return nextErrors;
  };

  const clearFieldError = (field: keyof RequestFormValues) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
  };

  const handleUseDemoLocation = () => {
    setLocating(true);
    setStatusMessage('Simulating sample location lookup...');
    window.setTimeout(() => {
      const sampleLoc = SAMPLE_DEMO_LOCATIONS[sampleIndex];
      setSampleIndex((prev) => (prev + 1) % SAMPLE_DEMO_LOCATIONS.length);
      setValues((prev) => ({
        ...prev,
        location: sampleLoc,
        isDemoLocationUsed: true,
      }));
      clearFieldError('location');
      setLocating(false);
      setStatusMessage(
        'Sample demo location filled. No real GPS tracking or external service was accessed.',
      );
    }, 450);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage(
        'Please review the highlighted fields before submitting this demo request.',
      );
      return;
    }

    setSubmitting(true);
    setStatusMessage('Creating demo request...');

    window.setTimeout(() => {
      setSubmitting(false);
      onSubmitRequest(values);
    }, 550);
  };

  const errorCount = Object.keys(errors).length;

  return (
    <div style={{ maxWidth: '820px', margin: '0 auto', display: 'grid', gap: '1.25rem' }}>
      <div className="section-header" style={{ marginBottom: '0.25rem' }}>
        <span className="section-eyebrow">Step 1 · Demo Request Form</span>
        <h1 className="section-title">Request an Ambulance (Demo)</h1>
        <p className="section-subtitle">
          Fill out this prototype form to see how MediMove captures essential
          details cleanly. Data stays locally in your browser.
        </p>
      </div>

      <div className="alert alert-info" role="note">
        <Info size={20} className="alert-icon" aria-hidden="true" />
        <div>
          <strong>Prototype Reminder:</strong> Submitting this form creates a
          local demo request only. No real ambulance is dispatched and no SMS is
          sent.
        </div>
      </div>

      {errorCount > 0 && (
        <div
          className="alert alert-danger"
          role="alert"
          aria-live="assertive"
        >
          <AlertCircle size={20} className="alert-icon" aria-hidden="true" />
          <div>
            <strong>Please check {errorCount} required field(s):</strong>{' '}
            complete the highlighted details below to continue.
          </div>
        </div>
      )}

      <form
        className="card card-elevated form-grid"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="form-row-2">
          <div className="field-group">
            <label htmlFor="patient-name" className="field-label">
              Patient Name <span className="required-mark">*</span>
            </label>
            <input
              id="patient-name"
              type="text"
              className={`input${errors.patientName ? ' input-error' : ''}`}
              placeholder="e.g., Priya Sharma"
              value={values.patientName}
              aria-invalid={Boolean(errors.patientName)}
              aria-describedby={
                errors.patientName ? 'patient-name-error' : undefined
              }
              onChange={(e) => {
                setValues((prev) => ({ ...prev, patientName: e.target.value }));
                clearFieldError('patientName');
              }}
            />
            {errors.patientName && (
              <span id="patient-name-error" className="field-error">
                <AlertCircle size={15} aria-hidden="true" />
                {errors.patientName}
              </span>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="patient-phone" className="field-label">
              Phone Number <span className="required-mark">*</span>
            </label>
            <input
              id="patient-phone"
              type="tel"
              className={`input${errors.phone ? ' input-error' : ''}`}
              placeholder="e.g., (555) 012-3456"
              value={values.phone}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? 'patient-phone-error' : 'patient-phone-hint'
              }
              onChange={(e) => {
                setValues((prev) => ({ ...prev, phone: e.target.value }));
                clearFieldError('phone');
              }}
            />
            <span id="patient-phone-hint" className="field-hint">
              Demo only — no real calls or SMS messages are sent.
            </span>
            {errors.phone && (
              <span id="patient-phone-error" className="field-error">
                <AlertCircle size={15} aria-hidden="true" />
                {errors.phone}
              </span>
            )}
          </div>
        </div>

        <fieldset
          style={{ border: 'none', padding: 0, margin: 0 }}
          aria-describedby={
            errors.emergencyType ? 'emergency-type-error' : undefined
          }
        >
          <legend className="field-label" style={{ marginBottom: '0.6rem' }}>
            Emergency Type <span className="required-mark">*</span>
          </legend>

          <div className="emergency-grid" role="radiogroup" aria-label="Emergency type">
            {EMERGENCY_TYPES.map((option) => {
              const Icon = getEmergencyIcon(option.value);
              const isSelected = values.emergencyType === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`emergency-option${isSelected ? ' selected' : ''}`}
                  onClick={() => {
                    setValues((prev) => ({
                      ...prev,
                      emergencyType: option.value,
                    }));
                    clearFieldError('emergencyType');
                  }}
                >
                  <span
                    className="icon-box"
                    style={{
                      width: '40px',
                      height: '40px',
                      flexShrink: 0,
                      background: isSelected ? 'var(--teal-700)' : undefined,
                      color: isSelected ? '#ffffff' : undefined,
                    }}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <strong style={{ display: 'block', fontSize: '1rem' }}>
                      {option.label}
                    </strong>
                    <span
                      style={{
                        fontSize: '0.86rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {option.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {errors.emergencyType && (
            <span
              id="emergency-type-error"
              className="field-error"
              style={{ marginTop: '0.5rem' }}
            >
              <AlertCircle size={15} aria-hidden="true" />
              {errors.emergencyType}
            </span>
          )}
        </fieldset>

        <div className="field-group">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.6rem',
            }}
          >
            <label htmlFor="pickup-location" className="field-label">
              Pickup Location <span className="required-mark">*</span>
            </label>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={handleUseDemoLocation}
              disabled={locating}
            >
              {locating ? (
                <>
                  <Loader2 size={15} className="spin" aria-hidden="true" />
                  Filling sample location...
                </>
              ) : (
                <>
                  <Crosshair size={15} aria-hidden="true" />
                  Use my location (Demo)
                </>
              )}
            </button>
          </div>

          <input
            id="pickup-location"
            type="text"
            className={`input${errors.location ? ' input-error' : ''}`}
            placeholder="Enter street address or landmark, or click Use my location (Demo)"
            value={values.location}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={
              errors.location ? 'location-error' : 'location-hint'
            }
            onChange={(e) => {
              setValues((prev) => ({
                ...prev,
                location: e.target.value,
                isDemoLocationUsed: false,
              }));
              clearFieldError('location');
            }}
          />
          <span id="location-hint" className="field-hint">
            Clicking “Use my location (Demo)” inserts a sample address for
            prototype testing without real GPS tracking.
          </span>
          {errors.location && (
            <span id="location-error" className="field-error">
              <AlertCircle size={15} aria-hidden="true" />
              {errors.location}
            </span>
          )}
        </div>

        <div className="form-row-2">
          <div className="field-group">
            <label htmlFor="emergency-contact" className="field-label">
              Emergency Contact <span className="required-mark">*</span>
            </label>
            <input
              id="emergency-contact"
              type="text"
              className={`input${errors.emergencyContact ? ' input-error' : ''}`}
              placeholder="e.g., Rohan Sharma — (555) 019-8821"
              value={values.emergencyContact}
              aria-invalid={Boolean(errors.emergencyContact)}
              aria-describedby={
                errors.emergencyContact ? 'emergency-contact-error' : undefined
              }
              onChange={(e) => {
                setValues((prev) => ({
                  ...prev,
                  emergencyContact: e.target.value,
                }));
                clearFieldError('emergencyContact');
              }}
            />
            {errors.emergencyContact && (
              <span id="emergency-contact-error" className="field-error">
                <AlertCircle size={15} aria-hidden="true" />
                {errors.emergencyContact}
              </span>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="medical-note" className="field-label">
              Short Medical Note{' '}
              <span
                style={{
                  fontWeight: 500,
                  color: 'var(--text-muted)',
                  fontSize: '0.86rem',
                }}
              >
                (Optional)
              </span>
            </label>
            <input
              id="medical-note"
              type="text"
              maxLength={160}
              className="input"
              placeholder="e.g., Allergies, floor/gate number, mobility info"
              value={values.medicalNote}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, medicalNote: e.target.value }))
              }
            />
            <span className="field-hint">
              Up to 160 characters for helpful arrival context.
            </span>
          </div>
        </div>

        <div
          aria-live="polite"
          style={{
            minHeight: '1.25rem',
            fontSize: '0.9rem',
            color: 'var(--teal-800)',
            fontWeight: 600,
          }}
        >
          {statusMessage}
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '0.85rem',
            paddingTop: '0.5rem',
            borderTop: '1px solid var(--border-light)',
          }}
        >
          <button
            type="button"
            className="btn btn-outline"
            onClick={onCancelBack}
            disabled={submitting}
          >
            Back to Home
          </button>

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <Loader2 size={20} className="spin" aria-hidden="true" />
                Submitting Demo Request...
              </>
            ) : (
              <>
                <CheckCircle2 size={20} aria-hidden="true" />
                Submit Demo Request
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
