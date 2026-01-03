
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  onAuth: (type: 'login' | 'register') => void;
}

const Navbar: React.FC<NavbarProps> = ({ onAuth }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 md:h-20 glass-effect border-b border-slate-200/50 z-50 px-4 md:px-12 flex items-center justify-between">
      <Link to="/" className="text-xl md:text-2xl font-black tracking-tighter text-indigo-600 truncate mr-4">
        TRANSCRIPTOR
      </Link>

      <div className="relative">
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-indigo-50 text-slate-600 transition-all focus:outline-none"
          aria-label="Abrir menu"
        >
          <i className={`fas fa-ellipsis-h text-xl transform transition-transform ${isMenuOpen ? 'rotate-90' : ''}`}></i>
        </button>

        {isMenuOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsMenuOpen(false)}></div>
            <div className="absolute right-0 mt-4 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 z-50">
              <div className="p-2 space-y-1">
                <button 
                  onClick={() => { onAuth('register'); setIsMenuOpen(false); }}
                  className="w-full text-left px-4 py-3 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-colors font-medium flex items-center gap-3"
                >
                  <i className="fas fa-user-plus w-5"></i>
                  Cadastre-se
                </button>
                <button 
                  onClick={() => { onAuth('login'); setIsMenuOpen(false); }}
                  className="w-full text-left px-4 py-3 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-colors font-medium flex items-center gap-3"
                >
                  <i className="fas fa-sign-in-alt w-5"></i>
                  Acesse
                </button>
                <a 
                  href="https://chat.whatsapp.com/GyYkTP9DUzl0UiLMF3gU2J?mode=wwt" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full text-left px-4 py-3 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-colors font-medium flex items-center gap-3 border-t border-slate-50 mt-1 pt-3"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <i className="fas fa-gem w-5 text-amber-500"></i>
                  Saiba Sobre Planos
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
