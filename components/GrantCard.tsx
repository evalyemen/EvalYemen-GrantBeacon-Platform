
import React, { useState } from 'react';
import { Grant, GrantStatus, Language } from '../types.ts';
import { translations } from '../services/i18n.ts';

interface GrantCardProps {
  grant: Grant;
  onSelect: (grant: Grant) => void;
  onStatusUpdate?: (status: GrantStatus) => void;
  language?: Language;
}

const GrantCard: React.FC<GrantCardProps> = ({ grant, onSelect, onStatusUpdate, language = 'en' }) => {
  const [isCopied, setIsCopied] = useState(false);
  const t = translations[language];

  const getTypeColor = (type: string) => {
    switch (type?.toLowerCase()) {
      case 'financial': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'technical': return 'bg-sky-50 text-sky-700 border-sky-100';
      case 'assets': return 'bg-violet-50 text-violet-700 border-violet-100';
      case 'training': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'capacity building': return 'bg-rose-50 text-rose-700 border-rose-100';
      case 'development': return 'bg-teal-50 text-teal-700 border-teal-100';
      case 'humanitarian': return 'bg-orange-50 text-orange-700 border-orange-100';
      case 'peace': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'youth empowerment': return 'bg-indigo-50 text-indigo-700 border-indigo-100';
      default: return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  const getStatusColor = (status?: GrantStatus) => {
    switch (status) {
      case 'Preparing': return 'bg-blue-600 text-white';
      case 'Applied': return 'bg-amber-500 text-white';
      case 'Awarded': return 'bg-emerald-600 text-white';
      case 'Closed': return 'bg-slate-400 text-white';
      default: return 'bg-slate-200 text-slate-700';
    }
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(grant.url).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    e.stopPropagation();
    if (onStatusUpdate) {
      onStatusUpdate(e.target.value as GrantStatus);
    }
  };

  return (
    <div 
      onClick={() => onSelect(grant)}
      className={`group bg-white rounded-[2.5rem] border p-8 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all cursor-pointer flex flex-col h-full relative overflow-hidden ${grant.isVerified ? 'border-blue-400 ring-4 ring-blue-50 bg-blue-50/10' : 'border-slate-100 hover:border-blue-200'}`}
    >
      <div className="flex justify-between items-start mb-6">
        <div className="flex flex-col space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-[10px] uppercase font-black px-3 py-1.5 rounded-xl border tracking-widest ${getTypeColor(grant.type)}`}>
              {grant.type}
            </span>
            {onStatusUpdate ? (
              <select 
                value={grant.status || 'Interested'} 
                onClick={(e) => e.stopPropagation()}
                onChange={handleStatusChange}
                className={`text-[10px] font-black px-3 py-1.5 rounded-xl uppercase tracking-widest border-none outline-none appearance-none cursor-pointer ${getStatusColor(grant.status)}`}
              >
                <option value="Interested">{t.statusLabels.Interested}</option>
                <option value="Preparing">{t.statusLabels.Preparing}</option>
                <option value="Applied">{t.statusLabels.Applied}</option>
                <option value="Awarded">{t.statusLabels.Awarded}</option>
                <option value="Closed">{t.statusLabels.Closed}</option>
              </select>
            ) : (
              grant.status && (
                <span className={`text-[10px] font-black px-3 py-1.5 rounded-xl uppercase tracking-widest ${getStatusColor(grant.status)}`}>
                  {t.statusLabels[grant.status] || grant.status}
                </span>
              )
            )}
          </div>
          {grant.isVerified && (
            <div className="flex items-center space-x-2 text-[10px] font-black uppercase text-blue-700 bg-blue-100/50 px-3 py-1.5 rounded-xl border border-blue-200 shadow-sm w-fit">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                <path fillRule="evenodd" d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-3.946-3.036a.75.75 0 00-1.074-1.047L9.25 10.287 7.847 8.884a.75.75 0 10-1.06 1.061l2 2a.75.75 0 001.06 0l2.5-3.13z" clipRule="evenodd" />
              </svg>
              <span>{t.verifiedFunding}</span>
            </div>
          )}
        </div>
        <button 
          onClick={handleShare}
          className="p-3 rounded-2xl bg-slate-50 text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all relative"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
          </svg>
          {isCopied && <span className={`absolute bottom-full mb-3 bg-slate-900 text-white text-[10px] px-3 py-1.5 rounded-lg whitespace-nowrap font-black ${language === 'ar' ? 'right-0' : 'left-1/2 -translate-x-1/2'}`}>{language === 'ar' ? 'تم النسخ!' : 'Copied!'}</span>}
        </button>
      </div>
      
      <h3 className="text-2xl font-black text-slate-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight tracking-tight">
        {grant.title}
      </h3>
      
      <div className="flex items-center space-x-2 mb-6">
        <p className="text-xs font-black text-blue-600/60 uppercase tracking-[0.2em]">{grant.donor}</p>
        {grant.isVerified && (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-blue-500">
            <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.49 4.49 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
          </svg>
        )}
      </div>
      
      <div className="flex-grow">
        <p className="text-slate-600 line-clamp-3 mb-8 leading-relaxed font-medium">
          {grant.description}
        </p>
      </div>
      
      <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
        <div>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.estFunding}</span>
          <p className="text-blue-600 font-black text-lg">{grant.amount}</p>
        </div>
        <div className={`${language === 'ar' ? 'text-left' : 'text-right'}`}>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.deadlineLabel}</span>
          <p className="text-slate-900 font-black text-sm">{grant.deadline}</p>
        </div>
      </div>
    </div>
  );
};

export default GrantCard;
