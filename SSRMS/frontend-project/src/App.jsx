import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login    from './pages/Login';
import Register from './pages/Register';
import Student  from './pages/Student';
import Class    from './pages/Class';
import Result   from './pages/Result';
import Reports  from './pages/Reports';

function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center min-h-screen bg-ivory"><p className="text-navy font-serif text-lg">Loading...</p></div>;
  return user ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/students" element={<PrivateRoute><Student /></PrivateRoute>} />
          <Route path="/classes"  element={<PrivateRoute><Class /></PrivateRoute>} />
          <Route path="/results"  element={<PrivateRoute><Result /></PrivateRoute>} />
          <Route path="/reports"  element={<PrivateRoute><Reports /></PrivateRoute>} />
          <Route path="*"         element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
