
import React from 'react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'login' | 'register';
  onSwitch: (type: 'login' | 'register') => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, type, onSwitch }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="bg-white w-full max-w-md rounded-2xl md:rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-200 my-auto">
        <div className="p-6 md:p-10 max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">
              {type === 'login' ? 'Acesse sua conta' : 'Crie sua conta'}
            </h2>
            <button onClick={onClose} className="w-8 h-8 md:w-10 md:h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-colors">
              <i className="fas fa-times"></i>
            </button>
          </div>

          <form className="space-y-4 md:space-y-6" onSubmit={(e) => e.preventDefault()}>
            {type === 'register' && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">Nome Completo</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 md:px-5 md:py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" 
                  placeholder="Seu nome"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">Email</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 md:px-5 md:py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" 
                placeholder="seu@email.com"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">Senha</label>
              <input 
                type="password" 
                className="w-full px-4 py-3 md:px-5 md:py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" 
                placeholder="••••••••"
              />
            </div>

            <button className="w-full py-4 md:py-5 bg-indigo-600 text-white rounded-xl md:rounded-2xl font-bold shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all mt-4">
              {type === 'login' ? 'Entrar' : 'Cadastrar'}
            </button>
          </form>

          <div className="mt-6 md:mt-8 text-center">
            <p className="text-slate-500 text-sm">
              {type === 'login' ? 'Ainda não tem conta?' : 'Já possui conta?'}
              <button 
                onClick={() => onSwitch(type === 'login' ? 'register' : 'login')}
                className="ml-2 text-indigo-600 font-bold hover:underline"
              >
                {type === 'login' ? 'Cadastre-se' : 'Acesse aqui'}
              </button>
            </p>
          </div>
        </div>
        
        <div className="bg-slate-50 p-4 md:p-6 border-t border-slate-100 flex items-center justify-center gap-4 md:gap-6">
          <button className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-all">
            <i className="fab fa-google"></i>
          </button>
          <button className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-all">
            <i className="fab fa-apple"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
