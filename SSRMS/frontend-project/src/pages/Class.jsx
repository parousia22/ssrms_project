import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';

export default function Class() {
  const [form, setForm] = useState({ classCode: '', className: '', classTeacher: '', academicYear: '' });
  const [classes, setClasses] = useState([]);
  const [msg, setMsg] = useState({ text: '', type: '' });

  useEffect(() => { fetchClasses(); }, []);

  const fetchClasses = () => api.get('/classes').then(r => setClasses(r.data));

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await api.post('/classes', form);
      setMsg({ text: 'Class added successfully!', type: 'success' });
      setForm({ classCode: '', className: '', classTeacher: '', academicYear: '' });
      fetchClasses();
    } catch (err) {
      setMsg({ text: err.response?.data?.message || 'Error adding class', type: 'error' });
    }
    setTimeout(() => setMsg({ text: '', type: '' }), 3000);
  };

  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="font-serif text-navy text-2xl font-bold mb-6">Class Management</h1>

        <div className="form-card mb-8">
          <h2 className="font-serif text-navy text-lg font-semibold mb-4 border-b border-[#ede8dc] pb-3">Add New Class</h2>

          {msg.text && (
            <div className={`rounded px-4 py-3 text-sm mb-4 ${msg.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-700'}`}>
              {msg.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label-field">Class Code</label>
              <input name="classCode" className="input-field" placeholder="e.g. S1A" value={form.classCode} onChange={handleChange} required />
            </div>
            <div>
              <label className="label-field">Class Name</label>
              <input name="className" className="input-field" placeholder="e.g. Senior One A" value={form.className} onChange={handleChange} required />
            </div>
            <div>
              <label className="label-field">Class Teacher</label>
              <input name="classTeacher" className="input-field" placeholder="Teacher full name" value={form.classTeacher} onChange={handleChange} required />
            </div>
            <div>
              <label className="label-field">Academic Year</label>
              <input name="academicYear" className="input-field" placeholder="e.g. 2024-2025" value={form.academicYear} onChange={handleChange} required />
            </div>
            <div className="md:col-span-2">
              <button type="submit" className="btn-navy px-8 py-2.5 tracking-wider text-sm uppercase">Add Class</button>
            </div>
          </form>
        </div>

        <div className="form-card overflow-x-auto">
          <h2 className="font-serif text-navy text-lg font-semibold mb-4 border-b border-[#ede8dc] pb-3">All Classes ({classes.length})</h2>
          <table className="w-full">
            <thead>
              <tr>
                {['Code', 'Class Name', 'Teacher', 'Academic Year'].map(h => (
                  <th key={h} className="table-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {classes.map(c => (
                <tr key={c.classCode} className="hover:bg-ivory/50">
                  <td className="table-td font-semibold text-gold">{c.classCode}</td>
                  <td className="table-td">{c.className}</td>
                  <td className="table-td">{c.classTeacher}</td>
                  <td className="table-td">{c.academicYear}</td>
                </tr>
              ))}
              {classes.length === 0 && (
                <tr><td colSpan="4" className="table-td text-center text-[#7a6e5a] py-8">No classes yet. Add one above.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
