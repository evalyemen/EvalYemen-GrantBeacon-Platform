
import React, { useState, useEffect } from 'react';
import { Grant, Language } from '../types.ts';
import { translations } from '../services/i18n.ts';

interface GrantModalProps {
  grant: Grant | null;
  onClose: () => void;
  language?: Language;
}

const GrantModal: React.FC<GrantModalProps> = ({ grant, onClose, language = 'en' }) => {
  const [isSaved, setIsSaved] = useState(false);
  const t = translations[language];

  useEffect(() => {
    if (grant) {
      const savedGrantsRaw = localStorage.getItem('saved_grants');
      const savedGrants: Grant[] = savedGrantsRaw ? JSON.parse(savedGrantsRaw) : [];
      setIsSaved(savedGrants.some(g => g.id === grant.id));
    }
  }, [grant]);

  if (!grant) return null;

  const handleToggleSave = () => {
    const savedGrantsRaw = localStorage.getItem('saved_grants');
    let savedGrants: Grant[] = savedGrantsRaw ? JSON.parse(savedGrantsRaw) : [];

    if (isSaved) {
      savedGrants = savedGrants.filter(g => g.id !== grant.id);
      setIsSaved(false);
    } else {
      savedGrants.push(grant);
      setIsSaved(true);
    }

    localStorage.setItem('saved_grants', JSON.stringify(savedGrants));
    window.dispatchEvent(new Event('savedGrantsUpdated'));
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-[2.5rem] w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col border border-slate-200">
        <div className="relative p-10 border-b border-slate-100 bg-slate-50/50">
          <button 
            onClick={onClose}
            className={`absolute top-6 p-3 rounded-full hover:bg-white transition-colors text-slate-400 hover:text-slate-600 shadow-sm ${language === 'ar' ? 'left-6' : 'right-6'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-100">
              {grant.type}
            </span>
            {grant.isVerified && (
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-700 bg-blue-100 px-3 py-1.5 rounded-xl border border-blue-200 flex items-center space-x-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                  <path fillRule="evenodd" d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-3.946-3.036a.75.75 0 00-1.074-1.047L9.25 10.287 7.847 8.884a.75.75 0 10-1.06 1.061l2 2a.75.75 0 001.06 0l2.5-3.13z" clipRule="evenodd" />
                </svg>
                <span>{t.verifiedFunding}</span>
              </span>
            )}
          </div>
          <h2 className="text-3xl font-black text-slate-900 pr-12 leading-tight tracking-tight">
            {grant.title}
          </h2>
          <div className="flex items-center space-x-2 mt-2">
            <p className="text-xl text-slate-500 font-bold">{grant.donor}</p>
            {grant.isVerified && (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-blue-500">
                <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.49 4.49 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
              </svg>
            )}
          </div>
        </div>
        
        <div className="flex-grow overflow-y-auto p-10 space-y-10 text-start">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{t.estFunding}</p>
              <p className="text-2xl font-black text-blue-600">{grant.amount}</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{t.deadlineLabel}</p>
              <p className="text-2xl font-black text-slate-900">{grant.deadline}</p>
            </div>
          </div>
          
          <section>
            <h4 className={`text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <span className={`w-8 h-1 bg-indigo-500 rounded-full ${language === 'ar' ? 'ml-3' : 'mr-3'}`}></span>
              {t.summary}
            </h4>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              {grant.description}
            </p>
          </section>
          
          <section>
            <h4 className={`text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 flex items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <span className={`w-8 h-1 bg-indigo-500 rounded-full ${language === 'ar' ? 'ml-3' : 'mr-3'}`}></span>
              {t.eligibility}
            </h4>
            <div className="bg-blue-50/30 border-2 border-blue-50 rounded-3xl p-8">
              <p className="text-slate-700 leading-relaxed italic text-lg font-medium">
                {grant.eligibility || (language === 'ar' ? 'يرجى الرجوع لموقع المانح لمزيد من التفاصيل.' : 'Verification required. Please consult official donor documentation.')}
              </p>
            </div>
          </section>
        </div>
        
        <div className="p-10 border-t border-slate-100 bg-white flex flex-col sm:flex-row gap-4">
          <a 
            href={grant.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex-grow bg-[#006699] text-white font-black py-5 rounded-2xl hover:bg-[#005580] transition-all text-center flex items-center justify-center space-x-3 shadow-xl shadow-blue-100 text-sm tracking-widest uppercase"
          >
            <span>{t.visitPortal}</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
          </a>
          <button 
            onClick={handleToggleSave}
            className={`px-8 py-5 border-2 font-black rounded-2xl transition-all flex items-center justify-center space-x-3 text-sm tracking-widest uppercase ${
              isSaved 
                ? 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100' 
                : 'bg-white border-slate-100 text-slate-400 hover:border-slate-300 hover:text-slate-600'
            }`}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              fill={isSaved ? "currentColor" : "none"} 
              stroke="currentColor" 
              strokeWidth={3} 
              className={`w-5 h-5 ${isSaved ? 'text-amber-500' : 'text-slate-300'}`}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
            </svg>
            <span>{isSaved ? t.saved : t.save}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GrantModal;
