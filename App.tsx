
import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { db, updateStats, getStats } from './firebase';
import { ServiceType, Stats } from './types';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import ToolSection from './components/ToolSection';
import LandingPage from './components/LandingPage';
import AuthModal from './components/AuthModal';

const App: React.FC = () => {
  const [stats, setStats] = useState<Stats>({ transcriptions: 0, enhancements: 0 });
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authType, setAuthType] = useState<'login' | 'register'>('login');

  const fetchStats = async () => {
    const currentStats = await getStats();
    setStats(currentStats);
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 30000); // Poll for stats
    return () => clearInterval(interval);
  }, []);

  const openAuth = (type: 'login' | 'register') => {
    setAuthType(type);
    setIsAuthOpen(true);
  };

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar onAuth={openAuth} />
        
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<LandingPage stats={stats} />} />
            <Route path="/app" element={<ToolSection onProcess={() => fetchStats()} />} />
            <Route path="/dashboard" element={<Dashboard stats={stats} />} />
          </Routes>
        </main>

        <AuthModal 
          isOpen={isAuthOpen} 
          onClose={() => setIsAuthOpen(false)} 
          type={authType} 
          onSwitch={(type) => setAuthType(type)}
        />

        <footer className="bg-white border-t border-slate-200 py-8 px-4">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-xl font-bold text-indigo-600">TRANSCRIPTOR</div>
            <div className="text-slate-500 text-sm">© 2024 TRANSCRIPTOR. Todos os direitos reservados.</div>
            <div className="flex gap-6">
              <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors"><i className="fab fa-twitter"></i></a>
              <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors"><i className="fab fa-linkedin"></i></a>
              <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors"><i className="fab fa-github"></i></a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
