import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import MainPage from '../pages/MainPage';
import * as api from '../services/api';

jest.mock('../services/api');

const MOCK_USERS = [
  {
    id: 1,
    name: 'Leanne Graham',
    username: 'Bret',
    email: 'Sincere@april.biz',
    address: { city: 'Gwenborough' },
    company: { name: 'Romaguera-Crona' },
  },
  {
    id: 2,
    name: 'Ervin Howell',
    username: 'Antonette',
    email: 'Shanna@melissa.tv',
    address: { city: 'Wisokyburgh' },
    company: { name: 'Deckow-Crist' },
  },
];

function renderMainPage() {
  window.localStorage.setItem(
    'youbloom_demo_auth',
    JSON.stringify({ phone: '+254712345678' })
  );

  return render(
    <AuthProvider>
      <MemoryRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <MainPage />
      </MemoryRouter>
    </AuthProvider>
  );
}

describe('MainPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    window.localStorage.clear();
  });

  test('renders fetched users and filters list dynamically as user types', async () => {
    api.fetchUsers.mockResolvedValueOnce(MOCK_USERS);
    const user = userEvent.setup();

    renderMainPage();

    expect(screen.getByRole('status')).toHaveTextContent(/fetching directory members/i);

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    });
    expect(screen.getByText('Ervin Howell')).toBeInTheDocument();

    const searchInput = screen.getByRole('searchbox');
    await user.type(searchInput, 'Ervin');

    expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument();
    expect(screen.getByText('Ervin Howell')).toBeInTheDocument();

    const detailLink = screen.getByRole('link', { name: /ervin howell/i });
    expect(detailLink).toHaveAttribute('href', '/items/2');
  });

  test('shows error state and retries when fetch fails', async () => {
    api.fetchUsers
      .mockRejectedValueOnce(new Error('Network unavailable'))
      .mockResolvedValueOnce(MOCK_USERS);

    const user = userEvent.setup();
    renderMainPage();

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Network unavailable');
    });

    await user.click(screen.getByRole('button', { name: /try again/i }));

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    });
  });
});

