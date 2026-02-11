
import React, { useState, useEffect } from 'react';
import { Grant, Language } from '../types.ts';
import { translations } from '../services/i18n.ts';
import Logo from './Logo.tsx';

interface HeaderProps {
  onViewChange: (view: 'search' | 'saved' | 'admin') => void;
  activeView: 'search' | 'saved' | 'admin';
  hideAdmin?: boolean;
  language: Language;
  onLanguageToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  onViewChange, 
  activeView, 
  hideAdmin = false, 
  language,
  onLanguageToggle 
}) => {
  const [savedCount, setSavedCount] = useState(0);
  const t = translations[language];

  const updateCount = () => {
    const savedGrantsRaw = localStorage.getItem('saved_grants');
    if (savedGrantsRaw) {
      try {
        const saved: Grant[] = JSON.parse(savedGrantsRaw);
        setSavedCount(saved.length);
      } catch (e) {
        setSavedCount(0);
      }
    } else {
      setSavedCount(0);
    }
  };

  useEffect(() => {
    updateCount();
    window.addEventListener('savedGrantsUpdated', updateCount);
    return () => window.removeEventListener('savedGrantsUpdated', updateCount);
  }, []);

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => onViewChange('search')}>
            <Logo className="w-12 h-8 group-hover:scale-110 transition-transform" />
            <div className={`border-slate-200 pl-3 ${language === 'ar' ? 'border-r pr-3 border-l-0' : 'border-l pl-3'}`}>
              <h1 className="text-xl font-black text-[#006699] tracking-tight leading-none">EvalYemen</h1>
              <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">GrantBeacon Portal</p>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-1 items-center">
            <button 
              onClick={() => onViewChange('search')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${activeView === 'search' ? 'bg-[#006699] text-white shadow-lg shadow-blue-100' : 'text-slate-600 hover:bg-slate-50 hover:text-[#006699]'}`}
            >
              {t.discovery}
            </button>
            <button 
              onClick={() => onViewChange('saved')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center space-x-2 ${activeView === 'saved' ? 'bg-[#006699] text-white shadow-lg shadow-blue-100' : 'text-slate-600 hover:bg-slate-50 hover:text-[#006699]'}`}
            >
              <span>{t.pipeline}</span>
              {savedCount > 0 && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-black ${activeView === 'saved' ? 'bg-white text-[#006699]' : 'bg-indigo-100 text-indigo-600'}`}>
                  {savedCount}
                </span>
              )}
            </button>
            {!hideAdmin && (
              <>
                <div className="w-px h-6 bg-slate-200 mx-2"></div>
                <button 
                  onClick={() => onViewChange('admin')}
                  className={`px-4 py-2 rounded-xl text-sm font-black transition-all flex items-center space-x-2 border-2 ${activeView === 'admin' ? 'bg-slate-900 text-white border-slate-900 shadow-lg' : 'text-slate-400 border-transparent hover:border-slate-200 hover:text-slate-900'}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                  </svg>
                  <span>{t.adminGateway}</span>
                </button>
              </>
            )}
          </nav>
          
          <div className="flex items-center space-x-4">
            <button 
              onClick={onLanguageToggle}
              className="px-3 py-1.5 rounded-lg border-2 border-slate-100 text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-colors"
            >
              {language === 'en' ? 'العربية' : 'English'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
