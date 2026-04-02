import React from 'react';
import { LayoutDashboard, List, Settings, PieChart, Activity } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: List },
    { id: 'reports', label: 'Reports', icon: PieChart },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col hidden md:flex min-h-screen sticky top-0 h-screen">
      <div className="h-16 flex items-center px-6 border-b border-gray-200 dark:border-gray-800 shrink-0">
        <Activity className="w-8 h-8 text-blue-600 mr-2" />
        <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">FinDash</span>
      </div>
      <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full group flex items-center px-3 py-2.5 text-sm font-medium rounded-xl transition-colors ${
                isActive 
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              <Icon className="mr-3 h-5 w-5" />
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-gray-200 dark:border-gray-800 shrink-0">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-4 text-white">
          <h4 className="text-sm font-semibold mb-1">Pro Plan</h4>
          <p className="text-xs text-blue-100 mb-3">Unlock advanced features.</p>
          <button className="w-full bg-white text-blue-600 text-xs font-bold py-2 rounded-lg shadow-sm hover:bg-gray-50 transition-colors">Upgrade</button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
