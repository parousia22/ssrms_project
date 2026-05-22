import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { path: '/students', label: 'Student' },
  { path: '/classes',  label: 'Class'   },
  { path: '/results',  label: 'Result'  },
  { path: '/reports',  label: 'Reports' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="bg-navy shadow-md">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center">
            <span className="text-navy font-bold text-xs font-serif">SS</span>
          </div>
          <span className="text-gold font-serif font-bold text-lg tracking-wide">SSRMS</span>
        </div>

        <div className="flex items-center gap-1">
          {links.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-2 text-sm font-semibold rounded transition-colors tracking-wide ${
                location.pathname.startsWith(link.path)
                  ? 'bg-gold text-navy'
                  : 'text-[#c8bfa8] hover:text-gold hover:bg-white/5'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[#c8bfa8] text-sm">
            Welcome, <span className="text-gold font-semibold">{user?.firstname}</span>
          </span>
          <button
            onClick={handleLogout}
            className="px-4 py-1.5 border border-gold/40 text-gold text-sm rounded hover:bg-gold hover:text-navy transition-colors font-semibold"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
