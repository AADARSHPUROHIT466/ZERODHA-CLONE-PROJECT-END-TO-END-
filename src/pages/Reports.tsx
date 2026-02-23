import React, { useState } from 'react';
import { Download, Calendar, Filter } from 'lucide-react';

export const Reports: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState('tradebook');
  const [dateRange, setDateRange] = useState('today');

  const reports = [
    { id: 'tradebook', name: 'Tradebook', description: 'All trades executed today' },
    { id: 'pnl', name: 'P&L Statement', description: 'Profit and loss summary' },
    { id: 'ledger', name: 'Ledger', description: 'Account transaction history' },
    { id: 'holdings', name: 'Holdings Report', description: 'Current holdings summary' },
    { id: 'contract', name: 'Contract Notes', description: 'Trade contract notes' },
    { id: 'tax', name: 'Tax P&L', description: 'Tax computation report' },
  ];

  const mockTradeData = [
    { time: '09:32:15', symbol: 'RELIANCE', type: 'BUY', qty: 25, price: 2445.00, value: 61125.00 },
    { time: '10:15:42', symbol: 'TCS', type: 'SELL', qty: 10, price: 3565.00, value: 35650.00 },
    { time: '09:45:10', symbol: 'SBIN', type: 'SELL', qty: 100, price: 628.00, value: 62800.00 },
    { time: '09:20:05', symbol: 'WIPRO', type: 'BUY', qty: 200, price: 450.00, value: 90000.00 },
    { time: '11:30:22', symbol: 'INFY', type: 'BUY', qty: 50, price: 1452.00, value: 72600.00 },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Reports</h1>
          <p className="text-gray-500 text-sm mt-1">Generate and download various reports</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Report Types */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-4 py-3 border-b border-gray-200">
              <h3 className="font-medium text-gray-800">Report Type</h3>
            </div>
            <div className="p-2">
              {reports.map((report) => (
                <button
                  key={report.id}
                  onClick={() => setSelectedReport(report.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-md transition-colors ${
                    selectedReport === report.id
                      ? 'bg-[#e8f4fd] text-[#387ed1]'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <p className="font-medium text-sm">{report.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{report.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Report Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg border border-gray-200">
            {/* Filters */}
            <div className="px-6 py-4 border-b border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-gray-500" />
                  <select
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                    className="text-sm border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#387ed1]"
                  >
                    <option value="today">Today</option>
                    <option value="week">This Week</option>
                    <option value="month">This Month</option>
                    <option value="year">This Year</option>
                    <option value="custom">Custom Range</option>
                  </select>
                </div>
                <select className="text-sm border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#387ed1]">
                  <option>All Segments</option>
                  <option>Equity</option>
                  <option>F&O</option>
                  <option>Commodity</option>
                  <option>Currency</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-4 py-2 text-sm text-[#387ed1] border border-[#387ed1] rounded-md hover:bg-[#e8f4fd] transition-colors">
                  <Filter size={16} />
                  Filters
                </button>
                <button className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-[#387ed1] rounded-md hover:bg-[#2d6ab8] transition-colors">
                  <Download size={16} />
                  Download
                </button>
              </div>
            </div>

            {/* Report Data */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                    <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Symbol</th>
                    <th className="px-5 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                    <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Qty</th>
                    <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                    <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {mockTradeData.map((trade, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-5 py-4 text-sm text-gray-600">{trade.time}</td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-800">{trade.symbol}</p>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <span className={`px-2 py-1 text-xs font-medium rounded ${
                          trade.type === 'BUY' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {trade.type}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right text-sm">{trade.qty}</td>
                      <td className="px-5 py-4 text-right text-sm">₹{trade.price.toFixed(2)}</td>
                      <td className="px-5 py-4 text-right text-sm font-medium">
                        ₹{trade.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-gray-50">
                  <tr>
                    <td colSpan={5} className="px-5 py-3 text-right text-sm font-medium text-gray-600">
                      Total Turnover
                    </td>
                    <td className="px-5 py-3 text-right text-sm font-bold text-gray-800">
                      ₹{mockTradeData.reduce((acc, t) => acc + t.value, 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Summary */}
            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Total Trades</p>
                  <p className="font-semibold text-gray-800">{mockTradeData.length}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Buy Trades</p>
                  <p className="font-semibold text-blue-600">
                    {mockTradeData.filter(t => t.type === 'BUY').length}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Sell Trades</p>
                  <p className="font-semibold text-red-600">
                    {mockTradeData.filter(t => t.type === 'SELL').length}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Brokerage</p>
                  <p className="font-semibold text-gray-800">₹125.50</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
