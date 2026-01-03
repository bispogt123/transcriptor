
import React from 'react';
import { Link } from 'react-router-dom';
import { Stats } from '../types';

interface LandingPageProps {
  stats: Stats;
}

const LandingPage: React.FC<LandingPageProps> = ({ stats }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center mb-16 md:mb-24">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6">
            Sua Mídia, <span className="text-indigo-600">Elevada</span> ao Próximo Nível.
          </h1>
          <p className="text-base md:text-lg text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0">
            Transcreva áudio e vídeo em segundos. Melhore a resolução de suas imagens e vídeos com o poder da Inteligência Artificial avançada da Gemini.
          </p>
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <Link to="/app" className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 text-center">
              Começar Agora
            </Link>
            <Link to="/dashboard" className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-all text-center">
              Ver Estatísticas
            </Link>
          </div>
        </div>
        <div className="relative hidden md:block">
          <div className="w-full h-[300px] lg:h-[400px] bg-indigo-100 rounded-[2rem] lg:rounded-[3rem] overflow-hidden relative group">
            <img 
              src="https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&q=80&w=800" 
              alt="Transcriptor AI" 
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/40 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 lg:bottom-8 lg:left-8 lg:right-8 glass-effect p-4 lg:p-6 rounded-2xl border border-white/30">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white shrink-0">
                  <i className="fas fa-play text-sm lg:text-base"></i>
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm lg:text-base">Transcrição Instantânea</div>
                  <div className="text-xs lg:text-sm text-slate-600">Acurácia de +99% em múltiplos idiomas</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-24">
        {[
          { icon: 'fa-microphone', color: 'indigo', title: 'Transcrição de Áudio/Vídeo', desc: 'Converta qualquer formato de mídia em texto editável e organizado em segundos.' },
          { icon: 'fa-expand', color: 'emerald', title: 'Upscaling de Vídeo', desc: 'Aumente a resolução dos seus vídeos antigos para 1080p ou 4K com restauração de detalhes.' },
          { icon: 'fa-image', color: 'amber', title: 'Melhoria de Imagens', desc: 'Elimine ruídos, melhore a nitidez e aumente o tamanho das suas fotos instantaneamente.' }
        ].map((feature, i) => (
          <div key={i} className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/50 hover:shadow-2xl transition-shadow">
            <div className={`w-14 h-14 bg-${feature.color}-50 text-${feature.color}-600 rounded-2xl flex items-center justify-center mb-6 text-2xl`}>
              <i className={`fas ${feature.icon}`}></i>
            </div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-slate-500 text-sm md:text-base">{feature.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-indigo-600 rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 text-white text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Nossa Comunidade em Números</h2>
        <div className="grid sm:grid-cols-2 gap-8 md:gap-12 max-w-2xl mx-auto">
          <div>
            <div className="text-4xl md:text-5xl font-black mb-2">{stats.transcriptions.toLocaleString()}</div>
            <div className="text-indigo-200 text-xs md:text-sm font-medium uppercase tracking-wider">Transcrições Feitas</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-black mb-2">{stats.enhancements.toLocaleString()}</div>
            <div className="text-indigo-200 text-xs md:text-sm font-medium uppercase tracking-wider">Melhorias Realizadas</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
