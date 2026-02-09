
import React, { useState } from 'react';
import { MenuItem } from '../types';
import { geminiService } from '../services/geminiService';

interface MenuManagerProps {
  menu: MenuItem[];
  onUpdate: (menu: MenuItem[]) => void;
}

const MenuManager: React.FC<MenuManagerProps> = ({ menu, onUpdate }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [loadingAI, setLoadingAI] = useState(false);
  const [newItem, setNewItem] = useState<Partial<MenuItem>>({
    name: '',
    category: 'Main',
    price: 0,
    description: '',
    available: true
  });

  const handleGenerateAI = async () => {
    if (!newItem.name) return;
    setLoadingAI(true);
    const desc = await geminiService.generateDishDescription(newItem.name, newItem.category || 'Main');
    setNewItem(prev => ({ ...prev, description: desc }));
    setLoadingAI(false);
  };

  const handleAddItem = () => {
    if (newItem.name && newItem.price) {
      const item: MenuItem = {
        id: Math.random().toString(36).substr(2, 9),
        name: newItem.name,
        category: newItem.category as any,
        price: newItem.price,
        description: newItem.description || '',
        available: true,
        imageUrl: `https://picsum.photos/seed/${newItem.name}/400/300`
      };
      onUpdate([...menu, item]);
      setNewItem({ name: '', category: 'Main', price: 0, description: '' });
      setIsAdding(false);
    }
  };

  const toggleAvailability = (id: string) => {
    onUpdate(menu.map(item => item.id === id ? { ...item, available: !item.available } : item));
  };

  const deleteItem = (id: string) => {
    onUpdate(menu.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-slate-800">Menu Catalog</h2>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-orange-500 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-orange-600 transition shadow-lg shadow-orange-500/20 flex items-center gap-2"
        >
          <span>➕</span> Add New Dish
        </button>
      </div>

      {isAdding && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 w-full max-w-lg shadow-2xl animate-in zoom-in duration-300">
            <h3 className="text-2xl font-bold mb-6">Create New Menu Item</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Dish Name</label>
                <input 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none transition" 
                  value={newItem.name}
                  onChange={e => setNewItem({...newItem, name: e.target.value})}
                  placeholder="e.g. Lobster Thermidor"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                  <select 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none"
                    value={newItem.category}
                    onChange={e => setNewItem({...newItem, category: e.target.value as any})}
                  >
                    <option>Starter</option>
                    <option>Main</option>
                    <option>Dessert</option>
                    <option>Drink</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Price ($)</label>
                  <input 
                    type="number"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none"
                    value={newItem.price}
                    onChange={e => setNewItem({...newItem, price: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm font-medium text-slate-700">Description</label>
                  <button 
                    onClick={handleGenerateAI}
                    disabled={loadingAI || !newItem.name}
                    className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 disabled:opacity-50"
                  >
                    {loadingAI ? '🪄 Writing...' : '✨ Generate with AI'}
                  </button>
                </div>
                <textarea 
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none transition"
                  value={newItem.description}
                  onChange={e => setNewItem({...newItem, description: e.target.value})}
                  placeholder="Describe your delicious creation..."
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button 
                  onClick={() => setIsAdding(false)}
                  className="flex-1 px-4 py-3 rounded-xl border border-slate-200 font-semibold hover:bg-slate-50 transition"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleAddItem}
                  className="flex-1 px-4 py-3 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition"
                >
                  Add Item
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {menu.map(item => (
          <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm group hover:shadow-md transition-all">
            <div className="h-48 relative">
              <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-4 right-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${item.available ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
                  {item.available ? 'Available' : 'Out of Stock'}
                </span>
              </div>
              <div className="absolute bottom-4 left-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-900/80 text-white backdrop-blur-sm">
                  {item.category}
                </span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-bold text-slate-800">{item.name}</h4>
                <span className="text-xl font-bold text-orange-500">${item.price.toFixed(2)}</span>
              </div>
              <p className="text-slate-500 text-sm mb-6 line-clamp-2">{item.description}</p>
              <div className="flex items-center gap-2 pt-4 border-t border-slate-100">
                <button 
                  onClick={() => toggleAvailability(item.id)}
                  className="flex-1 py-2 rounded-lg text-sm font-semibold bg-slate-50 text-slate-700 hover:bg-slate-100 transition"
                >
                  {item.available ? 'Set Out of Stock' : 'Set Available'}
                </button>
                <button 
                  onClick={() => deleteItem(item.id)}
                  className="p-2 rounded-lg bg-rose-50 text-rose-500 hover:bg-rose-100 transition"
                  title="Delete"
                >
                  🗑️
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuManager;
