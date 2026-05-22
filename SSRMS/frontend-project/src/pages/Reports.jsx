import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';

const GRADE_COLORS = { A: 'text-green-700 bg-green-50', B: 'text-blue-700 bg-blue-50', C: 'text-yellow-700 bg-yellow-50', D: 'text-orange-700 bg-orange-50', F: 'text-red-700 bg-red-50' };
const REMARKS = { A: 'Distinction', B: 'Merit', C: 'Pass', D: 'Weak Pass', F: 'Fail' };

export default function Reports() {
  const [data, setData] = useState([]);
  const [term, setTerm] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchReport = async () => {
    setLoading(true);
    try {
      const res = await api.get('/reports/monthly', { params: term ? { term } : {} });
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReport(); }, []);

  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-serif text-navy text-2xl font-bold">Monthly Student Results Report</h1>
          <div className="flex gap-3 items-center">
            <select className="input-field w-40" value={term} onChange={e => setTerm(e.target.value)}>
              <option value="">All Terms</option>
              <option>Term 1</option>
              <option>Term 2</option>
              <option>Term 3</option>
            </select>
            <button onClick={fetchReport} className="btn-navy px-6 py-2 text-sm tracking-wider uppercase">
              {loading ? 'Loading...' : 'Generate'}
            </button>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Students', value: data.length },
            { label: 'Distinctions (A)', value: data.filter(r => r.grade === 'A').length },
            { label: 'Passed (B+C)', value: data.filter(r => ['B','C'].includes(r.grade)).length },
            { label: 'Failed (F)', value: data.filter(r => r.grade === 'F').length },
          ].map(card => (
            <div key={card.label} className="bg-white border border-[#ddd6c4] rounded-lg p-4">
              <p className="text-xs text-[#7a6e5a] uppercase tracking-wider mb-1">{card.label}</p>
              <p className="text-3xl font-serif font-bold text-navy">{card.value}</p>
            </div>
          ))}
        </div>

        {/* Report table */}
        <div className="form-card overflow-x-auto">
          <div className="flex items-center justify-between mb-4 border-b border-[#ede8dc] pb-3">
            <h2 className="font-serif text-navy text-lg font-semibold">Results by Rank</h2>
            <span className="text-xs text-[#7a6e5a]">{term || 'All Terms'}</span>
          </div>
          <table className="w-full">
            <thead>
              <tr>
                {['Rank','First Name','Last Name','Class','Total Marks','Percentage','Grade','Remarks'].map(h => (
                  <th key={h} className="table-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((r, i) => (
                <tr key={i} className={`hover:bg-ivory/50 ${r.rank_position === 1 ? 'bg-amber-50/40' : ''}`}>
                  <td className="table-td">
                    <span className={`font-bold text-sm ${r.rank_position <= 3 ? 'text-gold' : 'text-navy'}`}>
                      {r.rank_position === 1 ? '🥇' : r.rank_position === 2 ? '🥈' : r.rank_position === 3 ? '🥉' : `#${r.rank_position}`}
                    </span>
                  </td>
                  <td className="table-td font-medium">{r.firstName}</td>
                  <td className="table-td font-medium">{r.lastName}</td>
                  <td className="table-td">{r.className}</td>
                  <td className="table-td font-semibold">{parseFloat(r.totalMarks).toFixed(1)}</td>
                  <td className="table-td">{parseFloat(r.percentage).toFixed(1)}%</td>
                  <td className="table-td">
                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${GRADE_COLORS[r.grade] || ''}`}>{r.grade}</span>
                  </td>
                  <td className="table-td text-[#7a6e5a]">{REMARKS[r.grade]}</td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr><td colSpan="8" className="table-td text-center text-[#7a6e5a] py-10">No report data. Add results first then generate.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
