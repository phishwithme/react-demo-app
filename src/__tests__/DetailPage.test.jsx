import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import DetailPage from '../pages/DetailPage';
import * as api from '../services/api';

jest.mock('../services/api');

describe('DetailPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    window.localStorage.setItem(
      'youbloom_demo_auth',
      JSON.stringify({ phone: '+254712345678' })
    );
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  test('displays user details, posts, and a back link to Main Page', async () => {
    api.fetchUserById.mockResolvedValueOnce({
      id: 1,
      name: 'Leanne Graham',
      username: 'Bret',
      email: 'Sincere@april.biz',
      phone: '1-770-736-8031',
      website: 'hildegard.org',
      address: {
        suite: 'Apt. 556',
        street: 'Kulas Light',
        city: 'Gwenborough',
        zipcode: '92998-3874',
      },
      company: {
        name: 'Romaguera-Crona',
        catchPhrase: 'Multi-layered client-server neural-net',
      },
    });

    api.fetchPostsByUserId.mockResolvedValueOnce([
      {
        id: 10,
        title: 'First sample post',
        body: 'Post body content',
      },
    ]);

    render(
      <AuthProvider>
        <MemoryRouter
          initialEntries={['/items/1']}
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          <Routes>
            <Route path="/items/:id" element={<DetailPage />} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Leanne Graham' })).toBeInTheDocument();
    });

    expect(screen.getByText('Sincere@april.biz')).toBeInTheDocument();
    expect(screen.getByText('First sample post')).toBeInTheDocument();

    const backLink = screen.getByRole('link', { name: /back to main page/i });
    expect(backLink).toHaveAttribute('href', '/');
  });
});

