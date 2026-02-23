import React, { useState } from 'react';
import { mockStocks } from '../data/mockData';
import { Plus, Search, X, TrendingUp, TrendingDown } from 'lucide-react';
import { Stock } from '../types';

interface WatchlistProps {
  onSelectStock: (stock: Stock) => void;
}

export const Watchlist: React.FC<WatchlistProps> = ({ onSelectStock }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const [watchlists] = useState([
    { id: 0, name: 'Watchlist 1', stocks: mockStocks.slice(0, 6) },
    { id: 1, name: 'Watchlist 2', stocks: mockStocks.slice(4, 10) },
    { id: 2, name: 'Watchlist 3', stocks: mockStocks.slice(2, 8) },
  ]);

  const currentWatchlist = watchlists[activeTab];
  const filteredStocks = currentWatchlist.stocks.filter(
    stock => 
      stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-80 bg-white border-l border-gray-200 h-[calc(100vh-56px)] fixed right-0 top-14 flex flex-col">
      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {watchlists.map((list, index) => (
          <button
            key={list.id}
            onClick={() => setActiveTab(index)}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              activeTab === index
                ? 'text-[#387ed1] border-b-2 border-[#387ed1]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {index + 1}
          </button>
        ))}
        <button className="px-4 py-3 text-gray-400 hover:text-gray-600">
          <Plus size={16} />
        </button>
      </div>

      {/* Search */}
      <div className="p-3 border-b border-gray-200">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search eg: infy, nifty fut"
            className="w-full pl-9 pr-8 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#387ed1] focus:border-[#387ed1]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Stock List */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-2">
          <p className="text-xs text-gray-500 px-2 py-1">
            {filteredStocks.length} of {currentWatchlist.stocks.length} stocks
          </p>
        </div>
        <ul>
          {filteredStocks.map((stock) => (
            <li
              key={stock.symbol}
              onClick={() => onSelectStock(stock)}
              className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800 text-sm">{stock.symbol}</p>
                  <p className="text-xs text-gray-500 truncate max-w-[120px]">{stock.name}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-800 text-sm">
                    ₹{stock.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </p>
                  <p className={`text-xs flex items-center justify-end gap-1 ${
                    stock.change >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stock.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                  </p>
                </div>
              </div>
              {/* Quick Action Buttons - Show on Hover */}
              <div className="hidden group-hover:flex items-center gap-2 mt-2">
                <button className="flex-1 py-1 text-xs font-medium text-white bg-[#2196f3] hover:bg-[#1976d2] rounded">
                  B
                </button>
                <button className="flex-1 py-1 text-xs font-medium text-white bg-[#f44336] hover:bg-[#d32f2f] rounded">
                  S
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 p-3">
        <button className="w-full flex items-center justify-center gap-2 py-2 text-sm text-[#387ed1] hover:bg-[#e8f4fd] rounded transition-colors">
          <Plus size={16} />
          Add stocks
        </button>
      </div>
    </div>
  );
};
