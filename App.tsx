
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import GrantCard from './components/GrantCard.tsx';
import GrantModal from './components/GrantModal.tsx';
import AdminDashboard from './components/AdminDashboard.tsx';
import Logo from './components/Logo.tsx';
import { searchGrants } from './services/geminiService.ts';
import { translations } from './services/i18n.ts';
import { Grant, SearchResult, GrantCategory, Region, GrantStatus, Language, User } from './types.ts';

// --- STRATEGIC DIRECTORY ---
const AUTHORIZED_DIRECTORY: Record<string, { name: string; role: 'Admin' | 'Editor' | 'Viewer'; pass: string }> = {
  'info@evalyemen.org': { name: 'Super Admin', role: 'Admin', pass: 'admin' },
  'nashwan.almoliki@gmail.com': { name: 'Nashwan Al-Moliki', role: 'Viewer', pass: 'yemen2025' },
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const raw = sessionStorage.getItem('evalyemen_active_user');
    return raw ? JSON.parse(raw) : null;
  });

  const [hasPaidKey, setHasPaidKey] = useState<boolean>(false);

  useEffect(() => {
    const checkKey = async () => {
      // @ts-ignore
      if (window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function') {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasPaidKey(selected);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    // @ts-ignore
    if (window.aistudio && typeof window.aistudio.openSelectKey === 'function') {
      await window.aistudio.openSelectKey();
      setHasPaidKey(true); // Assume success per guidelines to avoid race condition
      setError(null);
    }
  };

  const isPublicMode = useMemo(() => currentUser?.role === 'Viewer', [currentUser]);

  const [language, setLanguage] = useState<Language>(() => {
    const stored = localStorage.getItem('pref_lang');
    return (stored as Language) || 'en';
  });

  const t = translations[language];

  const [view, setView] = useState<'search' | 'saved' | 'admin'>('search');
  const [pipelineStage, setPipelineStage] = useState<GrantStatus | 'All'>('All');
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<SearchResult | null>(null);
  const [savedGrants, setSavedGrants] = useState<Grant[]>([]);
  const [adminGrants, setAdminGrants] = useState<Grant[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [selectedGrant, setSelectedGrant] = useState<Grant | null>(null);
  
  const [activeCategories, setActiveCategories] = useState<GrantCategory[]>([GrantCategory.ALL]);
  const [activeRegions, setActiveRegions] = useState<Region[]>([Region.GLOBAL]);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const currentGrants = useMemo(() => {
    if (view === 'search') return results?.grants || [];
    if (view === 'saved') {
      if (pipelineStage === 'All') return savedGrants;
      return savedGrants.filter(g => (g.status || 'Interested') === pipelineStage);
    }
    return [];
  }, [view, results, savedGrants, pipelineStage]);

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    localStorage.setItem('pref_lang', language);
  }, [language]);

  const toggleLanguage = () => setLanguage(prev => prev === 'en' ? 'ar' : 'en');

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (isPublicMode) {
        if (hash === 'pipeline') setView('saved');
        else setView('search');
        return;
      }
      if (hash === 'admin') setView('admin');
      else if (hash === 'pipeline') setView('saved');
      else setView('search');
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [isPublicMode]);

  const changeView = (newView: 'search' | 'saved' | 'admin') => {
    if (isPublicMode && newView === 'admin') return;
    setView(newView);
    if (newView === 'admin') window.location.hash = 'admin';
    else if (newView === 'saved') window.location.hash = 'pipeline';
    else window.location.hash = '';
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const emailKey = loginEmail.toLowerCase().trim();
    
    const dirEntry = AUTHORIZED_DIRECTORY[emailKey];
    if (dirEntry) {
      if (dirEntry.pass === loginPassword) {
        const user: User = { id: `dir-${emailKey}`, name: dirEntry.name, email: emailKey, role: dirEntry.role, createdAt: Date.now() };
        setCurrentUser(user);
        sessionStorage.setItem('evalyemen_active_user', JSON.stringify(user));
        setLoginError('');
        return;
      }
    }

    const storedUsers = localStorage.getItem('evalyemen_user_registry');
    const registry: User[] = storedUsers ? JSON.parse(storedUsers) : [];
    const localUser = registry.find(u => u.email.toLowerCase() === emailKey && u.password === loginPassword);
    
    if (localUser) {
      setCurrentUser(localUser);
      sessionStorage.setItem('evalyemen_active_user', JSON.stringify(localUser));
      setLoginError('');
    } else {
      setLoginError(language === 'ar' ? 'بيانات الاعتماد غير صالحة.' : 'Invalid credentials. Please contact your portal administrator.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('evalyemen_active_user');
    setCurrentUser(null);
    window.location.hash = '';
  };

  const refreshSavedGrants = useCallback(() => {
    const raw = localStorage.getItem('saved_grants');
    if (raw) try { setSavedGrants(JSON.parse(raw)); } catch (e) { setSavedGrants([]); }
  }, []);

  const refreshAdminGrants = useCallback(() => {
    const raw = localStorage.getItem('admin_managed_grants');
    if (raw) try { setAdminGrants(JSON.parse(raw)); } catch (e) { setAdminGrants([]); }
  }, []);

  useEffect(() => {
    refreshSavedGrants();
    refreshAdminGrants();
    window.addEventListener('savedGrantsUpdated', refreshSavedGrants);
    window.addEventListener('adminGrantsUpdated', refreshAdminGrants);
    return () => {
      window.removeEventListener('savedGrantsUpdated', refreshSavedGrants);
      window.removeEventListener('adminGrantsUpdated', refreshAdminGrants);
    };
  }, [refreshSavedGrants, refreshAdminGrants]);

  const toggleCategory = (cat: GrantCategory) => {
    if (view !== 'search') changeView('search');
    if (cat === GrantCategory.ALL) { setActiveCategories([GrantCategory.ALL]); return; }
    setActiveCategories(prev => {
      const next = prev.filter(c => c !== GrantCategory.ALL);
      return next.includes(cat) ? (next.length === 1 ? [GrantCategory.ALL] : next.filter(c => c !== cat)) : [...next, cat];
    });
  };

  const toggleRegion = (reg: Region) => {
    if (view !== 'search') changeView('search');
    if (reg === Region.GLOBAL) { setActiveRegions([Region.GLOBAL]); return; }
    setActiveRegions(prev => {
      const next = prev.filter(r => r !== Region.GLOBAL);
      return next.includes(reg) ? (next.length === 1 ? [Region.GLOBAL] : next.filter(r => r !== reg)) : [...next, reg];
    });
  };

  const handleSearch = useCallback(async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    // Check key status before search
    // @ts-ignore
    const selected = await window.aistudio.hasSelectedApiKey();
    if (!selected) {
      setError(language === 'ar' ? 'يرجى تفعيل مفتاح الوصول الاستراتيجي للبحث.' : 'Discovery engine requires an active Strategic Access Key.');
      return;
    }

    changeView('search');
    setIsLoading(true);
    setError(null);
    try {
      const location = await new Promise<{ lat: number; lng: number } | undefined>((resolve) => {
        navigator.geolocation.getCurrentPosition(
          (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
          () => resolve(undefined), { timeout: 5000 }
        );
      });
      const catList = activeCategories.includes(GrantCategory.ALL) ? '' : activeCategories.join(', ');
      const regList = activeRegions.includes(Region.GLOBAL) ? Region.GLOBAL : activeRegions.join(', ');
      const finalQuery = query.trim() ? `${query} in ${regList} ${catList}` : `Open and upcoming grants for NGOs in ${regList} ${catList}`;
      
      const data = await searchGrants(finalQuery, language, location);
      const curated = adminGrants.filter(g => activeCategories.includes(GrantCategory.ALL) || activeCategories.includes(g.type as GrantCategory));
      setResults({ ...data, grants: [...curated, ...data.grants] });
    } catch (err: any) {
      if (err.message === 'AUTH_REQUIRED') {
        setHasPaidKey(false);
        setError(language === 'ar' ? 'يتطلب البحث مفتاحاً مدفوعاً. يرجى إعادة اختيار المفتاح.' : 'Real-time search requires a Paid Strategic Key. Please re-select your key.');
      } else {
        setError(language === 'ar' ? 'تعذر إتمام البحث. تأكد من تفعيل الفوترة في مشروعك.' : 'Discovery engine failed. Ensure your selected API key has active billing.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [query, activeRegions, activeCategories, adminGrants, language]);

  const updateGrantStatus = (grantId: string, newStatus: GrantStatus) => {
    const updated = savedGrants.map(g => g.id === grantId ? { ...g, status: newStatus } : g);
    setSavedGrants(updated);
    localStorage.setItem('saved_grants', JSON.stringify(updated));
    window.dispatchEvent(new Event('savedGrantsUpdated'));
  };

  if (!currentUser) {
    return (
      <div className="fixed inset-0 bg-slate-900 flex flex-col items-center justify-center p-6 z-[9999]">
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-blue-600/10 blur-[150px] -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-indigo-600/10 blur-[150px] translate-x-1/2 translate-y-1/2"></div>
        <div className="w-full max-w-md relative z-10">
          <div className="text-center mb-10">
            <div className="bg-white p-5 rounded-[2rem] inline-block mb-6 shadow-2xl scale-110"><Logo className="w-20 h-12" /></div>
            <h1 className="text-white text-3xl font-black mb-2">EvalYemen Strategic Portal</h1>
            <p className="text-blue-400/60 text-[10px] font-black uppercase tracking-[0.4em]">Secure Identity Gateway</p>
          </div>
          <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/10">
            <div className="p-10">
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-2 block">Identity Email</label>
                  <input type="email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} placeholder="name@organization.org" className="w-full p-4 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white transition-all font-medium outline-none" required />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-2 block">Security Password</label>
                  <input type="password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="••••••••" className="w-full p-4 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white transition-all font-medium outline-none" required />
                </div>
                {loginError && <div className="bg-red-50 text-red-500 text-[10px] font-black uppercase p-3 rounded-xl text-center border border-red-100 animate-in shake">{loginError}</div>}
                <button type="submit" className="w-full bg-[#006699] text-white font-black py-5 rounded-2xl hover:bg-[#005580] transition-all shadow-xl uppercase tracking-widest text-sm">ENTER PORTAL</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfdfe]">
      <Header onViewChange={changeView} activeView={view as any} hideAdmin={isPublicMode} language={language} onLanguageToggle={toggleLanguage} />
      <main className="flex-grow pb-24">
        {view === 'admin' ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12"><AdminDashboard onClose={() => changeView('search')} onLogout={handleLogout} /></div>
        ) : (
          <>
            {view === 'search' && (
              <section className="bg-gradient-to-b from-[#006699] to-blue-900 py-24 px-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] -ml-48 -mb-48"></div>
                
                <div className="max-w-4xl mx-auto text-center relative z-10">
                  <h2 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1]">{t.heroTitle} <br/><span className="text-blue-200">{t.heroTitleSpan}</span></h2>
                  <p className="text-blue-100 text-xl mb-12 max-w-2xl mx-auto opacity-90">{t.heroSub}</p>
                  
                  {!hasPaidKey && (
                    <div className="mb-10 max-w-lg mx-auto bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-[2rem] shadow-2xl animate-in fade-in slide-in-from-top-4">
                      <p className="text-blue-200 text-xs font-black uppercase tracking-widest mb-4">Strategic Authorization Required</p>
                      <button 
                        onClick={handleSelectKey}
                        className="bg-white text-[#006699] px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl hover:bg-blue-50 transition-all flex items-center justify-center gap-2 mx-auto"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
                        Link Paid Strategic Key
                      </button>
                      <p className="text-white/40 text-[9px] mt-4 italic">A project key with enabled billing is mandatory for real-time NGO discovery.</p>
                      <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="text-blue-300 text-[9px] underline block mt-1">GCP Billing Documentation</a>
                    </div>
                  )}

                  <form onSubmit={handleSearch} className="relative max-w-3xl mx-auto group">
                    <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.searchPlaceholder} className="w-full bg-white rounded-[2rem] py-8 px-10 text-slate-900 shadow-2xl outline-none text-xl font-medium focus:ring-4 focus:ring-blue-400/20 transition-all" />
                    <button type="submit" disabled={isLoading || !hasPaidKey} className={`absolute ${language === 'ar' ? 'left-4' : 'right-4'} top-4 bottom-4 bg-[#006699] text-white px-10 rounded-2xl font-black hover:bg-[#005580] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[120px]`}>
                      {isLoading ? (
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                      ) : t.scan}
                    </button>
                  </form>
                  {error && <p className="mt-6 text-red-300 font-bold text-sm uppercase tracking-widest animate-pulse bg-red-900/20 inline-block px-4 py-2 rounded-xl border border-red-500/20">{error}</p>}
                </div>
              </section>
            )}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
              <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 p-10 flex flex-col gap-10">
                <div className="flex flex-wrap items-center gap-6">
                  <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">{t.regionFocused}</span>
                  <div className="flex flex-wrap gap-2.5">
                    {Object.values(Region).map((r) => (<button key={r} onClick={() => toggleRegion(r)} className={`px-6 py-3 rounded-2xl text-xs font-black transition-all ${activeRegions.includes(r) ? 'bg-[#006699] text-white shadow-xl' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}>{t.regions[r]}</button>))}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-6 border-t border-slate-50 pt-8">
                  <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">{t.supportType}</span>
                  <div className="flex flex-wrap gap-2.5">
                    {Object.values(GrantCategory).map((c) => (<button key={c} onClick={() => toggleCategory(c)} className={`px-6 py-3 rounded-2xl text-xs font-black transition-all ${activeCategories.includes(c) ? 'bg-[#006699] text-white shadow-xl' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}>{t.categories[c]}</button>))}
                  </div>
                </div>
              </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-slate-100 pb-10 gap-6">
                <h3 className="text-3xl font-black text-slate-900 tracking-tight">{view === 'search' ? t.discovery : t.pipeline}</h3>
                {view === 'saved' && (
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.pipelineFilter}</span>
                    <select value={pipelineStage} onChange={(e) => setPipelineStage(e.target.value as any)} className="bg-slate-50 border-none outline-none rounded-xl px-4 py-2 text-xs font-black uppercase tracking-widest text-[#006699] shadow-sm cursor-pointer hover:bg-slate-100 transition-colors">
                      <option value="All">{t.allStages}</option>
                      <option value="Interested">{t.statusLabels.Interested}</option>
                      <option value="Preparing">{t.statusLabels.Preparing}</option>
                      <option value="Applied">{t.statusLabels.Applied}</option>
                      <option value="Awarded">{t.statusLabels.Awarded}</option>
                      <option value="Closed">{t.statusLabels.Closed}</option>
                    </select>
                  </div>
                )}
                {results && view === 'search' && <div className="text-sm font-black text-[#006699] uppercase tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></span>
                  {results.grants.length} Opportunities Identified
                </div>}
              </div>
              {results && view === 'search' && (
                <div className="mb-16 bg-blue-50/30 border-2 border-blue-50 rounded-[2.5rem] p-12">
                  <h3 className="text-2xl font-black text-slate-900 mb-4">{t.aiSummary}</h3>
                  <p className="text-slate-700 leading-relaxed font-medium italic text-xl">{results.aiSummary}</p>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {currentGrants.map(g => <GrantCard key={g.id} grant={g} language={language} onSelect={setSelectedGrant} onStatusUpdate={view === 'saved' ? (status) => updateGrantStatus(g.id, status) : undefined} />)}
              </div>
            </div>
          </>
        )}
      </main>
      <Footer onViewChange={changeView} hideAdmin={isPublicMode} language={language} />
      <GrantModal grant={selectedGrant} language={language} onClose={() => setSelectedGrant(null)} />
    </div>
  );
};

export default App;
