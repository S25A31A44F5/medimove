import { MapPin } from 'lucide-react';
import type { RequestStatus } from '../types/medimove';

interface MockMapProps {
  status: RequestStatus;
  locationLabel: string;
  assignedUnit: string;
}

function getDemoUnitCoords(status: RequestStatus): { x: number; y: number } {
  switch (status) {
    case 'Request received':
      return { x: 96, y: 205 };
    case 'Ambulance assigned':
      return { x: 175, y: 180 };
    case 'On the way':
      return { x: 345, y: 125 };
    case 'Arrived':
      return { x: 505, y: 82 };
    case 'Cancelled':
      return { x: 96, y: 205 };
  }
}

export function MockMap({
  status,
  locationLabel,
  assignedUnit,
}: MockMapProps) {
  const unitPos = getDemoUnitCoords(status);

  return (
    <section
      className="mock-map-card"
      aria-label="Simulated demo route map — sample locations only"
    >
      <div className="mock-map-topbar">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700 }}>
          <MapPin size={16} aria-hidden="true" />
          Simulated Schematic Map (Sample Locations Only — Not Live GPS)
        </span>
        <span className="demo-pill">Demo Illustration</span>
      </div>

      <div className="mock-map-canvas">
        <svg
          viewBox="0 0 620 270"
          role="img"
          aria-label={`Simulated schematic map showing sample hub, sample route, and sample pickup point at ${locationLabel}. Status: ${status}.`}
          style={{ width: '100%', height: 'auto', display: 'block' }}
        >
          {/* Decorative schematic city blocks */}
          <rect x="0" y="0" width="620" height="270" rx="12" fill="#EDF6FA" />
          <g stroke="#D5E5F0" strokeWidth="2">
            <line x1="0" y1="65" x2="620" y2="65" />
            <line x1="0" y1="145" x2="620" y2="145" />
            <line x1="0" y1="215" x2="620" y2="215" />
            <line x1="125" y1="0" x2="125" y2="270" />
            <line x1="280" y1="0" x2="280" y2="270" />
            <line x1="440" y1="0" x2="440" y2="270" />
          </g>

          {/* Sample park & river shapes */}
          <rect x="150" y="20" width="105" height="36" rx="8" fill="#D9F2EC" />
          <text
            x="202"
            y="42"
            textAnchor="middle"
            fontSize="11"
            fontWeight="600"
            fill="#0F766E"
          >
            Sample Park
          </text>

          <rect x="310" y="165" width="110" height="40" rx="8" fill="#DCEAF7" />
          <text
            x="365"
            y="189"
            textAnchor="middle"
            fontSize="11"
            fontWeight="600"
            fill="#1E3A5F"
          >
            Sample Plaza
          </text>

          {/* Sample dashed route */}
          <path
            d="M 96 205 Q 230 165 345 125 T 505 82"
            fill="none"
            stroke={status === 'Cancelled' ? '#94A3B8' : '#0D9488'}
            strokeWidth="5"
            strokeDasharray="10 8"
            strokeLinecap="round"
          />

          {/* Sample Station Marker */}
          <g transform="translate(96, 205)">
            <circle r="16" fill="#0F294A" />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fontSize="12"
              fontWeight="800"
              fill="#FFFFFF"
            >
              H
            </text>
            <rect
              x="-66"
              y="22"
              width="148"
              height="24"
              rx="6"
              fill="#FFFFFF"
              stroke="#B6CBE0"
            />
            <text
              x="8"
              y="38"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#0F294A"
            >
              Sample Station Hub
            </text>
          </g>

          {/* Sample Pickup Marker */}
          <g transform="translate(505, 82)">
            <circle r="22" fill="#0D9488" fillOpacity="0.18" />
            <circle r="13" fill="#0F766E" stroke="#FFFFFF" strokeWidth="3" />
            <rect
              x="-92"
              y="-46"
              width="174"
              height="26"
              rx="6"
              fill="#FFFFFF"
              stroke="#0F766E"
            />
            <text
              x="-5"
              y="-29"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#0F294A"
            >
              Sample Pickup Point
            </text>
          </g>

          {/* Demo Unit Indicator */}
          {status !== 'Cancelled' && (
            <g transform={`translate(${unitPos.x}, ${unitPos.y})`}>
              <rect
                x="-48"
                y="-38"
                width="96"
                height="24"
                rx="12"
                fill="#0F294A"
              />
              <text
                x="0"
                y="-22"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="#FFFFFF"
              >
                {assignedUnit}
              </text>
              <circle
                r="10"
                fill="#F59E0B"
                stroke="#FFFFFF"
                strokeWidth="3"
              />
            </g>
          )}
        </svg>

        <p
          style={{
            marginTop: '0.7rem',
            fontSize: '0.88rem',
            color: 'var(--text-secondary)',
            fontWeight: 600,
          }}
        >
          Sample Destination Shown: {locationLabel}
        </p>
      </div>

      <div className="mock-map-legend">
        <span className="legend-item">
          <span className="legend-dot" style={{ background: '#0F294A' }} />
          Sample Station Hub
        </span>
        <span className="legend-item">
          <span className="legend-dot" style={{ background: '#F59E0B' }} />
          Simulated Unit Position (Not Real GPS)
        </span>
        <span className="legend-item">
          <span className="legend-dot" style={{ background: '#0F766E' }} />
          Sample Pickup Location
        </span>
      </div>
    </section>
  );
}
