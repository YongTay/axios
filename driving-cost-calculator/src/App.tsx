import React, { useState } from 'react';
import { Calculator, Clock, Settings } from 'lucide-react';
import CalculatorPage from './pages/Calculator';
import History from './pages/History';
import SettingsPage from './pages/Settings';

type Tab = 'calculator' | 'history' | 'settings';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('calculator');

  const renderPage = () => {
    switch (activeTab) {
      case 'calculator':
        return <CalculatorPage />;
      case 'history':
        return <History />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <CalculatorPage />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {renderPage()}
      
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 safe-area-bottom">
        <div className="max-w-md mx-auto flex justify-around py-2">
          <button
            onClick={() => setActiveTab('calculator')}
            className={`flex flex-col items-center py-2 px-6 rounded-xl transition-all ${
              activeTab === 'calculator'
                ? 'text-blue-600'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Calculator className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">计算</span>
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex flex-col items-center py-2 px-6 rounded-xl transition-all ${
              activeTab === 'history'
                ? 'text-blue-600'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Clock className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">历史</span>
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex flex-col items-center py-2 px-6 rounded-xl transition-all ${
              activeTab === 'settings'
                ? 'text-blue-600'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Settings className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">设置</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default App;
