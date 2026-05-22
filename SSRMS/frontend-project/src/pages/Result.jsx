import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';

const GRADE_COLORS = { A: 'text-green-700 bg-green-50', B: 'text-blue-700 bg-blue-50', C: 'text-yellow-700 bg-yellow-50', D: 'text-orange-700 bg-orange-50', F: 'text-red-700 bg-red-50' };

const empty = { mathsMark: '', scienceMark: '', englishMark: '', kinyarwandaMark: '', socialsMark: '', term: '', studentID: '', classCode: '' };

export default function Result() {
  const [form, setForm] = useState(empty);
  const [results, setResults] = useState([]);
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState({ text: '', type: '' });

  useEffect(() => {
    fetchResults();
    api.get('/students').then(r => setStudents(r.data));
    api.get('/classes').then(r => setClasses(r.data));
  }, []);

  const fetchResults = () => api.get('/results').then(r => setResults(r.data));

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/results/${editing}`, form);
        setMsg({ text: 'Result updated!', type: 'success' });
        setEditing(null);
      } else {
        await api.post('/results', form);
        setMsg({ text: 'Result added!', type: 'success' });
      }
      setForm(empty);
      fetchResults();
    } catch (err) {
      setMsg({ text: err.response?.data?.message || 'Error', type: 'error' });
    }
    setTimeout(() => setMsg({ text: '', type: '' }), 3000);
  };

  const handleEdit = r => {
    setEditing(r.resultID);
    setForm({ mathsMark: r.mathsMark, scienceMark: r.scienceMark, englishMark: r.englishMark, kinyarwandaMark: r.kinyarwandaMark, socialsMark: r.socialsMark, term: r.term, studentID: r.studentID, classCode: r.classCode });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete this result?')) return;
    try {
      await api.delete(`/results/${id}`);
      setMsg({ text: 'Result deleted', type: 'success' });
      fetchResults();
    } catch {
      setMsg({ text: 'Error deleting', type: 'error' });
    }
    setTimeout(() => setMsg({ text: '', type: '' }), 3000);
  };

  const cancelEdit = () => { setEditing(null); setForm(empty); };

  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="font-serif text-navy text-2xl font-bold mb-6">Result Management</h1>

        {/* Form */}
        <div className="form-card mb-8">
          <h2 className="font-serif text-navy text-lg font-semibold mb-4 border-b border-[#ede8dc] pb-3">
            {editing ? `Edit Result #${editing}` : 'Add New Result'}
          </h2>

          {msg.text && (
            <div className={`rounded px-4 py-3 text-sm mb-4 ${msg.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-700'}`}>
              {msg.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['mathsMark','scienceMark','englishMark','kinyarwandaMark','socialsMark'].map(field => (
              <div key={field}>
                <label className="label-field">{field.replace('Mark','').replace('kinyarwanda','Kinyarwanda').replace('socials','Socials')} Mark</label>
                <input type="number" name={field} min="0" max="100" step="0.5" className="input-field" value={form[field]} onChange={handleChange} required />
              </div>
            ))}
            <div>
              <label className="label-field">Term</label>
              <select name="term" className="input-field" value={form.term} onChange={handleChange} required>
                <option value="">Select term</option>
                <option>Term 1</option>
                <option>Term 2</option>
                <option>Term 3</option>
              </select>
            </div>
            <div>
              <label className="label-field">Student</label>
              <select name="studentID" className="input-field" value={form.studentID} onChange={handleChange} required>
                <option value="">Select student</option>
                {students.map(s => <option key={s.studentID} value={s.studentID}>{s.firstName} {s.lastName}</option>)}
              </select>
            </div>
            <div>
              <label className="label-field">Class</label>
              <select name="classCode" className="input-field" value={form.classCode} onChange={handleChange} required>
                <option value="">Select class</option>
                {classes.map(c => <option key={c.classCode} value={c.classCode}>{c.className}</option>)}
              </select>
            </div>
            <div className="md:col-span-3 flex gap-3">
              <button type="submit" className="btn-navy px-8 py-2.5 tracking-wider text-sm uppercase">{editing ? 'Update Result' : 'Add Result'}</button>
              {editing && <button type="button" onClick={cancelEdit} className="btn-gold px-6 py-2.5 text-sm">Cancel</button>}
            </div>
          </form>
        </div>

        {/* Table */}
        <div className="form-card overflow-x-auto">
          <h2 className="font-serif text-navy text-lg font-semibold mb-4 border-b border-[#ede8dc] pb-3">All Results ({results.length})</h2>
          <table className="w-full">
            <thead>
              <tr>
                {['ID','Student','Class','Maths','Science','English','Kinyarwanda','Socials','Term','Total','%','Grade','Actions'].map(h => (
                  <th key={h} className="table-th whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.map(r => (
                <tr key={r.resultID} className="hover:bg-ivory/50">
                  <td className="table-td font-semibold text-gold">{r.resultID}</td>
                  <td className="table-td whitespace-nowrap">{r.firstName} {r.lastName}</td>
                  <td className="table-td">{r.className}</td>
                  <td className="table-td">{r.mathsMark}</td>
                  <td className="table-td">{r.scienceMark}</td>
                  <td className="table-td">{r.englishMark}</td>
                  <td className="table-td">{r.kinyarwandaMark}</td>
                  <td className="table-td">{r.socialsMark}</td>
                  <td className="table-td">{r.term}</td>
                  <td className="table-td font-semibold">{parseFloat(r.totalMarks).toFixed(1)}</td>
                  <td className="table-td">{parseFloat(r.percentage).toFixed(1)}%</td>
                  <td className="table-td">
                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${GRADE_COLORS[r.grade] || ''}`}>{r.grade}</span>
                  </td>
                  <td className="table-td">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(r)} className="text-xs px-3 py-1 bg-navy text-gold rounded hover:bg-[#1a3a5c]">Edit</button>
                      <button onClick={() => handleDelete(r.resultID)} className="text-xs px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700">Del</button>
                    </div>
                  </td>
                </tr>
              ))}
              {results.length === 0 && (
                <tr><td colSpan="13" className="table-td text-center text-[#7a6e5a] py-8">No results yet. Add one above.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
