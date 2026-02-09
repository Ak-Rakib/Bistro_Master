
import React from 'react';
import { Order, OrderStatus } from '../types';

interface OrderManagerProps {
  orders: Order[];
  onUpdateStatus: (orderId: string, status: OrderStatus) => void;
}

const OrderManager: React.FC<OrderManagerProps> = ({ orders, onUpdateStatus }) => {
  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING: return 'bg-amber-100 text-amber-700 border-amber-200';
      case OrderStatus.PREPARING: return 'bg-blue-100 text-blue-700 border-blue-200';
      case OrderStatus.READY: return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case OrderStatus.DELIVERED: return 'bg-slate-100 text-slate-600 border-slate-200';
      case OrderStatus.CANCELLED: return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Live Orders</h2>
          <p className="text-slate-500">Manage real-time incoming and active orders.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl border border-emerald-100 text-sm font-semibold flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" /> Kitchen Online
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Order ID</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Customer / Table</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Items</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Total</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {orders.map(order => (
              <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-6 align-top">
                  <span className="font-mono text-sm font-bold text-slate-400">#{order.id}</span>
                </td>
                <td className="px-6 py-6 align-top">
                  <p className="font-bold text-slate-800">{order.customerName}</p>
                  <p className="text-xs text-slate-500 mt-1">Table {order.tableNumber}</p>
                </td>
                <td className="px-6 py-6 align-top">
                  <ul className="space-y-1">
                    {order.items.map((item, idx) => (
                      <li key={idx} className="text-sm text-slate-600 flex items-center gap-2">
                        <span className="font-bold text-orange-500">{item.quantity}x</span> {item.name}
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="px-6 py-6 align-top">
                  <span className="font-bold text-slate-800">${order.total.toFixed(2)}</span>
                </td>
                <td className="px-6 py-6 align-top">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-6 align-top">
                  <div className="flex items-center gap-2">
                    <select 
                      className="text-xs font-semibold px-2 py-1.5 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-orange-500 transition cursor-pointer"
                      value={order.status}
                      onChange={e => onUpdateStatus(order.id, e.target.value as OrderStatus)}
                    >
                      {Object.values(OrderStatus).map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && (
          <div className="p-20 text-center">
            <p className="text-slate-400">No active orders at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderManager;
