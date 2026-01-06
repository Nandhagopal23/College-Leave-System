import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import FacultyDashboard from './pages/FacultyDashboard';
import ApplyLeave from './pages/ApplyLeave';
import './App.css';

// Simple layout wrapper for consistency (logo etc can go here if global)
const Layout = ({ children }) => {
  return (
    <div className="layout-container" style={{ minHeight: '100vh', paddingTop: '2rem' }}>
      {children}
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/faculty" element={<FacultyDashboard />} />
          <Route path="/apply" element={<ApplyLeave />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
