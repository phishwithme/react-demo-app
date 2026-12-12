import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="brand-mark">
          <span className="brand-mark__badge">youbloom</span>
          <span className="brand-mark__subtitle">Directory</span>
        </Link>

        <div className="navbar__actions">
          {user?.phone && (
            <span className="navbar__user" title="Signed-in phone number">
              {user.phone}
            </span>
          )}
          <button
            type="button"
            className="btn btn--ghost"
            onClick={handleLogout}
          >
            Log out
          </button>
        </div>
      </div>
    </header>
  );
}

