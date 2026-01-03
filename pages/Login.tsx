
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('casal.financeiro@email.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
        if (data.user) {
          alert('Conta criada com sucesso! Verifique seu e-mail para confirmação (se ativo no Supabase).');
          setIsSignUp(false);
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        onLogin();
        navigate('/dashboard');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Ocorreu um erro na autenticação.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full flex-col max-w-md mx-auto bg-background-dark px-6">
      <header className="py-8">
        <button onClick={() => navigate('/')} className="size-10 flex items-center justify-center rounded-full hover:bg-white/10">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
      </header>

      <main className="flex-1 flex flex-col pt-4">
        <div className="flex flex-col items-center mb-8">
          <div className="size-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-4 text-primary">
            <span className="material-symbols-outlined text-4xl">savings</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">
            {isSignUp ? 'Criar Nova Conta' : 'Juntos nas Finanças'}
          </h1>
          <p className="text-slate-400 text-center text-base max-w-[280px]">
            {isSignUp 
              ? 'Comece hoje a construir o futuro financeiro de vocês.' 
              : 'Gerencie o futuro financeiro do casal em um só lugar.'}
          </p>
        </div>

        {/* Tabs de Alternância */}
        <div className="mb-8 p-1 bg-surface-dark rounded-xl flex gap-1 h-12">
          <button 
            onClick={() => setIsSignUp(false)}
            className={`flex-1 font-bold rounded-lg transition-all ${!isSignUp ? 'bg-surface-highlight text-white shadow-sm' : 'text-slate-500'}`}
          >
            Entrar
          </button>
          <button 
            onClick={() => setIsSignUp(true)}
            className={`flex-1 font-bold rounded-lg transition-all ${isSignUp ? 'bg-surface-highlight text-white shadow-sm' : 'text-slate-500'}`}
          >
            Criar Conta
          </button>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 animate-pulse">
            <span className="material-symbols-outlined text-red-500 text-sm">error</span>
            <p className="text-red-500 text-xs font-bold leading-tight">{errorMsg}</p>
          </div>
        )}

        <form onSubmit={handleAuth} className="flex flex-col gap-5">
          <div className="space-y-1.5">
            <label className="text-sm font-semibold pl-1">E-mail</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">mail</span>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-surface-dark border-0 rounded-xl py-4 pl-12 pr-4 ring-1 ring-transparent focus:ring-2 focus:ring-primary focus:bg-background-dark outline-none transition-all" 
                placeholder="exemplo@email.com" 
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center px-1">
              <label className="text-sm font-semibold">Senha</label>
              {!isSignUp && <button type="button" className="text-xs font-medium text-primary">Esqueceu?</button>}
            </div>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">lock</span>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full bg-surface-dark border-0 rounded-xl py-4 pl-12 pr-12 ring-1 ring-transparent focus:ring-2 focus:ring-primary focus:bg-background-dark outline-none transition-all" 
                placeholder="••••••••" 
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="mt-2 w-full bg-primary hover:bg-primary/90 text-background-dark font-black text-lg h-14 rounded-xl shadow-lg shadow-primary/20 active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {loading ? (
              <>
                <div className="size-5 border-2 border-background-dark/30 border-t-background-dark rounded-full animate-spin"></div>
                <span>Processando...</span>
              </>
            ) : (
              <span>{isSignUp ? 'Criar Minha Conta' : 'Entrar Agora'}</span>
            )}
          </button>
        </form>

        <div className="relative py-8 flex items-center">
          <div className="flex-grow border-t border-slate-800"></div>
          <span className="flex-shrink-0 mx-4 text-slate-500 text-sm">ou redes sociais</span>
          <div className="flex-grow border-t border-slate-800"></div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-3 h-14 bg-surface-dark border border-white/5 rounded-xl hover:bg-surface-highlight transition-colors">
            <img alt="Google" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxpSqeWmMSxGd-54cp-X74bGYf4t1tQkKncQxBHC26cj57UPUgofODCva_FK4I0BnDx4sp0k4ZKYPATVust1vK_JB31x8AiUGfyrHar6T10Ouux21L0XxCEt2KLdX6g69o_hXXuEfmEqHTTn7T5tF2Nu3wHpVFrRkTKXV2qGkC3o6Y7H94xiTrMiDY0dT_wKVpfmAde9Av74R-VbVxysSOi6hGivGieqJKjOX-J7WDvHSyoU20kVLpOtvCwS_82tRPXpF-4gYYKQ" />
            <span className="font-semibold text-sm">Google</span>
          </button>
          <button className="flex items-center justify-center gap-3 h-14 bg-white text-black rounded-xl hover:bg-slate-200 transition-colors">
            <span className="material-symbols-outlined text-xl">ios</span>
            <span className="font-semibold text-sm">Apple</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default Login;
