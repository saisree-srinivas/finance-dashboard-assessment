import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TransactionList from './components/TransactionList';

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
        </main>
      </div>
    </div>
  );
}

export default App;
