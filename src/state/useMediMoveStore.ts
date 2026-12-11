import { useCallback, useState } from 'react';
import {
  getDemoEtaForStatus,
  INITIAL_DEMO_REQUESTS,
  SAMPLE_AMBULANCES,
} from '../data/sampleData';
import type {
  AmbulanceStatus,
  DemoRequest,
  RequestFormValues,
  RequestStatus,
  SampleAmbulance,
} from '../types/medimove';

const STORAGE_KEY_REQUESTS = 'medimove_demo_requests_v1';
const STORAGE_KEY_AMBULANCES = 'medimove_demo_ambulances_v1';
const STORAGE_KEY_ACTIVE_ID = 'medimove_demo_active_request_id_v1';

interface StoredDataResult<T> {
  value: T;
  storageError: string | null;
}

function safeLoadFromStorage<T>(key: string, fallback: T): StoredDataResult<T> {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return { value: fallback, storageError: null };
    }
    const parsed = JSON.parse(raw) as T;
    return { value: parsed, storageError: null };
  } catch {
    return {
      value: fallback,
      storageError:
        'Browser storage is unavailable or reset. Running with in-memory demo data.',
    };
  }
}

function safeSaveToStorage<T>(key: string, value: T): string | null {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return null;
  } catch {
    return 'Unable to persist demo data in local storage. Changes remain active for this session.';
  }
}

function generateDemoRequestId(): string {
  const randomDigits = Math.floor(2000 + Math.random() * 7999);
  return `DEMO-MM-${randomDigits}`;
}

export function useMediMoveStore() {
  const [initialRequests] = useState(() =>
    safeLoadFromStorage<DemoRequest[]>(
      STORAGE_KEY_REQUESTS,
      INITIAL_DEMO_REQUESTS,
    ),
  );
  const [initialAmbulances] = useState(() =>
    safeLoadFromStorage<SampleAmbulance[]>(
      STORAGE_KEY_AMBULANCES,
      SAMPLE_AMBULANCES,
    ),
  );
  const [initialActiveId] = useState(() =>
    safeLoadFromStorage<string | null>(
      STORAGE_KEY_ACTIVE_ID,
      INITIAL_DEMO_REQUESTS[0]?.id ?? null,
    ),
  );

  const [requests, setRequests] = useState<DemoRequest[]>(() =>
    Array.isArray(initialRequests.value)
      ? initialRequests.value
      : INITIAL_DEMO_REQUESTS,
  );

  const [ambulances, setAmbulances] = useState<SampleAmbulance[]>(() =>
    Array.isArray(initialAmbulances.value) && initialAmbulances.value.length > 0
      ? initialAmbulances.value
      : SAMPLE_AMBULANCES,
  );

  const [activeRequestId, setActiveRequestIdState] = useState<string | null>(
    () => initialActiveId.value,
  );

  const [storageWarning, setStorageWarning] = useState<string | null>(
    () =>
      initialRequests.storageError ||
      initialAmbulances.storageError ||
      initialActiveId.storageError,
  );

  const setActiveRequestId = useCallback((id: string | null) => {
    setActiveRequestIdState(id);
    const err = safeSaveToStorage(STORAGE_KEY_ACTIVE_ID, id);
    if (err) setStorageWarning(err);
  }, []);

  const activeRequest =
    requests.find((req) => req.id === activeRequestId) ?? null;

  const createRequest = useCallback(
    (form: RequestFormValues): DemoRequest => {
      const now = new Date().toISOString();
      const availableUnit =
        ambulances.find((unit) => unit.status === 'Available')?.callSign ??
        'DEMO-UNIT-01';

      const newRequest: DemoRequest = {
        id: generateDemoRequestId(),
        patientName: form.patientName.trim(),
        phone: form.phone.trim(),
        emergencyType: form.emergencyType || 'Other',
        location: form.location.trim(),
        medicalNote: form.medicalNote.trim(),
        emergencyContact: form.emergencyContact.trim(),
        status: 'Request received',
        createdAt: now,
        updatedAt: now,
        assignedUnit: availableUnit,
        demoEtaLabel: getDemoEtaForStatus('Request received'),
        isDemoLocationUsed: form.isDemoLocationUsed,
      };

      const nextRequests = [newRequest, ...requests];
      setRequests(nextRequests);
      setActiveRequestIdState(newRequest.id);

      const err =
        safeSaveToStorage(STORAGE_KEY_REQUESTS, nextRequests) ||
        safeSaveToStorage(STORAGE_KEY_ACTIVE_ID, newRequest.id);
      if (err) setStorageWarning(err);

      return newRequest;
    },
    [ambulances, requests],
  );

  const updateRequestStatus = useCallback(
    (requestId: string, status: RequestStatus) => {
      const now = new Date().toISOString();
      const nextRequests = requests.map((req) =>
        req.id === requestId
          ? {
              ...req,
              status,
              updatedAt: now,
              demoEtaLabel: getDemoEtaForStatus(status),
            }
          : req,
      );
      setRequests(nextRequests);
      const err = safeSaveToStorage(STORAGE_KEY_REQUESTS, nextRequests);
      if (err) setStorageWarning(err);
    },
    [requests],
  );

  const cancelRequest = useCallback(
    (requestId: string) => {
      updateRequestStatus(requestId, 'Cancelled');
    },
    [updateRequestStatus],
  );

  const updateAmbulanceStatus = useCallback(
    (ambulanceId: string, status: AmbulanceStatus) => {
      const nextAmbulances = ambulances.map((unit) =>
        unit.id === ambulanceId ? { ...unit, status } : unit,
      );
      setAmbulances(nextAmbulances);
      const err = safeSaveToStorage(STORAGE_KEY_AMBULANCES, nextAmbulances);
      if (err) setStorageWarning(err);
    },
    [ambulances],
  );

  const resetDemoData = useCallback(() => {
    const defaultActiveId = INITIAL_DEMO_REQUESTS[0]?.id ?? null;
    setRequests(INITIAL_DEMO_REQUESTS);
    setAmbulances(SAMPLE_AMBULANCES);
    setActiveRequestIdState(defaultActiveId);

    const err =
      safeSaveToStorage(STORAGE_KEY_REQUESTS, INITIAL_DEMO_REQUESTS) ||
      safeSaveToStorage(STORAGE_KEY_AMBULANCES, SAMPLE_AMBULANCES) ||
      safeSaveToStorage(STORAGE_KEY_ACTIVE_ID, defaultActiveId);
    setStorageWarning(err);
  }, []);

  return {
    requests,
    ambulances,
    activeRequest,
    activeRequestId,
    setActiveRequestId,
    storageWarning,
    createRequest,
    updateRequestStatus,
    cancelRequest,
    updateAmbulanceStatus,
    resetDemoData,
  };
}
