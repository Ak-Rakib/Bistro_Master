
import React, { useState, useEffect } from 'react';
import { ViewType, MenuItem, Order, OrderStatus } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import MenuManager from './components/MenuManager';
import OrderManager from './components/OrderManager';
import AIInsights from './components/AIInsights';
import { INITIAL_MENU, INITIAL_ORDERS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [menu, setMenu] = useState<MenuItem[]>(INITIAL_MENU);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);

  // Auto-refresh logic (Mock simulation)
  useEffect(() => {
    const interval = setInterval(() => {
      // Logic for real-time order updates could go here
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleUpdateMenu = (newMenu: MenuItem[]) => {
    setMenu(newMenu);
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard orders={orders} menu={menu} />;
      case 'menu':
        return <MenuManager menu={menu} onUpdate={handleUpdateMenu} />;
      case 'orders':
        return <OrderManager orders={orders} onUpdateStatus={handleUpdateOrderStatus} />;
      case 'ai-insights':
        return <AIInsights orders={orders} menu={menu} />;
      case 'reservations':
        return (
          <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
            <div className="text-6xl">📅</div>
            <h2 className="text-2xl font-bold">Reservation Management</h2>
            <p className="text-slate-500 max-w-sm">Coming soon in the next update. Connect your floor plan to manage table bookings real-time.</p>
          </div>
        );
      case 'feedback':
        return (
          <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
            <div className="text-6xl">⭐</div>
            <h2 className="text-2xl font-bold">Customer Feedback</h2>
            <p className="text-slate-500 max-w-sm">Analyze guest reviews across Google, Yelp, and your own platform using Gemini Sentiment Analysis.</p>
          </div>
        );
      default:
        return <Dashboard orders={orders} menu={menu} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="pl-64 min-h-screen">
        <header className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-20 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
              ☰
            </button>
            <div className="hidden md:flex items-center gap-2 text-sm text-slate-500">
              <span className="font-medium">Restaurant Admin</span>
              <span>/</span>
              <span className="text-slate-800 font-bold capitalize">{currentView.replace('-', ' ')}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative">
              <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                🔔
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
              </button>
            </div>
            <div className="h-8 w-[1px] bg-slate-200" />
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-800">Chef Gordon</p>
                <p className="text-[10px] text-slate-400 font-medium">Head of Operations</p>
              </div>
              <img 
                src="https://picsum.photos/seed/chef/100/100" 
                alt="Profile" 
                className="w-10 h-10 rounded-full border-2 border-orange-500 p-0.5"
              />
            </div>
          </div>
        </header>

        <div className="p-8 max-w-[1400px] mx-auto">
          {renderView()}
        </div>
      </main>

      {/* Floating Action Button for AI Helper (Optional Global Context) */}
      <button 
        className="fixed bottom-8 right-8 w-16 h-16 bg-slate-900 text-white rounded-full shadow-2xl flex items-center justify-center text-3xl hover:scale-110 transition-transform z-50 group"
        onClick={() => setCurrentView('ai-insights')}
      >
        ✨
        <span className="absolute right-20 px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
          Get AI Business Insights
        </span>
      </button>
    </div>
  );
};

export default App;
