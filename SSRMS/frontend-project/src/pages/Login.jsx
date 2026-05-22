import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.username, form.password);
      navigate('/students');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden md:flex w-2/5 bg-navy flex-col items-center justify-center px-10">
        <div className="w-20 h-24 mb-6">
          <svg viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 2L74 16V46C74 64 58 80 40 88C22 80 6 64 6 46V16L40 2Z" fill="#122944" stroke="#C4A148" strokeWidth="2"/>
            <text x="40" y="55" textAnchor="middle" fill="#C4A148" fontFamily="serif" fontSize="24" fontWeight="bold">S</text>
          </svg>
        </div>
        <p className="text-gold text-xs tracking-widest uppercase mb-2">Groupe Scolaire Kamonyi</p>
        <div className="w-12 h-0.5 bg-gold mb-4" />
        <h1 className="text-gold font-serif text-4xl font-bold tracking-widest mb-2">SSRMS</h1>
        <p className="text-white font-serif text-xl text-center leading-snug">
          School Student Results<br />Management System
        </p>
        <p className="text-white/40 text-xs mt-6 text-center tracking-wide leading-relaxed">
          Southern Province · Rwanda<br />Academic Excellence
        </p>
      </div>

      {/* Right panel */}
      <div className="flex-1 bg-ivory flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-sm">
          <h2 className="font-serif text-navy text-3xl font-bold mb-1">Welcome Back</h2>
          <p className="text-[#7a6e5a] text-sm mb-8">Sign in to your SSRMS account</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded px-4 py-3 text-sm mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label-field">Username</label>
              <input name="username" className="input-field" placeholder="Enter username" value={form.username} onChange={handleChange} required />
            </div>
            <div>
              <label className="label-field">Password</label>
              <input name="password" type="password" className="input-field" placeholder="Enter password" value={form.password} onChange={handleChange} required />
            </div>
            <button type="submit" disabled={loading} className="btn-navy w-full py-3 tracking-widest text-sm uppercase">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-sm text-[#7a6e5a] mt-6">
            No account?{' '}
            <Link to="/register" className="text-navy font-semibold underline decoration-gold">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
