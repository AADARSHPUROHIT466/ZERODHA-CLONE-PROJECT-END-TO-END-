import React, { useState } from 'react';
import { mockHoldings } from '../data/mockData';
import { TrendingUp, TrendingDown, Download, Search } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#2196f3', '#4caf50', '#ff9800', '#9c27b0', '#f44336', '#00bcd4'];

export const Holdings: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'symbol' | 'pnl' | 'value'>('value');

  const totalInvestment = mockHoldings.reduce((acc, h) => acc + (h.avgPrice * h.quantity), 0);
  const currentValue = mockHoldings.reduce((acc, h) => acc + h.currentValue, 0);
  const totalPnL = currentValue - totalInvestment;
  const totalPnLPercent = (totalPnL / totalInvestment) * 100;
  const dayPnL = mockHoldings.reduce((acc, h) => acc + (h.dayChange * h.quantity), 0);

  const pieData = mockHoldings.map(h => ({
    name: h.symbol,
    value: h.currentValue
  }));

  const filteredHoldings = mockHoldings
    .filter(h => 
      h.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'symbol') return a.symbol.localeCompare(b.symbol);
      if (sortBy === 'pnl') return b.pnl - a.pnl;
      return b.currentValue - a.currentValue;
    });

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Holdings</h1>
          <p className="text-gray-500 text-sm mt-1">{mockHoldings.length} stocks in your portfolio</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50 transition-colors">
          <Download size={16} />
          Download
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <p className="text-sm text-gray-500 mb-1">Total Investment</p>
          <p className="text-xl font-semibold text-gray-800">
            ₹{totalInvestment.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <p className="text-sm text-gray-500 mb-1">Current Value</p>
          <p className="text-xl font-semibold text-gray-800">
            ₹{currentValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <p className="text-sm text-gray-500 mb-1">Total P&L</p>
          <div className="flex items-center gap-2">
            <p className={`text-xl font-semibold ${totalPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {totalPnL >= 0 ? '+' : ''}₹{totalPnL.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </p>
            <span className={`text-sm ${totalPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              ({totalPnLPercent >= 0 ? '+' : ''}{totalPnLPercent.toFixed(2)}%)
            </span>
          </div>
        </div>
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <p className="text-sm text-gray-500 mb-1">Day's P&L</p>
          <div className="flex items-center gap-2">
            <p className={`text-xl font-semibold ${dayPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {dayPnL >= 0 ? '+' : ''}₹{dayPnL.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </p>
            {dayPnL >= 0 ? (
              <TrendingUp size={20} className="text-green-600" />
            ) : (
              <TrendingDown size={20} className="text-red-600" />
            )}
          </div>
        </div>
      </div>

      {/* Portfolio Distribution & Holdings Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pie Chart */}
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-4">Portfolio Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pieData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Value']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {pieData.slice(0, 5).map((item, index) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="text-gray-600">{item.name}</span>
                </div>
                <span className="font-medium">₹{item.value.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Holdings Table */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200">
          {/* Table Header */}
          <div className="px-5 py-4 border-b border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search holdings..."
                className="pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#387ed1] focus:border-[#387ed1]"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="text-sm border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#387ed1]"
              >
                <option value="value">Value</option>
                <option value="pnl">P&L</option>
                <option value="symbol">Symbol</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Qty</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Avg Price</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">LTP</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Current Value</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">P&L</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Day Change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredHoldings.map((holding) => (
                  <tr key={holding.symbol} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-800">{holding.symbol}</p>
                      <p className="text-xs text-gray-500">{holding.name}</p>
                    </td>
                    <td className="px-5 py-4 text-right text-sm">{holding.quantity}</td>
                    <td className="px-5 py-4 text-right text-sm">₹{holding.avgPrice.toFixed(2)}</td>
                    <td className="px-5 py-4 text-right text-sm font-medium">₹{holding.ltp.toFixed(2)}</td>
                    <td className="px-5 py-4 text-right text-sm font-medium">
                      ₹{holding.currentValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <p className={`text-sm font-medium ${holding.pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {holding.pnl >= 0 ? '+' : ''}₹{holding.pnl.toFixed(2)}
                      </p>
                      <p className={`text-xs ${holding.pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        ({holding.pnlPercent >= 0 ? '+' : ''}{holding.pnlPercent.toFixed(2)}%)
                      </p>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <p className={`text-sm ${holding.dayChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {holding.dayChange >= 0 ? '+' : ''}{holding.dayChange.toFixed(2)}
                      </p>
                      <p className={`text-xs ${holding.dayChangePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        ({holding.dayChangePercent >= 0 ? '+' : ''}{holding.dayChangePercent.toFixed(2)}%)
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
