
import React from 'react';
import Logo from './Logo.tsx';
import { Language } from '../types.ts';
import { translations } from '../services/i18n.ts';

interface FooterProps {
  onViewChange: (view: 'search' | 'saved' | 'admin') => void;
  hideAdmin?: boolean;
  language?: Language;
}

const Footer: React.FC<FooterProps> = ({ onViewChange, hideAdmin = false, language = 'en' }) => {
  const t = translations[language];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (view: 'search' | 'saved' | 'admin') => {
    onViewChange(view);
    scrollToTop();
  };

  return (
    <footer className="bg-slate-900 text-slate-400 py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-white p-1.5 rounded-lg">
                <Logo className="w-10 h-6" />
              </div>
              <div className={`${language === 'ar' ? 'border-r border-slate-700 pr-3 mr-3' : 'border-l border-slate-700 pl-3 ml-3'}`}>
                <h3 className="text-white text-lg font-black tracking-tight leading-none">EvalYemen</h3>
                <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Strategic GrantBeacon</p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-relaxed mb-8 font-medium">
              EvalYemen GrantBeacon is the leading intelligence platform for humanitarian and development organizations in Yemen and the Global South, bridging the gap between innovative NGOs and verified global funding.
            </p>
            <div className="flex flex-wrap gap-4">
              {/* Website */}
              <a href="https://evalyemen.org/" target="_blank" rel="noopener noreferrer" title="Official Website" className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
              </a>
              {/* Twitter / X */}
              <a href="https://twitter.com/evalyemen" target="_blank" rel="noopener noreferrer" title="Twitter / X" className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.292 19.49h2.039L6.486 3.24H4.298L17.61 20.643z"/></svg>
              </a>
              {/* LinkedIn */}
              <a href="https://linkedin.com/in/evalyemen" target="_blank" rel="noopener noreferrer" title="LinkedIn" className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.763z"/></svg>
              </a>
              {/* Facebook */}
              <a href="https://facebook.com/evalyemen" target="_blank" rel="noopener noreferrer" title="Facebook" className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.597 0 0 .597 0 1.325v21.351C0 23.403.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.325-.597 1.325-1.324V1.325C24 .597 23.403 0 22.675 0z"/></svg>
              </a>
              {/* Join Network */}
              <a href="http://shorturl.at/fjlnT" target="_blank" rel="noopener noreferrer" title="Join EvalYemen Network" className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-[#006699] hover:text-white transition-all group/join">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a5.97 5.97 0 00-.941 3.197m12 0a5.97 5.97 0 00-.941-3.197M12 6a3 3 0 110-6 3 3 0 010 6zm6 5.25a3 3 0 11-6 0 3 3 0 016 0zm-12 0a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-black uppercase text-xs tracking-widest mb-6">Discovery Hub</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><button onClick={() => handleNav('search')} className="hover:text-blue-400 transition-colors">Strategic Search</button></li>
              <li><button onClick={() => handleNav('saved')} className="hover:text-blue-400 transition-colors">Grant Pipeline</button></li>
              <li><button onClick={() => handleNav('search')} className="hover:text-blue-400 transition-colors">Verified Donors</button></li>
            </ul>
          </div>
          
          {!hideAdmin && (
            <div>
              <h4 className="text-white font-black uppercase text-xs tracking-widest mb-6">Admin Access</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li>
                  <button 
                    onClick={() => handleNav('admin')} 
                    className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 font-black"
                  >
                    <span>Admin Gateway Login</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                  </button>
                </li>
                <li><button onClick={() => handleNav('admin')} className="hover:text-blue-400 transition-colors">Security Protocols</button></li>
                <li><button onClick={() => handleNav('admin')} className="hover:text-blue-400 transition-colors">Admin Documentation</button></li>
              </ul>
            </div>
          )}
        </div>

        {/* Strategic Framework Section */}
        <div className="mb-20 pt-16 border-t border-slate-800">
          <h4 className="text-white font-black uppercase text-xs tracking-[0.4em] mb-10 text-center opacity-60">
            {t.pillars.title}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-800/40 p-8 rounded-3xl border border-slate-800 group hover:border-blue-500/50 transition-all">
              <div className="w-10 h-10 bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
              </div>
              <h5 className="text-white font-black text-sm uppercase tracking-widest mb-3">{t.pillars.discoveryHub.label}</h5>
              <p className="text-xs leading-relaxed text-slate-500 font-medium">{t.pillars.discoveryHub.purpose}</p>
            </div>
            
            <div className="bg-slate-800/40 p-8 rounded-3xl border border-slate-800 group hover:border-blue-500/50 transition-all">
              <div className="w-10 h-10 bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
              <h5 className="text-white font-black text-sm uppercase tracking-widest mb-3">{t.pillars.strategicSearch.label}</h5>
              <p className="text-xs leading-relaxed text-slate-500 font-medium">{t.pillars.strategicSearch.purpose}</p>
            </div>
            
            <div className="bg-slate-800/40 p-8 rounded-3xl border border-slate-800 group hover:border-blue-500/50 transition-all">
              <div className="w-10 h-10 bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h5 className="text-white font-black text-sm uppercase tracking-widest mb-3">{t.pillars.grantPipeline.label}</h5>
              <p className="text-xs leading-relaxed text-slate-500 font-medium">{t.pillars.grantPipeline.purpose}</p>
            </div>
            
            <div className="bg-slate-800/40 p-8 rounded-3xl border border-slate-800 group hover:border-blue-500/50 transition-all">
              <div className="w-10 h-10 bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <h5 className="text-white font-black text-sm uppercase tracking-widest mb-3">{t.pillars.verifiedDonors.label}</h5>
              <p className="text-xs leading-relaxed text-slate-500 font-medium">{t.pillars.verifiedDonors.purpose}</p>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs font-bold uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} EvalYemen. {t.legal.rights}</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="https://evalyemen.org/privacy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{t.legal.privacy}</a>
            <a href="https://evalyemen.org/terms" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{t.legal.terms}</a>
            <a href="mailto:info@evalyemen.org?subject=[GrantBeacon Support] Inquiry from NGO Portal" className="hover:text-white transition-colors flex items-center">
              <svg className="w-3.5 h-3.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              {t.legal.support}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
