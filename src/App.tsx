import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { DemoBanner } from './components/DemoBanner';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutScreen } from './screens/AboutScreen';
import { AdminScreen } from './screens/AdminScreen';
import { FirstAidScreen } from './screens/FirstAidScreen';
import { HomeScreen } from './screens/HomeScreen';
import { HospitalsScreen } from './screens/HospitalsScreen';
import { RequestScreen } from './screens/RequestScreen';
import { TrackingScreen } from './screens/TrackingScreen';
import { useMediMoveStore } from './state/useMediMoveStore';
import type { RequestFormValues, ScreenId } from './types/medimove';

export function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('home');
  const {
    requests,
    ambulances,
    activeRequest,
    setActiveRequestId,
    storageWarning,
    createRequest,
    updateRequestStatus,
    cancelRequest,
    updateAmbulanceStatus,
    resetDemoData,
  } = useMediMoveStore();

  const navigateTo = (screen: ScreenId) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitRequest = (values: RequestFormValues) => {
    createRequest(values);
    navigateTo('tracking');
  };

  const handleInspectInTracking = (requestId: string) => {
    setActiveRequestId(requestId);
    navigateTo('tracking');
  };

  const activeRequestsCount = requests.filter(
    (req) => req.status !== 'Arrived' && req.status !== 'Cancelled',
  ).length;

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <DemoBanner />

      <Navbar
        currentScreen={currentScreen}
        onNavigate={navigateTo}
        activeRequestsCount={activeRequestsCount}
      />

      <main id="main-content" className="main-content">
        <div className="container">
          {storageWarning && (
            <div
              className="alert alert-warning"
              role="status"
              style={{ marginBottom: '1.25rem' }}
            >
              <AlertTriangle
                size={19}
                className="alert-icon"
                aria-hidden="true"
              />
              <span>{storageWarning}</span>
            </div>
          )}

          {currentScreen === 'home' && (
            <HomeScreen
              onNavigate={navigateTo}
              activeRequest={activeRequest}
            />
          )}

          {currentScreen === 'request' && (
            <RequestScreen
              onSubmitRequest={handleSubmitRequest}
              onCancelBack={() => navigateTo('home')}
            />
          )}

          {currentScreen === 'tracking' && (
            <TrackingScreen
              requests={requests}
              activeRequest={activeRequest}
              onSelectRequest={setActiveRequestId}
              onCancelRequest={cancelRequest}
              onNavigate={navigateTo}
            />
          )}

          {currentScreen === 'hospitals' && <HospitalsScreen />}

          {currentScreen === 'first-aid' && <FirstAidScreen />}

          {currentScreen === 'admin' && (
            <AdminScreen
              requests={requests}
              ambulances={ambulances}
              onUpdateRequestStatus={updateRequestStatus}
              onUpdateAmbulanceStatus={updateAmbulanceStatus}
              onInspectInTracking={handleInspectInTracking}
              onResetDemoData={resetDemoData}
              onNavigate={navigateTo}
            />
          )}

          {currentScreen === 'about' && <AboutScreen onNavigate={navigateTo} />}
        </div>
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}

export default App;
