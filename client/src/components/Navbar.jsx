import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">🪡</span> StitchTrack
      </Link>
      {user && (
        <div className="nav-right">
          <span className="avatar">{user.name.charAt(0).toUpperCase()}</span>
          <span>{user.name}</span>
          <button className="btn btn-ghost btn-small" onClick={handleLogout}>Log out</button>
        </div>
      )}
    </header>
  );
}