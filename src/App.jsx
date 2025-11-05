import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import LoginNew from './pages/LoginNew';
import RegisterNew from './RegisterNew';
import DashNewBoard from './pages/DashNewBoard';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginNew />} />
      <Route path="/register" element={<RegisterNew />} />
      <Route path="/dashboard" element={<DashNewBoard />} />
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;