import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Wallet, ArrowUpRight, ArrowDownLeft, Info, CreditCard, Building } from 'lucide-react';

export const Funds: React.FC = () => {
  const { user } = useAuth();
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [amount, setAmount] = useState('');

  const handleAddFunds = () => {
    alert(`Adding ₹${amount} to your account`);
    setShowAddFunds(false);
    setAmount('');
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Funds</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your trading account balance</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowAddFunds(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#387ed1] text-white rounded-md hover:bg-[#2d6ab8] transition-colors"
          >
            <ArrowDownLeft size={16} />
            Add Funds
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
            <ArrowUpRight size={16} />
            Withdraw
          </button>
        </div>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-500">Available Margin</p>
            <Wallet size={20} className="text-[#387ed1]" />
          </div>
          <p className="text-3xl font-bold text-gray-800">
            ₹{user?.availableMargin.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-sm text-gray-500 mt-2">Equity + Commodity</p>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-500">Used Margin</p>
            <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
              <span className="text-orange-600 text-sm font-medium">U</span>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-800">
            ₹{user?.usedMargin.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-sm text-gray-500 mt-2">Blocked for positions</p>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-500">Available Cash</p>
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 text-sm font-medium">₹</span>
            </div>
          </div>
          <p className="text-3xl font-bold text-green-600">
            ₹{user?.availableCash.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-sm text-gray-500 mt-2">Available for withdrawal</p>
        </div>
      </div>

      {/* Margin Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-800">Equity</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Available margin</span>
                <Info size={14} className="text-gray-400" />
              </div>
              <span className="font-medium">₹1,05,000.50</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Used margin</span>
                <Info size={14} className="text-gray-400" />
              </div>
              <span className="font-medium">₹35,000.00</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Opening balance</span>
                <Info size={14} className="text-gray-400" />
              </div>
              <span className="font-medium">₹1,40,000.50</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Payin</span>
                <Info size={14} className="text-gray-400" />
              </div>
              <span className="font-medium text-green-600">+₹0.00</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Payout</span>
                <Info size={14} className="text-gray-400" />
              </div>
              <span className="font-medium text-red-600">-₹0.00</span>
            </div>
            <div className="flex justify-between items-center pt-4 border-t border-gray-200">
              <span className="text-gray-600">SPAN + Exposure</span>
              <span className="font-medium">₹35,000.00</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Option premium</span>
              <span className="font-medium">₹0.00</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Collateral (Liquid funds)</span>
              <span className="font-medium">₹0.00</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Collateral (Equity)</span>
              <span className="font-medium">₹0.00</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-800">Commodity</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Available margin</span>
                <Info size={14} className="text-gray-400" />
              </div>
              <span className="font-medium">₹20,000.00</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Used margin</span>
                <Info size={14} className="text-gray-400" />
              </div>
              <span className="font-medium">₹10,000.00</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Opening balance</span>
                <Info size={14} className="text-gray-400" />
              </div>
              <span className="font-medium">₹30,000.00</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Payin</span>
                <Info size={14} className="text-gray-400" />
              </div>
              <span className="font-medium text-green-600">+₹0.00</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Payout</span>
                <Info size={14} className="text-gray-400" />
              </div>
              <span className="font-medium text-red-600">-₹0.00</span>
            </div>
            <div className="flex justify-between items-center pt-4 border-t border-gray-200">
              <span className="text-gray-600">SPAN + Exposure</span>
              <span className="font-medium">₹10,000.00</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Option premium</span>
              <span className="font-medium">₹0.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-800">Recent Transactions</h3>
          <a href="#" className="text-sm text-[#387ed1] hover:underline">View All</a>
        </div>
        <div className="divide-y divide-gray-100">
          {[
            { type: 'CREDIT', amount: 50000, description: 'Bank Transfer', date: '15 Jan 2024', time: '10:30 AM' },
            { type: 'DEBIT', amount: 25000, description: 'Stock Purchase - RELIANCE', date: '14 Jan 2024', time: '02:15 PM' },
            { type: 'CREDIT', amount: 100000, description: 'Bank Transfer', date: '10 Jan 2024', time: '09:00 AM' },
          ].map((transaction, index) => (
            <div key={index} className="px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  transaction.type === 'CREDIT' ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  {transaction.type === 'CREDIT' ? (
                    <ArrowDownLeft size={20} className="text-green-600" />
                  ) : (
                    <ArrowUpRight size={20} className="text-red-600" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-gray-800">{transaction.description}</p>
                  <p className="text-sm text-gray-500">{transaction.date} at {transaction.time}</p>
                </div>
              </div>
              <p className={`font-semibold ${transaction.type === 'CREDIT' ? 'text-green-600' : 'text-red-600'}`}>
                {transaction.type === 'CREDIT' ? '+' : '-'}₹{transaction.amount.toLocaleString('en-IN')}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Add Funds Modal */}
      {showAddFunds && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-md mx-4">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">Add Funds</h3>
              <button onClick={() => setShowAddFunds(false)} className="text-gray-400 hover:text-gray-600">
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="mb-6">
                <label className="block text-sm text-gray-600 mb-2">Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#387ed1] focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex gap-2 mb-6">
                {[5000, 10000, 25000, 50000].map((value) => (
                  <button
                    key={value}
                    onClick={() => setAmount(value.toString())}
                    className="flex-1 py-2 text-sm border border-gray-300 rounded hover:bg-gray-50"
                  >
                    ₹{value.toLocaleString()}
                  </button>
                ))}
              </div>
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-3">Payment Method</p>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50">
                    <input type="radio" name="payment" defaultChecked className="w-4 h-4 text-[#387ed1]" />
                    <CreditCard size={20} className="text-gray-500" />
                    <span className="text-sm">UPI / Net Banking</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50">
                    <input type="radio" name="payment" className="w-4 h-4 text-[#387ed1]" />
                    <Building size={20} className="text-gray-500" />
                    <span className="text-sm">Bank Transfer (NEFT/RTGS)</span>
                  </label>
                </div>
              </div>
              <button
                onClick={handleAddFunds}
                disabled={!amount}
                className="w-full py-3 bg-[#387ed1] text-white font-medium rounded-md hover:bg-[#2d6ab8] transition-colors disabled:opacity-50"
              >
                Proceed to Pay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
