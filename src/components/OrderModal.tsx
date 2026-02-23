import React, { useState } from 'react';
import { Stock } from '../types';
import { X, AlertCircle } from 'lucide-react';

interface OrderModalProps {
  stock: Stock;
  type: 'BUY' | 'SELL';
  onClose: () => void;
}

export const OrderModal: React.FC<OrderModalProps> = ({ stock, type, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(stock.price);
  const [orderType, setOrderType] = useState<'MARKET' | 'LIMIT' | 'SL' | 'SL-M'>('LIMIT');
  const [product, setProduct] = useState<'CNC' | 'MIS' | 'NRML'>('CNC');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate order placement
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setOrderPlaced(true);
    
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  const totalValue = quantity * price;

  if (orderPlaced) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Order Placed!</h3>
          <p className="text-gray-500">
            Your {type.toLowerCase()} order for {quantity} shares of {stock.symbol} has been placed successfully.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-lg mx-4 overflow-hidden">
        {/* Header */}
        <div className={`px-6 py-4 flex items-center justify-between ${type === 'BUY' ? 'bg-[#2196f3]' : 'bg-[#f44336]'}`}>
          <div className="text-white">
            <h3 className="font-semibold text-lg">{stock.symbol}</h3>
            <p className="text-sm opacity-90">{stock.name}</p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white">
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          {/* Product Type */}
          <div className="flex gap-4 mb-6">
            {(['CNC', 'MIS', 'NRML'] as const).map((p) => (
              <label key={p} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="product"
                  value={p}
                  checked={product === p}
                  onChange={() => setProduct(p)}
                  className="w-4 h-4 text-[#387ed1]"
                />
                <span className="text-sm">{p}</span>
              </label>
            ))}
          </div>

          {/* Order Type */}
          <div className="grid grid-cols-4 gap-2 mb-6">
            {(['LIMIT', 'MARKET', 'SL', 'SL-M'] as const).map((ot) => (
              <button
                key={ot}
                type="button"
                onClick={() => setOrderType(ot)}
                className={`py-2 text-sm font-medium rounded transition-colors ${
                  orderType === ot
                    ? type === 'BUY' 
                      ? 'bg-[#2196f3] text-white'
                      : 'bg-[#f44336] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {ot}
              </button>
            ))}
          </div>

          {/* Quantity and Price */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm text-gray-600 mb-2">Qty</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 0))}
                min="1"
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#387ed1] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">Price</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
                step="0.05"
                disabled={orderType === 'MARKET'}
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#387ed1] focus:border-transparent disabled:bg-gray-100"
              />
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle size={20} className="text-gray-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-gray-600">
                <p className="mb-2">
                  <strong>{product === 'CNC' ? 'Delivery' : product === 'MIS' ? 'Intraday' : 'Normal'}</strong>
                  {product === 'CNC' && ' - Stocks will be added to your demat account for long term investment.'}
                  {product === 'MIS' && ' - Position will be squared off before market close.'}
                  {product === 'NRML' && ' - For F&O overnight positions.'}
                </p>
                <p className="text-gray-500">
                  Estimated margin required: ₹{(totalValue * (product === 'MIS' ? 0.2 : 1)).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </p>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="flex items-center justify-between py-4 border-t border-gray-200">
            <div>
              <p className="text-sm text-gray-500">Order Value</p>
              <p className="text-xl font-semibold">₹{totalValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-8 py-3 font-medium text-white rounded transition-colors disabled:opacity-70 ${
                type === 'BUY'
                  ? 'bg-[#2196f3] hover:bg-[#1976d2]'
                  : 'bg-[#f44336] hover:bg-[#d32f2f]'
              }`}
            >
              {isSubmitting ? 'Placing order...' : type}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
