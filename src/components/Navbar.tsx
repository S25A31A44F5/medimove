import { useState } from 'react';
import {
  Activity,
  Building2,
  HeartPulse,
  Home,
  Info,
  Menu,
  Navigation,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { ScreenId } from '../types/medimove';
import { MediMoveLogo } from './MediMoveLogo';

interface NavbarProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  activeRequestsCount: number;
}

const NAV_ITEMS: {
  id: ScreenId;
  label: string;
  icon: typeof Home;
  showCount?: boolean;
}[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'request', label: 'Request', icon: Activity },
  { id: 'tracking', label: 'Tracking', icon: Navigation, showCount: true },
  { id: 'hospitals', label: 'Hospitals', icon: Building2 },
  { id: 'first-aid', label: 'First Aid', icon: HeartPulse },
  { id: 'admin', label: 'Admin Demo', icon: ShieldCheck },
  { id: 'about', label: 'About', icon: Info },
];

export function Navbar({
  currentScreen,
  onNavigate,
  activeRequestsCount,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (screen: ScreenId) => {
    onNavigate(screen);
    setMobileOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button
          type="button"
          className="brand-button"
          onClick={() => handleSelect('home')}
          aria-label="MediMove Home"
        >
          <MediMoveLogo size={40} />
          <span className="brand-text">
            <span className="brand-name">MediMove</span>
            <span className="brand-tagline">Help is closer. (Demo)</span>
          </span>
        </button>

        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-link${isActive ? ' active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleSelect(item.id)}
              >
                <Icon size={17} aria-hidden="true" />
                <span>{item.label}</span>
                {item.showCount && activeRequestsCount > 0 && (
                  <span
                    className="nav-badge"
                    aria-label={`${activeRequestsCount} active demo requests`}
                  >
                    {activeRequestsCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? (
            <>
              <X size={20} aria-hidden="true" />
              <span>Close</span>
            </>
          ) : (
            <>
              <Menu size={20} aria-hidden="true" />
              <span>Menu</span>
            </>
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-nav-drawer"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-link${isActive ? ' active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleSelect(item.id)}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{item.label}</span>
                {item.showCount && activeRequestsCount > 0 && (
                  <span className="nav-badge">{activeRequestsCount}</span>
                )}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
