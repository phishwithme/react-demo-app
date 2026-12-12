import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import LoginPage from '../pages/LoginPage';

function renderLogin() {
  return render(
    <AuthProvider>
      <MemoryRouter
        initialEntries={['/login']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<div>Main Page Destination</div>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );
}

describe('LoginPage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test('shows error when submitting an empty phone number', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.click(screen.getByRole('button', { name: /log in/i }));

    expect(screen.getByRole('alert')).toHaveTextContent('Phone number is required.');
  });

  test('shows error when phone number lacks +254 country code', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByLabelText(/phone number/i), '0712345678');
    await user.click(screen.getByRole('button', { name: /log in/i }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Phone number must start with the +254 country code.'
    );
  });

  test('logs in with +254712345678, persists state, and redirects to Main Page', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByLabelText(/phone number/i), '+254712345678');
    await user.click(screen.getByRole('button', { name: /log in/i }));

    expect(screen.getByText('Main Page Destination')).toBeInTheDocument();
    expect(window.localStorage.getItem('youbloom_demo_auth')).toContain('+254712345678');
  });
});

