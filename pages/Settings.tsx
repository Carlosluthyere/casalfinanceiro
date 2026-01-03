
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { supabase } from '../supabase';

const Settings: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  return (
    <Layout activeTab="settings">
      <div className="flex flex-col gap-6 px-4 pt-12 pb-6">
        <header className="flex items-center">
          <h2 className="text-lg font-bold flex-1 text-center">Configurações</h2>
        </header>

        <div className="bg-surface-dark rounded-2xl p-6 shadow-xl border border-white/5 relative overflow-hidden flex flex-col items-center">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>
          <div className="relative flex mb-4">
            <div className="relative z-10 size-20 rounded-full border-4 border-surface-dark overflow-hidden">
              <img src="https://picsum.photos/seed/ana/200" alt="Ana" className="size-full object-cover" />
            </div>
            <div className="relative z-0 -ml-6 size-20 rounded-full border-4 border-surface-dark overflow-hidden">
              <img src="https://picsum.photos/seed/carlos/200" alt="Carlos" className="size-full object-cover" />
            </div>
            <button className="absolute -bottom-1 -right-1 bg-primary text-background-dark rounded-full p-1.5 shadow-lg border-2 border-surface-dark">
              <span className="material-symbols-outlined text-[16px]">edit</span>
            </button>
          </div>
          <h3 className="text-white text-xl font-bold">Ana & Carlos</h3>
          <p className="text-slate-500 text-sm mt-1">casal.financeiro@email.com</p>
          <div className="mt-3 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest">Sincronizado Cloud</div>
        </div>

        <section className="space-y-2">
          <h4 className="text-slate-500 text-xs font-bold uppercase tracking-widest pl-2">Conta & Sincronização</h4>
          <div className="bg-surface-dark rounded-2xl overflow-hidden border border-white/5 divide-y divide-white/5">
            <div className="flex items-center gap-4 p-4 active:bg-white/5 transition-colors">
              <div className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><span className="material-symbols-outlined">account_balance</span></div>
              <div className="flex-1">
                <p className="text-white font-medium">Contas Bancárias</p>
                <p className="text-xs text-primary font-medium">Conectado ao Supabase</p>
              </div>
              <span className="material-symbols-outlined text-slate-600">chevron_right</span>
            </div>
          </div>
        </section>

        <section className="space-y-2">
          <div className="bg-surface-dark rounded-2xl overflow-hidden border border-white/5">
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-4 p-4 active:bg-red-500/10 transition-colors"
            >
              <div className="size-10 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center"><span className="material-symbols-outlined">logout</span></div>
              <p className="text-red-500 font-bold flex-1 text-left">Sair da Conta</p>
            </button>
          </div>
        </section>

        <div className="text-center pb-8">
          <p className="text-slate-600 text-[10px] font-medium uppercase tracking-widest">Versão Cloud 1.0.0</p>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;
