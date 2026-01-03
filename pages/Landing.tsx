
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-background-dark">
      <div className="relative w-full h-[55vh] flex flex-col justify-end overflow-hidden rounded-b-[2rem]">
        <div 
          className="absolute inset-0 w-full h-full bg-center bg-no-repeat bg-cover" 
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1591115765373-520b7a2d7a57?auto=format&fit=crop&q=80&w=800")' }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-black/20"></div>
        <div className="absolute top-0 w-full pt-12 px-6 flex justify-center">
          <div className="flex items-center gap-2 bg-background-dark/30 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
            <span className="material-symbols-outlined text-primary text-xl">savings</span>
            <span className="text-white text-sm font-bold tracking-wide">DuoFinance</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col flex-1 -mt-8 relative z-10 bg-background-dark rounded-t-3xl pt-8">
        <div className="px-6 pb-2 text-center">
          <h1 className="text-white tracking-tight text-[32px] font-extrabold leading-[1.15]">
            Conquistem seus <span className="text-primary">sonhos</span> juntos.
          </h1>
          <p className="text-slate-400 text-base font-medium mt-3 px-4">
            A maneira mais simples de organizar as finanças a dois e construir um futuro sólido.
          </p>
        </div>

        <div className="flex-1 flex flex-col justify-center py-6">
          <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory px-6 gap-4 pb-4">
            <div className="snap-center shrink-0 flex flex-col gap-3 rounded-xl bg-surface-dark p-5 min-w-[200px] w-[220px] shadow-sm border border-white/5">
              <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">favorite</span>
              </div>
              <div>
                <p className="text-white text-lg font-bold">Planejem Juntos</p>
                <p className="text-slate-400 text-sm mt-1">Definam metas e alcancem sonhos em casal.</p>
              </div>
            </div>
            <div className="snap-center shrink-0 flex flex-col gap-3 rounded-xl bg-surface-dark p-5 min-w-[200px] w-[220px] shadow-sm border border-white/5">
              <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">pie_chart</span>
              </div>
              <div>
                <p className="text-white text-lg font-bold">Gastos Claros</p>
                <p className="text-slate-400 text-sm mt-1">Visualizem despesas de forma transparente.</p>
              </div>
            </div>
          </div>
          <div className="flex w-full flex-row items-center justify-center gap-2 pt-2">
            <div className="h-2 w-6 rounded-full bg-primary"></div>
            <div className="h-2 w-2 rounded-full bg-slate-700"></div>
            <div className="h-2 w-2 rounded-full bg-slate-700"></div>
          </div>
        </div>

        <div className="flex flex-col px-6 pb-8 gap-3 w-full">
          <button 
            onClick={() => navigate('/login')}
            className="flex w-full cursor-pointer items-center justify-center rounded-xl h-14 px-5 bg-primary text-background-dark text-lg font-bold transition-all shadow-[0_0_20px_rgba(19,218,236,0.3)] active:scale-95"
          >
            Começar Agora
          </button>
          <button 
            onClick={() => navigate('/login')}
            className="flex w-full cursor-pointer items-center justify-center rounded-xl h-14 px-5 bg-transparent border border-slate-700 text-white text-base font-bold hover:bg-white/5 active:scale-95"
          >
            Já tenho uma conta
          </button>
        </div>
      </div>
    </div>
  );
};

export default Landing;
