import React, { useState } from 'react';
import { mockOrders } from '../data/mockData';
import { Clock, CheckCircle, XCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { Order } from '../types';

export const Orders: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pending' | 'executed' | 'all'>('all');
  const [orders, setOrders] = useState<Order[]>(mockOrders);

  const filteredOrders = orders.filter(order => {
    if (activeTab === 'pending') return order.status === 'PENDING';
    if (activeTab === 'executed') return order.status === 'EXECUTED';
    return true;
  });

  const pendingCount = orders.filter(o => o.status === 'PENDING').length;
  const executedCount = orders.filter(o => o.status === 'EXECUTED').length;

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'PENDING':
        return <Clock size={16} className="text-yellow-500" />;
      case 'EXECUTED':
        return <CheckCircle size={16} className="text-green-500" />;
      case 'CANCELLED':
        return <XCircle size={16} className="text-gray-500" />;
      case 'REJECTED':
        return <AlertCircle size={16} className="text-red-500" />;
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-700';
      case 'EXECUTED':
        return 'bg-green-100 text-green-700';
      case 'CANCELLED':
        return 'bg-gray-100 text-gray-700';
      case 'REJECTED':
        return 'bg-red-100 text-red-700';
    }
  };

  const handleCancelOrder = (orderId: string) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: 'CANCELLED' as const } : order
    ));
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Orders</h1>
          <p className="text-gray-500 text-sm mt-1">View and manage your orders</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 text-sm text-[#387ed1] hover:bg-[#e8f4fd] rounded-md transition-colors">
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                activeTab === 'all'
                  ? 'text-[#387ed1] border-b-2 border-[#387ed1]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              All ({orders.length})
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                activeTab === 'pending'
                  ? 'text-[#387ed1] border-b-2 border-[#387ed1]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Pending ({pendingCount})
            </button>
            <button
              onClick={() => setActiveTab('executed')}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                activeTab === 'executed'
                  ? 'text-[#387ed1] border-b-2 border-[#387ed1]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Executed ({executedCount})
            </button>
          </nav>
        </div>

        {/* Orders Table */}
        {filteredOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                  <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Instrument</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Qty</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="px-5 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-5 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4 text-sm text-gray-600">{order.time}</td>
                    <td className="px-5 py-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded ${
                        order.type === 'BUY' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {order.type}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-800">{order.symbol}</p>
                      <p className="text-xs text-gray-500">{order.orderType}</p>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <span className={`px-2 py-1 text-xs rounded ${
                        order.product === 'MIS' ? 'bg-orange-100 text-orange-700' : 
                        order.product === 'CNC' ? 'bg-purple-100 text-purple-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {order.product}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right text-sm">{order.quantity}</td>
                    <td className="px-5 py-4 text-right text-sm font-medium">₹{order.price.toFixed(2)}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-1">
                        {getStatusIcon(order.status)}
                        <span className={`px-2 py-1 text-xs rounded ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      {order.status === 'PENDING' && (
                        <div className="flex items-center justify-center gap-2">
                          <button className="px-3 py-1 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded">
                            Modify
                          </button>
                          <button 
                            onClick={() => handleCancelOrder(order.id)}
                            className="px-3 py-1 text-xs font-medium text-red-600 bg-red-100 hover:bg-red-200 rounded"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-12 text-center">
            <AlertCircle size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">No orders found</p>
          </div>
        )}
      </div>
    </div>
  );
};
