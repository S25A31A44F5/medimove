import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('MediMove Prototype', () => {
  it('renders Home screen with branding, tagline, CTA, quick links, and demo notice', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: /MediMove/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('Help is closer.')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Request an Ambulance/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /View sample directory/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Read guidance cards/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /About this project/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('note')).toHaveTextContent(
      /not a real emergency service/i,
    );
  });

  it('validates the request form, fills demo location, submits, tracks, updates via Admin, persists, and cancels', async () => {
    const firstRender = render(<App />);

    fireEvent.click(
      screen.getByRole('button', { name: /Request an Ambulance/i }),
    );

    expect(
      screen.getByRole('heading', { name: /Request an Ambulance \(Demo\)/i }),
    ).toBeInTheDocument();

    // Submit empty form to trigger validation errors
    fireEvent.click(
      screen.getByRole('button', { name: /Submit Demo Request/i }),
    );
    expect(
      screen.getByText(/Please enter the patient name\./i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Please enter a contact phone number\./i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Please select an emergency type/i),
    ).toBeInTheDocument();

    // Fill required fields and click Use my location (Demo)
    fireEvent.change(screen.getByLabelText(/Patient Name/i), {
      target: { value: 'Riya Verma' },
    });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), {
      target: { value: '5550148899' },
    });
    fireEvent.click(
      screen.getByRole('radio', { name: /Breathing difficulty/i }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Use my location \(Demo\)/i }),
    );

    await waitFor(() => {
      const locInput = screen.getByLabelText(
        /Pickup Location/i,
      ) as HTMLInputElement;
      expect(locInput.value).toMatch(/Sample Location:/i);
    });

    fireEvent.change(screen.getByLabelText(/Emergency Contact/i), {
      target: { value: 'Karan Verma — 5550140000' },
    });
    fireEvent.change(screen.getByLabelText(/Short Medical Note/i), {
      target: { value: 'Mild asthma history' },
    });

    fireEvent.click(
      screen.getByRole('button', { name: /Submit Demo Request/i }),
    );

    // Arrives at Confirmation & Tracking screen
    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          name: /Request Confirmation & Progress/i,
        }),
      ).toBeInTheDocument();
    });

    const summary = screen.getByLabelText(/Demo request summary/i);
    const idHeading = within(summary).getByRole('heading', { level: 2 });
    const createdId = idHeading.textContent ?? '';
    expect(createdId).toMatch(/^DEMO-MM-\d{4}$/);

    expect(
      screen.getByText(/Sample Estimated Arrival \(Demo estimate\)/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Simulated Schematic Map \(Sample Locations Only/i),
    ).toBeInTheDocument();

    const timeline = screen.getByRole('list', {
      name: /Demo request progress timeline/i,
    });
    expect(within(timeline).getByText('Request received')).toBeInTheDocument();
    expect(
      within(timeline).getByText('Ambulance assigned'),
    ).toBeInTheDocument();
    expect(within(timeline).getByText('On the way')).toBeInTheDocument();
    expect(within(timeline).getByText('Arrived')).toBeInTheDocument();

    // Go to Admin Demo and update status to "On the way"
    fireEvent.click(
      screen.getByRole('button', { name: /Update in Admin Demo/i }),
    );
    expect(
      screen.getByRole('heading', {
        name: /Admin Dashboard \(Demo Data Only\)/i,
      }),
    ).toBeInTheDocument();

    const statusSelect = screen.getByLabelText(/Change Demo Status/i, {
      selector: `#status-select-${createdId}`,
    });
    fireEvent.change(statusSelect, { target: { value: 'On the way' } });

    // Also test sample ambulance status toggle
    const fleetGroup = screen.getByRole('group', {
      name: /Set availability for DEMO-UNIT-01/i,
    });
    fireEvent.click(within(fleetGroup).getByRole('button', { name: 'Returning' }));
    expect(
      within(fleetGroup).getByRole('button', { name: 'Returning' }),
    ).toHaveAttribute('aria-pressed', 'true');

    // Verify persistence in localStorage across re-mount
    firstRender.unmount();
    render(<App />);
    const mainNav = screen.getByRole('navigation', {
      name: /Main navigation/i,
    });
    fireEvent.click(within(mainNav).getByRole('button', { name: /Tracking/i }));

    expect(screen.getByText(createdId)).toBeInTheDocument();
    expect(screen.getByText(/~6 mins \(Demo estimate\)/i)).toBeInTheDocument();

    // Cancel the demo request
    fireEvent.click(
      screen.getByRole('button', { name: /Cancel Demo Request/i }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Yes, Cancel Demo Request/i }),
    );

    expect(screen.getByText(/Demo Request Cancelled:/i)).toBeInTheDocument();
  });

  it('filters sample hospitals and handles empty search states, First Aid, About, and mobile menu', async () => {
    render(<App />);

    // Mobile menu drawer toggle
    const menuToggle = screen.getByRole('button', { name: /Menu/i });
    fireEvent.click(menuToggle);
    expect(
      screen.getByRole('navigation', { name: /Mobile navigation/i }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Close/i }));

    // Hospitals screen
    fireEvent.click(
      screen.getByRole('button', { name: /View sample directory/i }),
    );
    expect(
      screen.getByRole('heading', { name: /Hospital Directory \(Sample Data\)/i }),
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(
        screen.getByText(/Harborview Community Hospital \(Sample\)/i),
      ).toBeInTheDocument();
    });

    const filterGroup = screen.getByRole('group', {
      name: /Filter hospitals by service/i,
    });
    fireEvent.click(
      within(filterGroup).getByRole('button', { name: "Children's Care" }),
    );
    expect(
      screen.getByText(/Showing 2 of 6 sample hospitals/i),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Search sample hospitals/i), {
      target: { value: 'zzzz-no-match' },
    });
    expect(
      screen.getByRole('heading', { name: /No sample hospitals found/i }),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: /Clear Search & Filters/i }),
    );
    expect(
      screen.getByText(/Showing 6 of 6 sample hospitals/i),
    ).toBeInTheDocument();

    // First Aid screen
    const nav = screen.getByRole('navigation', { name: /Main navigation/i });
    fireEvent.click(within(nav).getByRole('button', { name: /First Aid/i }));
    expect(
      screen.getByRole('heading', { name: /First-Aid Information/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/In a real emergency, contact local emergency services/i),
    ).toBeInTheDocument();

    // About screen
    fireEvent.click(within(nav).getByRole('button', { name: /About/i }));
    expect(
      screen.getByRole('heading', { name: /About MediMove/i }),
    ).toBeInTheDocument();
  });
});
