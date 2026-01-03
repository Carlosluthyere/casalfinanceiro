
import React from 'react';
import Layout from '../components/Layout';

const Budgets: React.FC = () => {
  return (
    <Layout activeTab="budget">
      <div className="px-6 pt-12 pb-24 flex flex-col gap-6">
        <header>
          <h2 className="text-2xl font-extrabold tracking-tight">Orçamentos</h2>
          <p className="text-xs text-slate-400 font-medium mt-1">Visão geral do casal</p>
        </header>

        <div className="bg-surface-dark p-6 rounded-xl border border-white/5 shadow-lg relative">
          <div className="flex flex-col items-center text-center gap-1">
            <span className="text-sm font-medium text-primary uppercase tracking-wider opacity-80">Gasto Total</span>
            <div className="flex items-baseline gap-1">
              <span className="text-slate-500 text-lg font-bold">R$</span>
              <span className="text-white text-4xl font-extrabold tracking-tight">2.300</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2 mt-4 mb-2 overflow-hidden">
              <div className="bg-primary h-2 rounded-full" style={{ width: '46%' }}></div>
            </div>
            <div className="flex justify-between w-full text-xs font-medium text-slate-500 mt-1">
              <span>0%</span>
              <span>46% utilizado</span>
              <span>R$ 5.000</span>
            </div>
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar">
          <button className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-primary px-4 text-background-dark font-bold text-sm">Todos</button>
          <button className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-surface-dark border border-white/10 px-4 text-slate-300 text-sm">Alertas</button>
          <button className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-surface-dark border border-white/10 px-4 text-slate-300 text-sm">Concluídos</button>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold">Categorias Ativas</h3>
          
          <div className="bg-surface-dark p-4 rounded-xl border border-white/5 space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center">
                  <span className="material-symbols-outlined">restaurant</span>
                </div>
                <div>
                  <p className="text-white font-bold leading-tight">Alimentação</p>
                  <p className="text-xs text-slate-500">R$ 400 restante</p>
                </div>
              </div>
              <span className="text-sm font-bold">60%</span>
            </div>
            <div className="relative h-3 w-full rounded-full bg-slate-800 overflow-hidden">
              <div className="absolute top-0 left-0 h-full bg-primary" style={{ width: '60%' }}></div>
              <div className="absolute top-0 left-0 h-full bg-primary/70 border-r border-background-dark/20" style={{ width: '35%' }}></div>
            </div>
            <div className="flex justify-between text-xs text-slate-500">
              <span>R$ 600 gastos</span>
              <span>Meta: R$ 1.000</span>
            </div>
          </div>

          <div className="bg-surface-dark p-4 rounded-xl border border-white/5 space-y-4 border-l-4 border-l-red-500">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center">
                  <span className="material-symbols-outlined">home</span>
                </div>
                <div>
                  <p className="text-white font-bold leading-tight">Moradia</p>
                  <p className="text-xs text-red-500 font-bold">Limite próximo</p>
                </div>
              </div>
              <span className="text-sm font-bold text-red-500">95%</span>
            </div>
            <div className="h-3 w-full rounded-full bg-slate-800 overflow-hidden">
              <div className="h-full bg-red-500" style={{ width: '95%' }}></div>
            </div>
            <div className="flex justify-between text-xs text-slate-500">
              <span>R$ 2.850 gastos</span>
              <span>Meta: R$ 3.000</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Budgets;
