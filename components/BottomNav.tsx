
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface BottomNavProps {
  activeTab: 'dashboard' | 'wallet' | 'budget' | 'settings';
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab }) => {
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-40 bg-background-dark/80 backdrop-blur-xl border-t border-white/5 pb-safe">
      <div className="flex items-center justify-around h-20 px-2 relative">
        <button 
          onClick={() => navigate('/dashboard')}
          className={`flex flex-col items-center justify-center w-16 gap-1 transition-colors ${activeTab === 'dashboard' ? 'text-primary' : 'text-slate-500'}`}
        >
          <span className={`material-symbols-outlined ${activeTab === 'dashboard' ? 'fill-1' : ''}`}>grid_view</span>
          <span className="text-[10px] font-medium uppercase tracking-wider">Início</span>
        </button>

        <button 
          onClick={() => navigate('/goals')}
          className={`flex flex-col items-center justify-center w-16 gap-1 transition-colors ${activeTab === 'wallet' ? 'text-primary' : 'text-slate-500'}`}
        >
          <span className={`material-symbols-outlined ${activeTab === 'wallet' ? 'fill-1' : ''}`}>account_balance_wallet</span>
          <span className="text-[10px] font-medium uppercase tracking-wider">Metas</span>
        </button>

        <div className="relative -top-6">
          <button 
            onClick={() => navigate('/add-transaction')}
            className="flex items-center justify-center size-14 bg-primary text-background-dark rounded-full shadow-lg shadow-primary/30 active:scale-90 transition-transform"
          >
            <span className="material-symbols-outlined font-bold text-3xl">add</span>
          </button>
        </div>

        <button 
          onClick={() => navigate('/budgets')}
          className={`flex flex-col items-center justify-center w-16 gap-1 transition-colors ${activeTab === 'budget' ? 'text-primary' : 'text-slate-500'}`}
        >
          <span className={`material-symbols-outlined ${activeTab === 'budget' ? 'fill-1' : ''}`}>pie_chart</span>
          <span className="text-[10px] font-medium uppercase tracking-wider">Orçamento</span>
        </button>

        <button 
          onClick={() => navigate('/settings')}
          className={`flex flex-col items-center justify-center w-16 gap-1 transition-colors ${activeTab === 'settings' ? 'text-primary' : 'text-slate-500'}`}
        >
          <span className={`material-symbols-outlined ${activeTab === 'settings' ? 'fill-1' : ''}`}>settings</span>
          <span className="text-[10px] font-medium uppercase tracking-wider">Ajustes</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;
