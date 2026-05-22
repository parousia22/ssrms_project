import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';

export default function Student() {
  const [form, setForm] = useState({ firstName: '', lastName: '', gender: '', dateOfBirth: '', classCode: '' });
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [msg, setMsg] = useState({ text: '', type: '' });

  useEffect(() => {
    fetchStudents();
    api.get('/classes').then(r => setClasses(r.data));
  }, []);

  const fetchStudents = () => api.get('/students').then(r => setStudents(r.data));

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await api.post('/students', form);
      setMsg({ text: 'Student added successfully!', type: 'success' });
      setForm({ firstName: '', lastName: '', gender: '', dateOfBirth: '', classCode: '' });
      fetchStudents();
    } catch (err) {
      setMsg({ text: err.response?.data?.message || 'Error adding student', type: 'error' });
    }
    setTimeout(() => setMsg({ text: '', type: '' }), 3000);
  };

  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="font-serif text-navy text-2xl font-bold mb-6">Student Management</h1>

        {/* Form */}
        <div className="form-card mb-8">
          <h2 className="font-serif text-navy text-lg font-semibold mb-4 border-b border-[#ede8dc] pb-3">Add New Student</h2>

          {msg.text && (
            <div className={`rounded px-4 py-3 text-sm mb-4 ${msg.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-700'}`}>
              {msg.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label-field">First Name</label>
              <input name="firstName" className="input-field" value={form.firstName} onChange={handleChange} required />
            </div>
            <div>
              <label className="label-field">Last Name</label>
              <input name="lastName" className="input-field" value={form.lastName} onChange={handleChange} required />
            </div>
            <div>
              <label className="label-field">Gender</label>
              <select name="gender" className="input-field" value={form.gender} onChange={handleChange} required>
                <option value="">Select gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>
            <div>
              <label className="label-field">Date of Birth</label>
              <input type="date" name="dateOfBirth" className="input-field" value={form.dateOfBirth} onChange={handleChange} required />
            </div>
            <div className="md:col-span-2">
              <label className="label-field">Class</label>
              <select name="classCode" className="input-field" value={form.classCode} onChange={handleChange} required>
                <option value="">Select class</option>
                {classes.map(c => (
                  <option key={c.classCode} value={c.classCode}>{c.className} ({c.classCode})</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <button type="submit" className="btn-navy px-8 py-2.5 tracking-wider text-sm uppercase">Add Student</button>
            </div>
          </form>
        </div>

        {/* Table */}
        <div className="form-card overflow-x-auto">
          <h2 className="font-serif text-navy text-lg font-semibold mb-4 border-b border-[#ede8dc] pb-3">All Students ({students.length})</h2>
          <table className="w-full">
            <thead>
              <tr>
                {['ID', 'First Name', 'Last Name', 'Gender', 'Date of Birth', 'Class'].map(h => (
                  <th key={h} className="table-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map(s => (
                <tr key={s.studentID} className="hover:bg-ivory/50 transition-colors">
                  <td className="table-td font-semibold text-gold">{s.studentID}</td>
                  <td className="table-td">{s.firstName}</td>
                  <td className="table-td">{s.lastName}</td>
                  <td className="table-td">{s.gender}</td>
                  <td className="table-td">{s.dateOfBirth?.split('T')[0]}</td>
                  <td className="table-td">{s.className}</td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr><td colSpan="6" className="table-td text-center text-[#7a6e5a] py-8">No students found. Add one above.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
