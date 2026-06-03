import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isOfficerOrAdmin = user && (user.role === 'placement_officer' || user.role === 'admin');

  return (
    <nav className="navbar">
      <Link className="brand" to="/dashboard">Assessment Dashboard</Link>
      {isAuthenticated && (
        <div className="navlinks">
          <Link to="/dashboard">Dashboard</Link>
          {isOfficerOrAdmin && (
            <>
              <Link to="/placement/students">Students</Link>
              <Link to="/placement/companies">Companies</Link>
              <Link to="/placement/drives">Drives</Link>
              <Link to="/placement/applications">Applications</Link>
              <Link to="/placement/rounds">Rounds</Link>
              <Link to="/reports">Reports</Link>
            </>
          )}
          <button data-testid="logout-btn" type="button" onClick={handleLogout}>Logout</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
