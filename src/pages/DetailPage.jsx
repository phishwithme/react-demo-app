import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { ErrorState, LoadingState } from '../components/StateFeedback';
import { fetchPostsByUserId, fetchUserById } from '../services/api';

export default function DetailPage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDetail = useCallback(
    async (signal) => {
      setLoading(true);
      setError('');

      try {
        const [userData, postsData] = await Promise.all([
          fetchUserById(id, { signal }),
          fetchPostsByUserId(id, { signal }),
        ]);
        setUser(userData);
        setPosts(Array.isArray(postsData) ? postsData : []);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Unable to load member details.');
        }
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [id]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadDetail(controller.signal);
    return () => controller.abort();
  }, [loadDetail]);

  return (
    <div className="app-shell">
      <Navbar />

      <main className="page-container">
        <div className="detail-nav">
          <Link to="/" className="btn btn--secondary">
            &larr; Back to Main Page
          </Link>
        </div>

        {loading && <LoadingState message="Loading member details..." />}

        {!loading && error && (
          <ErrorState
            title="Could not load member details"
            message={error}
            onRetry={() => loadDetail()}
          />
        )}

        {!loading && !error && user && (
          <div className="detail-layout">
            <section className="detail-card" aria-labelledby="detail-name">
              <div className="detail-card__hero">
                <div>
                  <h1 id="detail-name" className="detail-card__name">
                    {user.name}
                  </h1>
                  <p className="detail-card__username">@{user.username}</p>
                </div>
                {user.company?.name && (
                  <span className="pill">{user.company.name}</span>
                )}
              </div>

              <div className="detail-grid">
                <div className="detail-section">
                  <h2 className="detail-section__title">Contact Information</h2>
                  <dl className="detail-list">
                    <div>
                      <dt>Email</dt>
                      <dd>{user.email}</dd>
                    </div>
                    <div>
                      <dt>Phone</dt>
                      <dd>{user.phone}</dd>
                    </div>
                    <div>
                      <dt>Website</dt>
                      <dd>{user.website}</dd>
                    </div>
                  </dl>
                </div>

                <div className="detail-section">
                  <h2 className="detail-section__title">Address &amp; Company</h2>
                  <dl className="detail-list">
                    <div>
                      <dt>Location</dt>
                      <dd>
                        {[
                          user.address?.suite,
                          user.address?.street,
                          user.address?.city,
                          user.address?.zipcode,
                        ]
                          .filter(Boolean)
                          .join(', ') || '—'}
                      </dd>
                    </div>
                    <div>
                      <dt>Company</dt>
                      <dd>{user.company?.name || '—'}</dd>
                    </div>
                    <div>
                      <dt>Catchphrase</dt>
                      <dd>{user.company?.catchPhrase || '—'}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </section>

            <section className="posts-section" aria-labelledby="posts-heading">
              <h2 id="posts-heading" className="posts-section__title">
                Recent Posts ({posts.length})
              </h2>

              {posts.length === 0 ? (
                <p className="state-box__text">No posts published by this member.</p>
              ) : (
                <div className="posts-list">
                  {posts.map((post) => (
                    <article key={post.id} className="post-card">
                      <h3 className="post-card__title">{post.title}</h3>
                      <p className="post-card__body">{post.body}</p>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

