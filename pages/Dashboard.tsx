
import React from 'react';
import Layout from '../components/Layout';
import { INITIAL_TRANSACTIONS, CATEGORIES } from '../constants';

const Dashboard: React.FC = () => {
  return (
    <Layout activeTab="dashboard">
      <div className="px-6 pt-12 pb-6 flex flex-col gap-6">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-3">
              <img className="size-10 rounded-full border-2 border-background-dark" src="https://picsum.photos/seed/ana/200" alt="Ana" />
              <img className="size-10 rounded-full border-2 border-background-dark" src="https://picsum.photos/seed/carlos/200" alt="Carlos" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-400 font-medium">Bem-vindos</span>
              <h2 className="text-white text-lg font-bold leading-tight">Ana & Carlos</h2>
            </div>
          </div>
          <button className="size-10 bg-surface-dark rounded-full flex items-center justify-center relative">
            <span className="material-symbols-outlined text-slate-300">notifications</span>
            <span className="absolute top-2.5 right-2.5 size-2 bg-red-500 rounded-full border border-background-dark"></span>
          </button>
        </header>

        {/* Shared Balance Card */}
        <div className="w-full relative overflow-hidden rounded-2xl bg-gradient-to-br from-surface-dark to-[#151f21] border border-white/5 shadow-xl p-6">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex justify-between items-start">
              <p className="text-slate-400 text-sm font-medium tracking-wide uppercase">Saldo Compartilhado</p>
              <button className="text-slate-400"><span className="material-symbols-outlined">visibility</span></button>
            </div>
            <div className="flex items-baseline gap-1 mt-2">
              <span className="text-slate-400 text-lg font-medium translate-y-[-4px]">R$</span>
              <h1 className="text-white text-4xl font-extrabold tracking-tight">12.450,00</h1>
            </div>
            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/5">
              <div className="flex items-center bg-primary/20 rounded-full px-2 py-0.5">
                <span className="material-symbols-outlined text-primary text-sm">trending_up</span>
                <span className="text-primary text-xs font-bold ml-1">+10%</span>
              </div>
              <p className="text-slate-400 text-xs font-medium">+R$ 1.200 vs mês anterior</p>
            </div>
          </div>
        </div>

        {/* Spending Chart Mockup */}
        <section className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h3 className="text-white text-lg font-bold">Gastos deste Mês</h3>
            <button className="text-primary text-sm font-semibold">Ver tudo</button>
          </div>
          <div className="bg-surface-dark rounded-xl p-5 border border-white/5">
            <div className="flex items-center gap-6">
              <div className="relative size-32">
                <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="16" fill="none" stroke="#2a3a3c" strokeWidth="4"></circle>
                  <circle cx="18" cy="18" r="16" fill="none" stroke="#13daec" strokeWidth="4" strokeDasharray="45 100" strokeLinecap="round"></circle>
                  <circle cx="18" cy="18" r="16" fill="none" stroke="#a855f7" strokeWidth="4" strokeDasharray="25 100" strokeDashoffset="-48" strokeLinecap="round"></circle>
                  <circle cx="18" cy="18" r="16" fill="none" stroke="#fb923c" strokeWidth="4" strokeDasharray="15 100" strokeDashoffset="-76" strokeLinecap="round"></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xs text-slate-400">Total</span>
                  <span className="text-sm font-bold">4.350</span>
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-primary"></span> Habitação</span>
                  <span className="font-bold">45%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-purple-500"></span> Alimentação</span>
                  <span className="font-bold">25%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-orange-400"></span> Transporte</span>
                  <span className="font-bold">15%</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Budgets Progress */}
        <section className="flex flex-col gap-4">
          <h3 className="text-white text-lg font-bold">Orçamentos Mensais</h3>
          <div className="space-y-3">
            <div className="bg-surface-dark rounded-xl p-4 border border-white/5">
              <div className="flex justify-between items-end mb-2">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg text-primary"><span className="material-symbols-outlined text-lg">shopping_cart</span></div>
                  <div>
                    <p className="text-white text-base font-semibold leading-tight">Supermercado</p>
                    <p className="text-slate-500 text-xs">R$ 300 restantes</p>
                  </div>
                </div>
                <p className="text-white text-sm font-bold">R$ 700 <span className="text-slate-500 font-normal">/ 1k</span></p>
              </div>
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '70%' }}></div>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="flex flex-col gap-4">
          <h3 className="text-white text-lg font-bold">Atividade Recente</h3>
          <div className="bg-surface-dark rounded-xl overflow-hidden border border-white/5 divide-y divide-white/5">
            {INITIAL_TRANSACTIONS.map(t => {
              const cat = CATEGORIES.find(c => c.id === t.categoryId);
              return (
                <div key={t.id} className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/5 p-2 rounded-full text-slate-300">
                      <span className="material-symbols-outlined text-lg">{cat?.icon || 'payments'}</span>
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold">{t.description}</p>
                      <p className="text-slate-500 text-xs">Hoje, 14:30 • {t.payerId === '1' ? 'Ana' : 'Carlos'}</p>
                    </div>
                  </div>
                  <span className="text-white font-bold text-sm">- R$ {t.amount.toFixed(2).replace('.', ',')}</span>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Dashboard;
