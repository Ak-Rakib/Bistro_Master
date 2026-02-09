
import React from 'react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'orders', label: 'Orders', icon: '📝' },
    { id: 'menu', label: 'Menu Manager', icon: '🍽️' },
    { id: 'reservations', label: 'Reservations', icon: '📅' },
    { id: 'ai-insights', label: 'AI Insights', icon: '✨' },
    { id: 'feedback', label: 'Feedback', icon: '⭐' },
  ];

  return (
    <div className="w-64 bg-slate-900 h-screen fixed left-0 top-0 text-white flex flex-col p-4 z-10">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-xl">
          🔥
        </div>
        <h1 className="text-xl font-bold tracking-tight">BistroMaster</h1>
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as ViewType)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              currentView === item.id
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20'
                : 'hover:bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto p-4 bg-slate-800 rounded-2xl border border-slate-700">
        <p className="text-xs text-slate-400 mb-1">Signed in as</p>
        <p className="text-sm font-semibold truncate">Admin Manager</p>
      </div>
    </div>
  );
};

export default Sidebar;
