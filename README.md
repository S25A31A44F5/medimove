# MediMove — Smart Ambulance Request & Tracking Prototype

> **Student IDP Demo Only:** MediMove is an educational front-end prototype. It is **not** connected to real emergency services, does **not** dispatch ambulances, and does **not** send real SMS messages or access live GPS tracking. All hospitals, locations, requests, ambulance units, and arrival times are sample data.

## Features Implemented

1. **Home Screen** — MediMove logo, tagline (*“Help is closer.”*), primary **Request an Ambulance** button, quick links to **Hospitals**, **First Aid**, and **About**, plus clear prototype notices.
2. **Ambulance Request Form** — Patient name, phone number, emergency type cards (`Accident`, `Breathing difficulty`, `Chest pain`, `Other`), location input with a **Use my location (Demo)** sample button, emergency contact, optional medical note, and accessible inline validation.
3. **Request Confirmation & Tracking** — Demo request ID, four-step progress timeline (`Request received` → `Ambulance assigned` → `On the way` → `Arrived`), schematic mock map with clearly labeled sample points (not live GPS), **Demo estimate** ETA, and two-step demo cancellation.
4. **Hospital Directory** — Sample hospital cards with search and service filters (`Emergency Care`, `Trauma`, `Children's Care`, `Cardiac Care`, `Stroke Unit`, `24/7 Pharmacy`), plus loading and empty states.
5. **First-Aid Information** — Short, general non-diagnostic guidance cards for common emergencies with a prominent alert to contact local emergency services in a real emergency.
6. **Admin Demo Dashboard** — View demo requests persisted in `localStorage`, filter by status, update a request's status (syncing immediately with the Tracking screen), and toggle sample ambulance availability (`Available`, `Busy`, `Returning`).

## Running the Project Locally

### Prerequisites
- Node.js 18+ (tested with Node 24) and `npm`

### Commands

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Run automated tests & lint
npm test
npm run lint

# 4. Build for production & typecheck
npm run build

# 5. Preview the production build locally
npm run preview
```

> **Windows PowerShell note:** If `npm` is blocked by PowerShell script execution policy, use `npm.cmd install` and `npm.cmd run dev`.

## Project Structure

- `src/types/medimove.ts` — TypeScript interfaces and screen/status types
- `src/data/sampleData.ts` — Sample hospitals, ambulances, initial demo requests, locations, and first-aid cards
- `src/state/useMediMoveStore.ts` — Local state + `localStorage` persistence hook
- `src/components/` — `DemoBanner`, `Navbar`, `MockMap`, `StatusBadge`, `MediMoveLogo`, `Footer`
- `src/screens/` — `HomeScreen`, `RequestScreen`, `TrackingScreen`, `HospitalsScreen`, `FirstAidScreen`, `AdminScreen`, `AboutScreen`
