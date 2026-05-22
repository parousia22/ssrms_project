import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ firstname: '', lastname: '', username: '', gender: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    if (!form.gender) { setError('Please select your gender'); return; }
    if (form.password !== form.confirm) { setError('Passwords do not match'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }

    setLoading(true);
    try {
      await register({ firstname: form.firstname, lastname: form.lastname, username: form.username, gender: form.gender, password: form.password });
      setSuccess('Account created! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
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
          <h2 className="font-serif text-navy text-3xl font-bold mb-1">Create Account</h2>
          <p className="text-[#7a6e5a] text-sm mb-6">Register as an SSRMS staff member</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded px-4 py-3 text-sm mb-4">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 rounded px-4 py-3 text-sm mb-4">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label-field">First Name</label>
                <input name="firstname" className="input-field" placeholder="First" value={form.firstname} onChange={handleChange} required />
              </div>
              <div>
                <label className="label-field">Last Name</label>
                <input name="lastname" className="input-field" placeholder="Last" value={form.lastname} onChange={handleChange} required />
              </div>
            </div>

            <div>
              <label className="label-field">Username</label>
              <input name="username" className="input-field" placeholder="Choose a username" value={form.username} onChange={handleChange} required />
            </div>

            <div>
              <label className="label-field">Gender</label>
              <div className="flex gap-2">
                {['Male', 'Female'].map(g => (
                  <button type="button" key={g}
                    onClick={() => setForm({ ...form, gender: g })}
                    className={`flex-1 py-2 text-sm rounded border transition-colors font-medium ${
                      form.gender === g
                        ? 'bg-navy text-gold border-navy'
                        : 'bg-white text-[#7a6e5a] border-[#ccc5b0] hover:border-navy'
                    }`}
                  >
                    {g === 'Male' ? '♂' : '♀'} {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label-field">Password</label>
              <input name="password" type="password" className="input-field" placeholder="Min 6 characters" value={form.password} onChange={handleChange} required />
            </div>

            <div>
              <label className="label-field">Confirm Password</label>
              <input name="confirm" type="password" className="input-field" placeholder="Repeat password" value={form.confirm} onChange={handleChange} required />
            </div>

            <button type="submit" disabled={loading} className="btn-navy w-full py-3 tracking-widest text-sm uppercase mt-2">
              {loading ? 'Creating...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-[#7a6e5a] mt-5">
            Already registered?{' '}
            <Link to="/login" className="text-navy font-semibold underline decoration-gold">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
