import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '../components/Header';
import { Sidebar } from '../components/Sidebar';
import { Watchlist } from '../components/Watchlist';
import { Stock } from '../types';

interface DashboardLayoutProps {
  onSelectStock: (stock: Stock) => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ onSelectStock }) => {
  const showWatchlist = true;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Sidebar />
      <main className={`pt-14 ${showWatchlist ? 'ml-16 md:ml-56 mr-80' : 'ml-16 md:ml-56'}`}>
        <Outlet />
      </main>
      {showWatchlist && <Watchlist onSelectStock={onSelectStock} />}
    </div>
  );
};
