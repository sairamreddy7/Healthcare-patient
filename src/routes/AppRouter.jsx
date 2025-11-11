import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import LoginPage from '../pages/LoginPage';
import SignUpPage from '../pages/SignUpPage';

import PatientLayout from '../components/PatientLayout';
import PatientDashboard from '../pages/PatientDashboard';
import PatientAppointments from '../pages/PatientAppointments';
import PatientMedications from '../pages/PatientMedications';
import PatientTestResults from '../pages/PatientTestResults';
import PatientMessages from '../pages/PatientMessages';
import PatientBillings from '../pages/PatientBillings';
import PatientSettings from '../pages/PatientSettings';

import ClinicianLayout from '../components/ClinicianLayout';
import ClinicianDashboard from '../pages/ClinicianDashboard';
import ClinicianAppointments from '../pages/ClinicianAppointments';
import ClinicianRecords from '../pages/ClinicianRecords';
import ClinicianPatients from '../pages/ClinicianPatients';
import ClinicianSettings from '../pages/ClinicianSettings';
import ClinicianMessages from '../pages/ClinicianMessages';

import AdminLayout from '../components/AdminLayout';
import AdminDashboard from '../pages/AdminDashboard';
import AdminSettings from '../pages/AdminSettings';
import AdminLogs from '../pages/AdminLogs';
import AdminAccountSettings from '../pages/AdminAccountSettings';
import AdminUserManagement from '../pages/AdminUserManagement';
import AdminReports from '../pages/AdminReports';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" />;
  }
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" />;
  }
  return children;
};

const AppRouter = () => {
  const { user } = useAuth();

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              {user ? <Navigate to={`/${user.role}/dashboard`} /> : <Navigate to="/login" />}
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient"
          element={
            <ProtectedRoute allowedRoles={['patient']}>
              <PatientLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<PatientDashboard />} />
          <Route path="appointments" element={<PatientAppointments />} />
          <Route path="medications" element={<PatientMedications />} />
          <Route path="results" element={<PatientTestResults />} />
          <Route path="messages" element={<PatientMessages />} />
          <Route path="billing" element={<PatientBillings />} />
          <Route path="settings" element={<PatientSettings />} />
        </Route>
        <Route
          path="/clinician"
          element={
            <ProtectedRoute allowedRoles={['clinician']}>
              <ClinicianLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<ClinicianDashboard />} />
          <Route path="appointments" element={<ClinicianAppointments />} />
          <Route path="records" element={<ClinicianRecords />} />
          <Route path="patients" element={<ClinicianPatients />} />
          <Route path="settings" element={<ClinicianSettings />} />
          <Route path="messages" element={<ClinicianMessages />} />
        </Route>
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="logs" element={<AdminLogs />} />
          <Route path="account" element={<AdminAccountSettings />} />
          <Route path="users" element={<AdminUserManagement />} />
          <Route path="reports" element={<AdminReports />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default AppRouter;
