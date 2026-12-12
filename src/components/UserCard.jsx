import { Link } from 'react-router-dom';

function getInitials(name) {
  return String(name || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function UserCard({ user }) {
  return (
    <Link to={`/items/${user.id}`} className="user-card">
      <div className="user-card__header">
        <div className="avatar" aria-hidden="true">
          {getInitials(user.name)}
        </div>
        <div className="user-card__identity">
          <h2 className="user-card__name">{user.name}</h2>
          <p className="user-card__username">@{user.username}</p>
        </div>
      </div>

      <dl className="user-card__meta">
        <div>
          <dt>Email</dt>
          <dd>{user.email}</dd>
        </div>
        <div>
          <dt>Company</dt>
          <dd>{user.company?.name || '—'}</dd>
        </div>
        <div>
          <dt>City</dt>
          <dd>{user.address?.city || '—'}</dd>
        </div>
      </dl>

      <span className="user-card__cta">View details &rarr;</span>
    </Link>
  );
}

