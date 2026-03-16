import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';
import Home from './pages/Home';
import Login from './pages/Login';
import Admission from './pages/Admission';
import Fees from './pages/Fees';
import AdminDashboard from './pages/AdminDashboard';
import AIPrediction from './pages/AIPrediction';

function App() {
  return (
    <Router>
      <Routes>
        {/* Main Website Routes */}
        <Route path="/" element={<MainLayout><Home /></MainLayout>} />
        <Route path="/login" element={<MainLayout><Login /></MainLayout>} />
        <Route path="/admission" element={<MainLayout><Admission /></MainLayout>} />
        <Route path="/prediction" element={<MainLayout><AIPrediction /></MainLayout>} />
        <Route path="/fees" element={<MainLayout><Fees /></MainLayout>} />

        {/* Admin Dashboard Routes */}
        <Route path="/admin" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
        <Route path="/admin/admissions" element={<AdminLayout><div className="card p-10 text-center">Admissions Management - Coming Soon</div></AdminLayout>} />
        <Route path="/admin/courses" element={<AdminLayout><div className="card p-10 text-center">Courses Management - Coming Soon</div></AdminLayout>} />
        <Route path="/admin/fees" element={<AdminLayout><div className="card p-10 text-center">Fees Management - Coming Soon</div></AdminLayout>} />
        <Route path="/admin/reports" element={<AdminLayout><div className="card p-10 text-center">Reports & Analytics - Coming Soon</div></AdminLayout>} />
        <Route path="/admin/analytics" element={<AdminLayout><div className="card p-10 text-center">Deep Analytics - Coming Soon</div></AdminLayout>} />

        {/* Catch All */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
