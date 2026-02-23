import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginPage } from './pages/LoginPage';
import { Dashboard } from './pages/Dashboard';
import { Holdings } from './pages/Holdings';
import { Positions } from './pages/Positions';
import { Orders } from './pages/Orders';
import { Funds } from './pages/Funds';
import { Reports } from './pages/Reports';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Stock } from './types';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route 
        path="/" 
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />} 
      />
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout onSelectStock={setSelectedStock} />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard selectedStock={selectedStock} />} />
        <Route path="/holdings" element={<Holdings />} />
        <Route path="/positions" element={<Positions />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/funds" element={<Funds />} />
        <Route path="/reports" element={<Reports />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
