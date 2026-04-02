import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TransactionList from './components/TransactionList';
import { Clock } from 'lucide-react';

const ComingSoon = ({ title }) => (
  <div className="flex flex-col items-center justify-center p-12 text-center h-[60vh]">
    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-full text-blue-500 mb-4">
      <Clock className="w-12 h-12" />
    </div>
    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{title}</h2>
    <p className="text-gray-500 dark:text-gray-400 max-w-sm">
      We are working hard to build this feature. Stay tuned for upcoming updates!
    </p>
  </div>
);

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 font-sans text-gray-900 dark:text-gray-100 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto pb-12">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'transactions' && (
            <div className="px-6 max-w-7xl mx-auto mt-6">
              <TransactionList />
            </div>
          )}
          {activeTab === 'reports' && <ComingSoon title="Reports & Analytics" />}
          {activeTab === 'settings' && <ComingSoon title="Account Settings" />}
        </main>
      </div>
    </div>
  );
}

export default App;
