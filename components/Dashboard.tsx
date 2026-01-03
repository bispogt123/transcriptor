
import React from 'react';
import { Stats } from '../types';

interface DashboardProps {
  stats: Stats;
}

const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-12">
      <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-8">Dashboard de Uso</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-8 md:mb-12">
        <div className="bg-white p-6 md:p-10 rounded-2xl md:rounded-[2rem] border border-slate-200 shadow-xl relative overflow-hidden">
          <div className="absolute -top-4 -right-4 w-24 h-24 md:w-32 md:h-32 bg-indigo-50 rounded-full flex items-center justify-center opacity-50 md:opacity-100">
             <i className="fas fa-microphone text-indigo-300 text-3xl md:text-4xl"></i>
          </div>
          <div className="text-slate-500 font-bold uppercase tracking-widest text-[10px] md:text-xs mb-4">Transcrições Realizadas</div>
          <div className="text-4xl md:text-6xl font-black text-indigo-600 mb-2">{stats.transcriptions}</div>
          <div className="text-slate-400 text-xs md:text-sm font-medium">arquivos processados</div>
        </div>

        <div className="bg-white p-6 md:p-10 rounded-2xl md:rounded-[2rem] border border-slate-200 shadow-xl relative overflow-hidden">
          <div className="absolute -top-4 -right-4 w-24 h-24 md:w-32 md:h-32 bg-emerald-50 rounded-full flex items-center justify-center opacity-50 md:opacity-100">
             <i className="fas fa-expand-arrows-alt text-emerald-300 text-3xl md:text-4xl"></i>
          </div>
          <div className="text-slate-500 font-bold uppercase tracking-widest text-[10px] md:text-xs mb-4">Melhorias de Resolução</div>
          <div className="text-4xl md:text-6xl font-black text-emerald-600 mb-2">{stats.enhancements}</div>
          <div className="text-slate-400 text-xs md:text-sm font-medium">mídias aprimoradas</div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-2xl md:rounded-[2rem] p-6 md:p-8 text-white">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-8">
          <div className="flex-1 text-center lg:text-left">
            <h3 className="text-xl md:text-2xl font-bold mb-4">Precisa de mais poder?</h3>
            <p className="text-slate-400 text-sm md:text-base">Nossos planos Premium oferecem velocidade prioritária, resoluções de até 8K e suporte especializado.</p>
          </div>
          <a 
            href="https://chat.whatsapp.com/GyYkTP9DUzl0UiLMF3gU2J?mode=wwt" 
            target="_blank" 
            className="w-full lg:w-auto bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg text-center"
          >
            Ver Planos VIP
          </a>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
