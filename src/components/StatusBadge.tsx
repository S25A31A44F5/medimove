import {
  Ambulance,
  CheckCircle2,
  Clock,
  Navigation,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { AmbulanceStatus, RequestStatus } from '../types/medimove';

export function RequestStatusBadge({ status }: { status: RequestStatus }) {
  switch (status) {
    case 'Request received':
      return (
        <span className="badge badge-blue">
          <Clock size={14} aria-hidden="true" />
          {status}
        </span>
      );
    case 'Ambulance assigned':
      return (
        <span className="badge badge-amber">
          <Ambulance size={14} aria-hidden="true" />
          {status}
        </span>
      );
    case 'On the way':
      return (
        <span className="badge badge-teal">
          <Navigation size={14} aria-hidden="true" />
          {status}
        </span>
      );
    case 'Arrived':
      return (
        <span className="badge badge-teal">
          <CheckCircle2 size={14} aria-hidden="true" />
          {status}
        </span>
      );
    case 'Cancelled':
      return (
        <span className="badge badge-red">
          <XCircle size={14} aria-hidden="true" />
          {status}
        </span>
      );
  }
}

export function AmbulanceStatusBadge({ status }: { status: AmbulanceStatus }) {
  switch (status) {
    case 'Available':
      return (
        <span className="badge badge-teal">
          <CheckCircle2 size={14} aria-hidden="true" />
          {status}
        </span>
      );
    case 'Busy':
      return (
        <span className="badge badge-amber">
          <Ambulance size={14} aria-hidden="true" />
          {status}
        </span>
      );
    case 'Returning':
      return (
        <span className="badge badge-blue">
          <RotateCcw size={14} aria-hidden="true" />
          {status}
        </span>
      );
  }
}
