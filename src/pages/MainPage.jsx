import { useCallback, useEffect, useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import UserCard from '../components/UserCard';
import { ErrorState, LoadingState } from '../components/StateFeedback';
import { fetchUsers } from '../services/api';

function matchesQuery(user, query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;

  const searchableFields = [
    user.name,
    user.username,
    user.email,
    user.company?.name,
    user.address?.city,
  ];

  return searchableFields.some(
    (field) => typeof field === 'string' && field.toLowerCase().includes(normalized)
  );
}

export default function MainPage() {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadUsers = useCallback(async (signal) => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchUsers({ signal });
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Unable to load members right now.');
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadUsers(controller.signal);
    return () => controller.abort();
  }, [loadUsers]);

  const filteredUsers = useMemo(
    () => users.filter((user) => matchesQuery(user, searchQuery)),
    [users, searchQuery]
  );

  return (
    <div className="app-shell">
      <Navbar />

      <main className="page-container">
        <section className="page-header">
          <div>
            <h1 className="page-header__title">Member Directory</h1>
            <p className="page-header__subtitle">
              Browse profiles fetched from JSONPlaceholder and select any member for full details.
            </p>
          </div>
        </section>

        {loading && <LoadingState message="Fetching directory members..." />}

        {!loading && error && (
          <ErrorState
            title="Could not load members"
            message={error}
            onRetry={() => loadUsers()}
          />
        )}

        {!loading && !error && (
          <>
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onClear={() => setSearchQuery('')}
              totalCount={users.length}
              filteredCount={filteredUsers.length}
            />

            {filteredUsers.length === 0 ? (
              <div className="state-box">
                <h2 className="state-box__title">No matching members</h2>
                <p className="state-box__text">
                  No results found for &ldquo;{searchQuery}&rdquo;. Try another search term.
                </p>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => setSearchQuery('')}
                >
                  Reset search
                </button>
              </div>
            ) : (
              <div className="cards-grid" data-testid="user-list">
                {filteredUsers.map((user) => (
                  <UserCard key={user.id} user={user} />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

