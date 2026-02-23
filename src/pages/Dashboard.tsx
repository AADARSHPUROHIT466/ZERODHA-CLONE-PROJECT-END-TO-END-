import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockHoldings, niftyData, sensexData } from '../data/mockData';
import { TrendingUp, TrendingDown, Briefcase, IndianRupee, PieChart, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Stock } from '../types';
import { OrderModal } from '../components/OrderModal';

interface DashboardProps {
  selectedStock: Stock | null;
}

export const Dashboard: React.FC<DashboardProps> = ({ selectedStock }) => {
  const { user } = useAuth();
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [orderType, setOrderType] = useState<'BUY' | 'SELL'>('BUY');

  const totalInvestment = mockHoldings.reduce((acc, h) => acc + (h.avgPrice * h.quantity), 0);
  const currentValue = mockHoldings.reduce((acc, h) => acc + h.currentValue, 0);
  const totalPnL = currentValue - totalInvestment;
  const totalPnLPercent = (totalPnL / totalInvestment) * 100;
  const dayPnL = mockHoldings.reduce((acc, h) => acc + (h.dayChange * h.quantity), 0);

  const handleBuy = () => {
    setOrderType('BUY');
    setShowOrderModal(true);
  };

  const handleSell = () => {
    setOrderType('SELL');
    setShowOrderModal(true);
  };

  return (
    <div className="p-6">
      {/* Welcome Section */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Hi, {user?.name?.split(' ')[0]}!</h1>
        <p className="text-gray-500 text-sm mt-1">Here's your portfolio overview</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Available Margin</p>
              <p className="text-2xl font-semibold text-gray-800">
                ₹{user?.availableMargin.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
              <IndianRupee className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Portfolio Value</p>
              <p className="text-2xl font-semibold text-gray-800">
                ₹{currentValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center">
              <Briefcase className="text-purple-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Overall P&L</p>
              <p className={`text-2xl font-semibold ${totalPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {totalPnL >= 0 ? '+' : ''}₹{totalPnL.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </p>
              <p className={`text-xs mt-1 flex items-center gap-1 ${totalPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {totalPnL >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {totalPnLPercent.toFixed(2)}%
              </p>
            </div>
            <div className={`w-12 h-12 ${totalPnL >= 0 ? 'bg-green-50' : 'bg-red-50'} rounded-full flex items-center justify-center`}>
              {totalPnL >= 0 ? (
                <TrendingUp className="text-green-600" size={24} />
              ) : (
                <TrendingDown className="text-red-600" size={24} />
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Day's P&L</p>
              <p className={`text-2xl font-semibold ${dayPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {dayPnL >= 0 ? '+' : ''}₹{dayPnL.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center">
              <PieChart className="text-orange-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* NIFTY Chart */}
        <div className="bg-white rounded-lg p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-800">NIFTY 50</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xl font-bold text-gray-800">20,200.45</span>
                <span className="text-sm text-green-600 flex items-center">
                  <ArrowUpRight size={14} />
                  +168.75 (0.85%)
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              {['1D', '1W', '1M', '1Y'].map((period) => (
                <button
                  key={period}
                  className={`px-3 py-1 text-xs rounded ${
                    period === '1D' ? 'bg-[#387ed1] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={niftyData}>
                <defs>
                  <linearGradient id="colorNifty" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9ca3af' }} />
                <YAxis domain={['dataMin - 50', 'dataMax + 50']} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9ca3af' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '12px' }}
                  formatter={(value) => [`₹${Number(value).toLocaleString()}`, 'NIFTY']}
                />
                <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2} fill="url(#colorNifty)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* SENSEX Chart */}
        <div className="bg-white rounded-lg p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-800">SENSEX</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xl font-bold text-gray-800">67,020.15</span>
                <span className="text-sm text-green-600 flex items-center">
                  <ArrowUpRight size={14} />
                  +480.25 (0.72%)
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              {['1D', '1W', '1M', '1Y'].map((period) => (
                <button
                  key={period}
                  className={`px-3 py-1 text-xs rounded ${
                    period === '1D' ? 'bg-[#387ed1] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sensexData}>
                <defs>
                  <linearGradient id="colorSensex" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9ca3af' }} />
                <YAxis domain={['dataMin - 100', 'dataMax + 100']} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9ca3af' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '12px' }}
                  formatter={(value) => [`₹${Number(value).toLocaleString()}`, 'SENSEX']}
                />
                <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} fill="url(#colorSensex)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Selected Stock Details */}
      {selectedStock && (
        <div className="bg-white rounded-lg p-5 border border-gray-200 shadow-sm mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-800">{selectedStock.symbol}</h3>
              <p className="text-sm text-gray-500">{selectedStock.name}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-gray-800">
                ₹{selectedStock.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </p>
              <p className={`text-sm ${selectedStock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {selectedStock.change >= 0 ? '+' : ''}{selectedStock.change.toFixed(2)} ({selectedStock.changePercent.toFixed(2)}%)
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-4 gap-4 mb-4">
            <div>
              <p className="text-xs text-gray-500">Open</p>
              <p className="font-medium">₹{selectedStock.open.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">High</p>
              <p className="font-medium text-green-600">₹{selectedStock.high.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Low</p>
              <p className="font-medium text-red-600">₹{selectedStock.low.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Prev Close</p>
              <p className="font-medium">₹{selectedStock.prevClose.toFixed(2)}</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={handleBuy}
              className="flex-1 py-2.5 bg-[#2196f3] hover:bg-[#1976d2] text-white font-medium rounded transition-colors"
            >
              BUY
            </button>
            <button 
              onClick={handleSell}
              className="flex-1 py-2.5 bg-[#f44336] hover:bg-[#d32f2f] text-white font-medium rounded transition-colors"
            >
              SELL
            </button>
          </div>
        </div>
      )}

      {/* Holdings Preview */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-800">Holdings ({mockHoldings.length})</h3>
          <a href="/holdings" className="text-sm text-[#387ed1] hover:underline">View All</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Qty</th>
                <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Avg Price</th>
                <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">LTP</th>
                <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">P&L</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {mockHoldings.slice(0, 5).map((holding) => (
                <tr key={holding.symbol} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800">{holding.symbol}</p>
                    <p className="text-xs text-gray-500">{holding.name}</p>
                  </td>
                  <td className="px-5 py-4 text-right text-sm">{holding.quantity}</td>
                  <td className="px-5 py-4 text-right text-sm">₹{holding.avgPrice.toFixed(2)}</td>
                  <td className="px-5 py-4 text-right text-sm">₹{holding.ltp.toFixed(2)}</td>
                  <td className="px-5 py-4 text-right">
                    <p className={`text-sm font-medium ${holding.pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {holding.pnl >= 0 ? '+' : ''}₹{holding.pnl.toFixed(2)}
                    </p>
                    <p className={`text-xs ${holding.pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      ({holding.pnlPercent >= 0 ? '+' : ''}{holding.pnlPercent.toFixed(2)}%)
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Modal */}
      {showOrderModal && selectedStock && (
        <OrderModal
          stock={selectedStock}
          type={orderType}
          onClose={() => setShowOrderModal(false)}
        />
      )}
    </div>
  );
};
