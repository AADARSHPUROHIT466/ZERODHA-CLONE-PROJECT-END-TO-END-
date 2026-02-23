import React from 'react';
import { mockPositions } from '../data/mockData';
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

export const Positions: React.FC = () => {
  const totalPnL = mockPositions.reduce((acc, p) => acc + p.pnl, 0);
  const openPositions = mockPositions.filter(p => p.quantity !== 0);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Positions</h1>
          <p className="text-gray-500 text-sm mt-1">{openPositions.length} open positions</p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <p className="text-sm text-gray-500 mb-1">Total M2M</p>
          <div className="flex items-center gap-2">
            <p className={`text-xl font-semibold ${totalPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {totalPnL >= 0 ? '+' : ''}₹{totalPnL.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </p>
            {totalPnL >= 0 ? (
              <TrendingUp size={20} className="text-green-600" />
            ) : (
              <TrendingDown size={20} className="text-red-600" />
            )}
          </div>
        </div>
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <p className="text-sm text-gray-500 mb-1">Day's Realized P&L</p>
          <p className="text-xl font-semibold text-green-600">+₹1,250.00</p>
        </div>
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <p className="text-sm text-gray-500 mb-1">Unrealized P&L</p>
          <p className="text-xl font-semibold text-green-600">
            +₹{(totalPnL - 1250).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 mb-6">
        <div className="border-b border-gray-200">
          <nav className="flex">
            <button className="px-6 py-3 text-sm font-medium text-[#387ed1] border-b-2 border-[#387ed1]">
              Open ({openPositions.length})
            </button>
            <button className="px-6 py-3 text-sm font-medium text-gray-500 hover:text-gray-700">
              Closed (3)
            </button>
          </nav>
        </div>

        {/* Positions Table */}
        {openPositions.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Instrument</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Qty</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Avg Price</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">LTP</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">P&L</th>
                  <th className="px-5 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {openPositions.map((position) => (
                  <tr key={position.symbol} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 text-xs rounded ${
                          position.quantity > 0 ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {position.quantity > 0 ? 'LONG' : 'SHORT'}
                        </span>
                        <div>
                          <p className="font-medium text-gray-800">{position.symbol}</p>
                          <p className="text-xs text-gray-500">{position.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <span className={`px-2 py-1 text-xs rounded ${
                        position.type === 'MIS' ? 'bg-orange-100 text-orange-700' : 'bg-purple-100 text-purple-700'
                      }`}>
                        {position.type}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right text-sm font-medium">
                      {Math.abs(position.quantity)}
                    </td>
                    <td className="px-5 py-4 text-right text-sm">₹{position.avgPrice.toFixed(2)}</td>
                    <td className="px-5 py-4 text-right text-sm font-medium">₹{position.ltp.toFixed(2)}</td>
                    <td className="px-5 py-4 text-right">
                      <p className={`text-sm font-medium ${position.pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {position.pnl >= 0 ? '+' : ''}₹{position.pnl.toFixed(2)}
                      </p>
                      <p className={`text-xs ${position.pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        ({position.pnlPercent >= 0 ? '+' : ''}{position.pnlPercent.toFixed(2)}%)
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button className="px-3 py-1 text-xs font-medium text-white bg-[#2196f3] hover:bg-[#1976d2] rounded">
                          Add
                        </button>
                        <button className="px-3 py-1 text-xs font-medium text-white bg-[#f44336] hover:bg-[#d32f2f] rounded">
                          Exit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-12 text-center">
            <AlertCircle size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">No open positions</p>
          </div>
        )}
      </div>
    </div>
  );
};
