
import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { Goal } from '../types';
import { supabase } from '../supabase';

const Goals: React.FC = () => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'ativas' | 'concluidas'>('ativas');
  const [isNewGoalModalOpen, setIsNewGoalModalOpen] = useState(false);
  const [isAporteModalOpen, setIsAporteModalOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  
  // Form states
  const [newName, setNewName] = useState('');
  const [newTarget, setNewTarget] = useState('');
  const [aporteAmount, setAporteAmount] = useState('');

  // Busca inicial do Supabase
  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('goals')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setGoals(data || []);
    } catch (err) {
      console.error('Erro ao buscar metas:', err);
      // Fallback para dados iniciais em caso de erro na tabela
      setGoals([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddGoal = async () => {
    if (!newName || !newTarget) return;

    const newGoal = {
      name: newName,
      target: parseFloat(newTarget),
      current: 0,
      icon: 'savings',
      completed: false,
      deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 180).toISOString().split('T')[0]
    };

    try {
      const { data, error } = await supabase
        .from('goals')
        .insert([newGoal])
        .select();

      if (error) throw error;
      
      if (data) {
        setGoals([data[0], ...goals]);
      }
      setIsNewGoalModalOpen(false);
      setNewName('');
      setNewTarget('');
      setActiveTab('ativas');
    } catch (err) {
      alert('Erro ao criar meta no banco de dados. Verifique se a tabela "goals" existe.');
      console.error(err);
    }
  };

  const handleOpenAporte = (goal: Goal) => {
    setSelectedGoal(goal);
    setIsAporteModalOpen(true);
    setAporteAmount('');
  };

  const handleConfirmAporte = async () => {
    if (!selectedGoal || !aporteAmount) return;

    const value = parseFloat(aporteAmount);
    const updatedCurrent = (selectedGoal.current || 0) + value;
    const isCompleted = updatedCurrent >= selectedGoal.target;

    try {
      const { error } = await supabase
        .from('goals')
        .update({ 
          current: updatedCurrent,
          completed: isCompleted 
        })
        .eq('id', selectedGoal.id);

      if (error) throw error;

      // Atualiza localmente para rapidez na UI
      setGoals(prev => prev.map(g => 
        g.id === selectedGoal.id 
          ? { ...g, current: updatedCurrent, completed: isCompleted } 
          : g
      ));

      setIsAporteModalOpen(false);
      setSelectedGoal(null);
    } catch (err) {
      alert('Erro ao processar aporte.');
      console.error(err);
    }
  };

  const totalAccumulated = goals.reduce((acc, curr) => acc + (curr.current || 0), 0);
  const filteredGoals = goals.filter(g => activeTab === 'ativas' ? !g.completed : g.completed);

  return (
    <Layout activeTab="wallet">
      <div className="flex flex-col gap-6 px-4 pt-12 pb-6">
        <header className="flex items-center justify-between">
          <h2 className="text-lg font-bold flex-1 text-center">Metas do Casal</h2>
        </header>

        {/* Card de Resumo Financeiro Cloud */}
        <div className="bg-surface-dark rounded-xl p-6 flex flex-col items-center text-center shadow-lg border border-white/5 relative overflow-hidden">
          <div className="absolute top-2 right-2 flex gap-1">
             <div className={`size-1.5 rounded-full ${loading ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`}></div>
          </div>
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
          <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Total em Nuvem</p>
          <p className="text-white text-4xl font-extrabold leading-tight mt-1">
            R$ {totalAccumulated.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <div className="flex items-center gap-1 mt-2 bg-primary/10 px-3 py-1 rounded-full">
            <span className="material-symbols-outlined text-primary text-xs">cloud_done</span>
            <span className="text-primary text-[10px] font-bold uppercase">Sincronizado com Supabase</span>
          </div>
        </div>

        {/* Navegação de Abas */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar">
          <button 
            onClick={() => setActiveTab('ativas')}
            className={`flex h-10 shrink-0 items-center gap-2 rounded-full px-5 transition-all duration-300 ${
              activeTab === 'ativas' 
              ? 'bg-primary shadow-lg shadow-primary/20 text-background-dark' 
              : 'bg-surface-dark border border-white/10 text-slate-300'
            }`}
          >
            <span className={`material-symbols-outlined text-lg ${activeTab === 'ativas' ? 'fill-1' : ''}`}>rocket_launch</span>
            <span className="text-sm font-bold">Ativas ({goals.filter(g => !g.completed).length})</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('concluidas')}
            className={`flex h-10 shrink-0 items-center gap-2 rounded-full px-5 transition-all duration-300 ${
              activeTab === 'concluidas' 
              ? 'bg-primary shadow-lg shadow-primary/20 text-background-dark' 
              : 'bg-surface-dark border border-white/10 text-slate-300'
            }`}
          >
            <span className={`material-symbols-outlined text-lg ${activeTab === 'concluidas' ? 'fill-1' : ''}`}>workspace_premium</span>
            <span className="text-sm font-bold">Concluídas ({goals.filter(g => g.completed).length})</span>
          </button>
        </div>

        {/* Lista de Objetivos com Loading State */}
        <div className="flex flex-col gap-4 pb-28">
          {loading ? (
            // Skeleton Loader
            [1, 2, 3].map(i => (
              <div key={i} className="bg-surface-dark p-5 rounded-[1.5rem] border border-white/5 animate-pulse-soft">
                <div className="flex items-center gap-4 mb-5">
                  <div className="size-12 rounded-2xl bg-surface-highlight"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-surface-highlight rounded w-1/2"></div>
                    <div className="h-3 bg-surface-highlight rounded w-1/3"></div>
                  </div>
                </div>
                <div className="h-3 bg-background-dark rounded-full w-full"></div>
              </div>
            ))
          ) : filteredGoals.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center opacity-40">
              <span className="material-symbols-outlined text-7xl mb-4">cloud_off</span>
              <p className="font-bold text-lg leading-tight px-8">Sem metas {activeTab} no Supabase.</p>
              <button onClick={fetchGoals} className="mt-4 text-primary text-sm font-bold underline">Recarregar</button>
            </div>
          ) : (
            filteredGoals.map((goal) => (
              <div key={goal.id} className="bg-surface-dark p-5 rounded-[1.5rem] border border-white/5 shadow-md hover:border-primary/20 transition-all">
                <div className="flex justify-between items-start mb-5">
                  <div className="flex items-center gap-4">
                    <div className={`size-12 rounded-2xl flex items-center justify-center shadow-inner ${goal.completed ? 'bg-primary text-background-dark' : 'bg-surface-highlight text-primary'}`}>
                      <span className="material-symbols-outlined text-2xl fill-1">{goal.completed ? 'emoji_events' : goal.icon}</span>
                    </div>
                    <div>
                      <p className="text-white font-bold text-lg leading-none mb-1">{goal.name}</p>
                      <p className="text-slate-500 text-[11px] font-bold uppercase tracking-wider">
                        {goal.completed ? 'Conquistado' : (goal.deadline ? `Meta: ${new Date(goal.deadline).toLocaleDateString('pt-BR')}` : 'Ativa')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-2xl font-black ${goal.completed ? 'text-primary' : 'text-white'}`}>
                      {Math.min(100, Math.round((goal.current / goal.target) * 100))}%
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="h-3 w-full bg-background-dark rounded-full overflow-hidden p-[2px]">
                    <div 
                      className="h-full bg-primary shadow-[0_0_15px_rgba(19,218,236,0.4)] transition-all duration-1000 rounded-full" 
                      style={{ width: `${Math.min(100, (goal.current / goal.target) * 100)}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between items-center text-[13px]">
                    <span className="text-primary font-black">R$ {goal.current.toLocaleString('pt-BR')}</span>
                    <span className="text-slate-500 font-bold tracking-tight">alvo: R$ {goal.target.toLocaleString('pt-BR')}</span>
                  </div>
                </div>

                {!goal.completed && (
                  <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                       <div className="flex -space-x-2">
                          <img className="size-7 rounded-full border-2 border-surface-dark" src="https://picsum.photos/seed/ana/100" alt="Ana" />
                          <img className="size-7 rounded-full border-2 border-surface-dark" src="https://picsum.photos/seed/carlos/100" alt="Carlos" />
                       </div>
                       <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Sincronizado</span>
                    </div>
                    <button 
                      onClick={() => handleOpenAporte(goal)}
                      className="flex items-center gap-2 bg-primary text-background-dark px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-tighter shadow-lg shadow-primary/20 active:scale-90 transition-all"
                    >
                      <span className="material-symbols-outlined text-lg">payments</span>
                      Aportar
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
      
      {/* Botão Flutuante Principal */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-full max-w-md px-6 z-40">
        <button 
          onClick={() => setIsNewGoalModalOpen(true)}
          className="w-full bg-primary text-background-dark font-black text-lg h-16 rounded-[1.25rem] shadow-[0_15px_30px_rgba(19,218,236,0.3)] flex items-center justify-center gap-3 active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined font-black text-2xl">add_box</span>
          Novo Objetivo Cloud
        </button>
      </div>

      {/* Modal: Criar Nova Meta */}
      {isNewGoalModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-background-dark/90 backdrop-blur-md px-4 pb-6 transition-all duration-500">
          <div className="w-full max-w-md bg-surface-dark rounded-[2.5rem] p-8 shadow-2xl border border-white/10 animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-black tracking-tight">Novo Sonho no Supabase</h3>
              <button onClick={() => setIsNewGoalModalOpen(false)} className="size-12 flex items-center justify-center bg-surface-highlight rounded-2xl text-slate-400">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-8">
              <div className="relative">
                <label className="text-[11px] font-black text-primary uppercase tracking-[0.2em] absolute -top-3 left-4 bg-surface-dark px-2 z-10">Título da Meta</label>
                <input 
                  type="text" 
                  autoFocus
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Ex: Reserva Cloud ☁️"
                  className="w-full bg-background-dark/50 border-2 border-white/5 rounded-[1.5rem] py-5 px-6 text-white text-lg font-bold focus:border-primary outline-none transition-all"
                />
              </div>

              <div className="relative">
                <label className="text-[11px] font-black text-primary uppercase tracking-[0.2em] absolute -top-3 left-4 bg-surface-dark px-2 z-10">Valor Total (R$)</label>
                <input 
                  type="number" 
                  value={newTarget}
                  onChange={(e) => setNewTarget(e.target.value)}
                  placeholder="25000"
                  className="w-full bg-background-dark/50 border-2 border-white/5 rounded-[1.5rem] py-5 px-6 text-white text-3xl font-black focus:border-primary outline-none transition-all"
                />
              </div>

              <button 
                onClick={handleAddGoal}
                className="w-full bg-primary text-background-dark font-black h-16 rounded-[1.5rem] mt-4 active:scale-95 transition-all shadow-xl shadow-primary/20"
              >
                Salvar no Banco
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Fazer Aporte */}
      {isAporteModalOpen && selectedGoal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-background-dark/90 backdrop-blur-md px-4 pb-6">
          <div className="w-full max-w-md bg-surface-dark rounded-[2.5rem] p-8 shadow-2xl border border-white/10 animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-8 text-center">
              <div className="w-full">
                <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-1">Aporte Cloud para</p>
                <h3 className="text-2xl font-black">{selectedGoal.name}</h3>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex flex-col items-center">
                <div className="flex items-center text-white">
                  <span className="text-2xl font-black mr-3 text-slate-600">R$</span>
                  <input 
                    type="number" 
                    autoFocus
                    value={aporteAmount}
                    onChange={(e) => setAporteAmount(e.target.value)}
                    placeholder="0,00"
                    className="bg-transparent border-none text-6xl font-black focus:ring-0 w-full text-center"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setIsAporteModalOpen(false)}
                  className="flex-1 bg-surface-highlight text-white font-black h-16 rounded-[1.5rem] active:scale-95"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleConfirmAporte}
                  className="flex-[2] bg-primary text-background-dark font-black h-16 rounded-[1.5rem] active:scale-95 shadow-xl shadow-primary/20"
                >
                  Atualizar Cloud
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Goals;
