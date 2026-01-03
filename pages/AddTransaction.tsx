
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES, USERS } from '../constants';

const AddTransaction: React.FC = () => {
  const navigate = useNavigate();
  const [type, setType] = useState<'Despesa' | 'Receita'>('Despesa');
  const [amount, setAmount] = useState('128,50');
  const [payer, setPayer] = useState(USERS[0].id);
  const [category, setCategory] = useState('1');

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-background-dark text-white relative">
      <header className="flex items-center justify-between px-4 py-3 sticky top-0 z-20 bg-background-dark/95 backdrop-blur-md">
        <button onClick={() => navigate(-1)} className="size-10 flex items-center justify-center rounded-full hover:bg-white/10">
          <span className="material-symbols-outlined">close</span>
        </button>
        <h2 className="text-lg font-bold">Adicionar Transação</h2>
        <button onClick={() => navigate('/dashboard')} className="px-2 text-primary font-bold">Salvar</button>
      </header>

      <main className="flex-1 flex flex-col px-5 pb-32 no-scrollbar overflow-y-auto">
        {/* Toggle Type */}
        <div className="flex py-4 justify-center">
          <div className="flex w-full bg-surface-dark p-1.5 rounded-xl h-12">
            <button 
              onClick={() => setType('Despesa')}
              className={`flex-1 font-bold text-sm rounded-lg transition-all ${type === 'Despesa' ? 'bg-surface-highlight text-white' : 'text-slate-500'}`}
            >
              Despesa
            </button>
            <button 
              onClick={() => setType('Receita')}
              className={`flex-1 font-bold text-sm rounded-lg transition-all ${type === 'Receita' ? 'bg-surface-highlight text-primary' : 'text-slate-500'}`}
            >
              Receita
            </button>
          </div>
        </div>

        {/* Amount */}
        <div className="flex flex-col items-center justify-center py-6">
          <div className="flex items-baseline relative">
            <span className="text-3xl font-bold mr-2 text-slate-500">R$</span>
            <input 
              type="text" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-transparent border-none p-0 text-[56px] font-extrabold text-center w-full max-w-[280px] focus:ring-0 placeholder-slate-800"
            />
          </div>
        </div>

        {/* Payer Selection */}
        <div className="flex flex-col items-center py-5">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">QUEM PAGOU?</p>
          <div className="flex gap-8 justify-center w-full">
            {USERS.map(u => (
              <button 
                key={u.id}
                onClick={() => setPayer(u.id)}
                className={`flex flex-col items-center gap-3 transition-all ${payer === u.id ? 'opacity-100' : 'opacity-40'}`}
              >
                <div className={`relative p-1 rounded-full border-[3px] transition-all ${payer === u.id ? 'border-primary' : 'border-transparent'}`}>
                  <img src={u.avatar} className="size-16 rounded-full border-4 border-background-dark" alt={u.name} />
                  {payer === u.id && (
                    <div className="absolute bottom-0 right-0 bg-primary text-background-dark rounded-full p-1 border-4 border-background-dark flex items-center justify-center shadow-sm">
                      <span className="material-symbols-outlined text-[14px] font-bold">check</span>
                    </div>
                  )}
                </div>
                <span className={`text-sm font-bold ${payer === u.id ? 'text-primary' : 'text-slate-400'}`}>{u.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="mt-6">
          <div className="flex justify-between items-center mb-4">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Categoria</label>
            <button className="text-xs font-bold text-primary">Ver todas</button>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-5 px-5">
            {CATEGORIES.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className="flex flex-col items-center gap-2 min-w-[76px]"
              >
                <div className={`size-16 rounded-2xl flex items-center justify-center transition-all ${category === cat.id ? 'bg-primary text-background-dark' : 'bg-surface-dark text-slate-500'}`}>
                  <span className="material-symbols-outlined text-[28px]">{cat.icon}</span>
                </div>
                <span className={`text-[10px] font-bold ${category === cat.id ? 'text-primary' : 'text-slate-500'}`}>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Form Inputs */}
        <div className="flex flex-col gap-4 mt-8">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-surface-dark border border-white/5">
            <div className="size-10 rounded-full bg-surface-highlight flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">edit_note</span>
            </div>
            <div className="flex-1">
              <label className="block text-[10px] uppercase font-bold text-slate-500">Descrição</label>
              <input type="text" placeholder="Ex: Jantar de sábado" className="w-full bg-transparent border-none p-0 text-white focus:ring-0 placeholder-slate-600" />
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-surface-dark border border-white/5">
            <div className="size-10 rounded-full bg-surface-highlight flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">calendar_month</span>
            </div>
            <div className="flex-1">
              <label className="block text-[10px] uppercase font-bold text-slate-500">Data</label>
              <input type="date" defaultValue="2023-10-24" className="w-full bg-transparent border-none p-0 text-white focus:ring-0" />
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button className="flex-1 flex items-center justify-center gap-2 p-3.5 rounded-xl border border-dashed border-slate-700 text-slate-400">
            <span className="material-symbols-outlined text-[20px]">attach_file</span>
            <span className="text-sm font-semibold">Comprovante</span>
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 p-3.5 rounded-xl border border-dashed border-slate-700 text-slate-400">
            <span className="material-symbols-outlined text-[20px]">notes</span>
            <span className="text-sm font-semibold">Nota</span>
          </button>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 w-full p-5 z-30 bg-gradient-to-t from-background-dark via-background-dark pt-10">
        <button 
          onClick={() => navigate('/dashboard')}
          className="w-full h-14 rounded-2xl bg-primary text-background-dark font-extrabold text-lg shadow-xl shadow-primary/20 flex items-center justify-center gap-2.5 active:scale-[0.98]"
        >
          <span>Salvar Transação</span>
          <span className="material-symbols-outlined font-bold">check_circle</span>
        </button>
      </div>
    </div>
  );
};

export default AddTransaction;
