
import React, { useState, useEffect } from 'react';
import { Grant, GrantCategory, User, UserRole } from '../types.ts';
import Logo from './Logo.tsx';

interface AdminDashboardProps {
  onClose: () => void;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onClose, onLogout }) => {
  // --- User State ---
  const [activeUser, setActiveUser] = useState<User | null>(() => {
    const raw = sessionStorage.getItem('evalyemen_active_user');
    return raw ? JSON.parse(raw) : null;
  });
  
  const [tab, setTab] = useState<'grants' | 'users' | 'deployment'>('grants');
  const [users, setUsers] = useState<User[]>([]);
  const [managedGrants, setManagedGrants] = useState<Grant[]>([]);
  
  // --- Deployment Tools State ---
  const [customDomain, setCustomDomain] = useState('evalyemen.org/GrantBeaconPortal');
  const [copyStatus, setCopyStatus] = useState<string | null>(null);

  // --- Form States ---
  const [isAddingGrant, setIsAddingGrant] = useState(false);
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const [grantForm, setGrantForm] = useState<Partial<Grant>>({
    type: 'Financial',
    deadline: '',
    amount: 'Not disclosed',
    title: '',
    donor: '',
    url: '',
    description: '',
    eligibility: ''
  });

  const [userForm, setUserForm] = useState<Partial<User>>({
    name: '',
    email: '',
    password: '',
    role: 'Editor'
  });

  useEffect(() => {
    const storedUsers = localStorage.getItem('evalyemen_user_registry');
    let registry: User[] = storedUsers ? JSON.parse(storedUsers) : [];
    
    if (registry.length === 0) {
      const defaultAdmin: User = {
        id: 'user-default-admin',
        name: 'Super Admin',
        email: 'info@evalyemen.org',
        password: 'admin',
        role: 'Admin',
        createdAt: Date.now()
      };
      registry = [defaultAdmin];
      localStorage.setItem('evalyemen_user_registry', JSON.stringify(registry));
    }
    setUsers(registry);

    const rawGrants = localStorage.getItem('admin_managed_grants');
    if (rawGrants) setManagedGrants(JSON.parse(rawGrants));
  }, []);

  const handleCopyLink = async (url: string, label: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopyStatus(label);
      setTimeout(() => setCopyStatus(null), 2000);
    } catch (err) {}
  };

  const saveUsers = (newUsers: User[]) => {
    setUsers(newUsers);
    localStorage.setItem('evalyemen_user_registry', JSON.stringify(newUsers));
  };

  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userForm.name || !userForm.email || (!editingUserId && !userForm.password)) {
      setErrors({ user: 'All required fields must be filled.' });
      return;
    }

    if (editingUserId) {
      const updated = users.map(u => u.id === editingUserId ? { ...u, ...userForm as User } : u);
      saveUsers(updated);
    } else {
      const newUser: User = {
        ...(userForm as User),
        id: `user-${Date.now()}`,
        createdAt: Date.now()
      };
      saveUsers([...users, newUser]);
    }
    resetUserForm();
  };

  const deleteUser = (id: string) => {
    if (id === activeUser?.id) {
      alert("You cannot remove your own administrative access.");
      return;
    }
    if (confirm('Revoke access for this user?')) {
      saveUsers(users.filter(u => u.id !== id));
    }
  };

  const resetUserForm = () => {
    setUserForm({ name: '', email: '', password: '', role: 'Editor' });
    setEditingUserId(null);
    setIsAddingUser(false);
    setErrors({});
  };

  const saveGrants = (grants: Grant[]) => {
    setManagedGrants(grants);
    localStorage.setItem('admin_managed_grants', JSON.stringify(grants));
    window.dispatchEvent(new Event('adminGrantsUpdated'));
  };

  const handleGrantSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grantForm.title || !grantForm.donor || !grantForm.url) {
      setErrors({ grant: 'Title, Donor, and URL are mandatory.' });
      return;
    }

    if (editingId) {
      const updated = managedGrants.map(g => g.id === editingId ? { ...g, ...grantForm as Grant } : g);
      saveGrants(updated);
    } else {
      const newGrant: Grant = {
        ...grantForm as Grant,
        id: `admin-${Date.now()}`,
        isVerified: true,
        tags: [grantForm.type || 'Other', grantForm.donor || 'EvalYemen']
      } as Grant;
      saveGrants([...managedGrants, newGrant]);
    }
    resetGrantForm();
  };

  const deleteGrant = (id: string) => {
    if (confirm('Are you sure you want to remove this grant from the verified registry?')) {
      saveGrants(managedGrants.filter(g => g.id !== id));
    }
  };

  const resetGrantForm = () => {
    setGrantForm({ type: 'Financial', deadline: '', amount: 'Not disclosed', title: '', donor: '', url: '', description: '', eligibility: '' });
    setEditingId(null);
    setIsAddingGrant(false);
    setErrors({});
  };

  const apacheConfig = `<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /${customDomain.split('/')[1] || ''}/
  RewriteCond %{REQUEST_FILENAME} -f [OR]
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^ - [L]
  RewriteRule ^ index.html [L]
</IfModule>`;

  const nginxConfig = `location /${customDomain.split('/')[1] || ''} {
    try_files $uri $uri/ /${customDomain.split('/')[1] || ''}/index.html;
}`;

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-300">
      <div className="bg-[#006699] p-6 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <div className="bg-white p-2 rounded-xl">
            <Logo className="w-8 h-5" />
          </div>
          <div className="border-l border-blue-400/30 pl-4">
            <h2 className="text-white text-xl font-black tracking-tight">Admin Command Center</h2>
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-[10px] text-blue-100 font-black uppercase tracking-wider">{activeUser?.name} ({activeUser?.role})</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={onLogout}
            className="bg-red-500/10 hover:bg-red-500/20 text-red-200 p-2.5 rounded-xl transition-all"
            title="Log Out"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
            </svg>
          </button>
          <button onClick={onClose} className="text-white/40 hover:text-white p-2.5 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex bg-slate-50 border-b border-slate-200 px-6">
        <button onClick={() => setTab('grants')} className={`px-8 py-4 text-xs font-black uppercase tracking-widest transition-all relative ${tab === 'grants' ? 'text-[#006699]' : 'text-slate-400 hover:text-slate-600'}`}>
          Registry
          {tab === 'grants' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#006699] rounded-t-full"></div>}
        </button>
        {activeUser?.role === 'Admin' && (
          <button onClick={() => setTab('users')} className={`px-8 py-4 text-xs font-black uppercase tracking-widest transition-all relative ${tab === 'users' ? 'text-[#006699]' : 'text-slate-400 hover:text-slate-600'}`}>
            Team Access
            {tab === 'users' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#006699] rounded-t-full"></div>}
          </button>
        )}
        <button onClick={() => setTab('deployment')} className={`px-8 py-4 text-xs font-black uppercase tracking-widest transition-all relative ${tab === 'deployment' ? 'text-[#006699]' : 'text-slate-400 hover:text-slate-600'}`}>
          Deployment Intel
          {tab === 'deployment' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#006699] rounded-t-full"></div>}
        </button>
      </div>

      <div className="p-8">
        {tab === 'grants' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Registry Summary</h3>
                <div className="flex justify-between items-center py-2 border-b border-slate-50">
                  <span className="text-sm font-medium text-slate-600">Verified Opportunities</span>
                  <span className="font-black text-[#006699] text-xl">{managedGrants.length}</span>
                </div>
              </div>
              {!isAddingGrant && (
                <button 
                  onClick={() => { setIsAddingGrant(true); setEditingId(null); }} 
                  className="w-full bg-[#006699] text-white font-black py-5 rounded-2xl hover:bg-[#005580] transition-all flex items-center justify-center space-x-3 shadow-xl"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                  <span>PIN NEW GRANT</span>
                </button>
              )}
            </div>
            <div className="lg:col-span-2">
              {isAddingGrant ? (
                <form onSubmit={handleGrantSubmit} className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-200 animate-in fade-in slide-in-from-top-4 duration-300">
                  <h3 className="text-xl font-black text-slate-900 mb-8">{editingId ? 'Edit Verified Opportunity' : 'New Verified Opportunity'}</h3>
                  
                  <div className="grid grid-cols-2 gap-5 mb-8">
                    <div className="col-span-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Opportunity Title</label>
                      <input className="w-full p-4 rounded-xl border border-slate-200 font-medium" placeholder="e.g. Humanitarian Innovation Fund" value={grantForm.title} onChange={e => setGrantForm({...grantForm, title: e.target.value})} required />
                    </div>
                    
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Donor Organization</label>
                      <input className="w-full p-4 rounded-xl border border-slate-200 font-medium" placeholder="e.g. USAID, UN, Private Foundation" value={grantForm.donor} onChange={e => setGrantForm({...grantForm, donor: e.target.value})} required />
                    </div>
                    
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Support Category</label>
                      <select className="w-full p-4 rounded-xl border border-slate-200 bg-white font-medium" value={grantForm.type} onChange={e => setGrantForm({...grantForm, type: e.target.value as any})}>
                        {Object.values(GrantCategory).filter(v => v !== GrantCategory.ALL).map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Funding Amount / Assets</label>
                      <input className="w-full p-4 rounded-xl border border-slate-200 font-medium" placeholder="e.g. $50,000 or 'Technical Assistance'" value={grantForm.amount} onChange={e => setGrantForm({...grantForm, amount: e.target.value})} />
                    </div>

                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Submission Deadline</label>
                      <input className="w-full p-4 rounded-xl border border-slate-200 font-medium" placeholder="e.g. 2024-12-31 or 'Rolling'" value={grantForm.deadline} onChange={e => setGrantForm({...grantForm, deadline: e.target.value})} />
                    </div>

                    <div className="col-span-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Official Portal URL</label>
                      <input className="w-full p-4 rounded-xl border border-slate-200 font-medium" type="url" placeholder="https://donor-portal.org/opportunity" value={grantForm.url} onChange={e => setGrantForm({...grantForm, url: e.target.value})} required />
                    </div>

                    <div className="col-span-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Strategic Description</label>
                      <textarea className="w-full p-4 rounded-xl border border-slate-200 font-medium min-h-[120px]" placeholder="Briefly describe the objective of this grant..." value={grantForm.description} onChange={e => setGrantForm({...grantForm, description: e.target.value})} />
                    </div>

                    <div className="col-span-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Eligibility Criteria</label>
                      <textarea className="w-full p-4 rounded-xl border border-slate-200 font-medium min-h-[100px]" placeholder="Who can apply? (e.g. Yemen-based NGOs only)" value={grantForm.eligibility} onChange={e => setGrantForm({...grantForm, eligibility: e.target.value})} />
                    </div>
                  </div>

                  {errors.grant && <p className="text-red-500 text-[10px] font-black uppercase mb-4 bg-red-50 p-3 rounded-xl">{errors.grant}</p>}

                  <div className="flex gap-3">
                    <button type="submit" className="flex-grow bg-[#006699] text-white font-black py-4 rounded-xl shadow-lg hover:bg-[#005580] transition-all">SAVE TO REGISTRY</button>
                    <button type="button" onClick={resetGrantForm} className="px-8 bg-white text-slate-400 font-black rounded-xl border border-slate-200 hover:bg-slate-50 transition-all">CANCEL</button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  {managedGrants.length === 0 ? (
                    <div className="text-center py-20 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-100">
                      <p className="text-slate-400 font-black uppercase tracking-widest text-xs">No manually verified grants in registry.</p>
                    </div>
                  ) : (
                    managedGrants.map(grant => (
                      <div key={grant.id} className="bg-white border border-slate-100 p-6 rounded-2xl flex justify-between items-center hover:border-blue-200 transition-all shadow-sm">
                        <div className="flex items-center space-x-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black ${
                            grant.type === 'Financial' ? 'bg-emerald-50 text-emerald-600' : 
                            grant.type === 'Technical' ? 'bg-sky-50 text-sky-600' : 'bg-slate-50 text-slate-600'
                          }`}>
                            {grant.type[0]}
                          </div>
                          <div>
                            <h4 className="font-black text-slate-900 leading-tight">{grant.title}</h4>
                            <div className="flex items-center space-x-2 mt-1">
                              <p className="text-[10px] text-slate-400 font-bold uppercase">{grant.donor}</p>
                              <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                              <p className="text-[10px] text-blue-600 font-black uppercase">{grant.amount}</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => { setGrantForm(grant); setEditingId(grant.id); setIsAddingGrant(true); }} 
                            className="p-3 text-slate-300 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                            title="Edit"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                              <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                            </svg>
                          </button>
                          <button 
                            onClick={() => deleteGrant(grant.id)} 
                            className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                            title="Remove"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                              <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'users' && (
          <div>
            <div className="flex justify-between items-center mb-10">
              <div><h3 className="text-2xl font-black text-slate-900">Team Access Control</h3><p className="text-slate-500 text-sm font-medium">Manage administrative and viewer credentials.</p></div>
              {!isAddingUser && (
                <button 
                  onClick={() => { setIsAddingUser(true); setEditingUserId(null); }} 
                  className="bg-[#006699] text-white font-black px-8 py-4 rounded-2xl shadow-lg hover:bg-[#005580] transition-all"
                >
                  CREATE NEW USER
                </button>
              )}
            </div>
            {isAddingUser ? (
              <form onSubmit={handleUserSubmit} className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-200 max-w-3xl mx-auto animate-in fade-in slide-in-from-top-4 duration-300">
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="col-span-2 md:col-span-1"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Full Name</label><input className="w-full p-4 rounded-xl border border-slate-200 font-medium" value={userForm.name} onChange={e => setUserForm({...userForm, name: e.target.value})} required /></div>
                  <div className="col-span-2 md:col-span-1"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Role</label><select className="w-full p-4 rounded-xl border border-slate-200 bg-white font-medium" value={userForm.role} onChange={e => setUserForm({...userForm, role: e.target.value as UserRole})}><option value="Admin">Admin</option><option value="Editor">Editor</option><option value="Viewer">Viewer</option></select></div>
                  <div className="col-span-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Email</label><input className="w-full p-4 rounded-xl border border-slate-200 font-medium" type="email" value={userForm.email} onChange={e => setUserForm({...userForm, email: e.target.value})} required /></div>
                  <div className="col-span-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Password</label><input className="w-full p-4 rounded-xl border border-slate-200 font-medium" type="password" value={userForm.password} onChange={e => setUserForm({...userForm, password: e.target.value})} required={!editingUserId} /></div>
                </div>
                {errors.user && <p className="text-red-500 text-[10px] font-black uppercase mb-4">{errors.user}</p>}
                <div className="flex gap-4"><button type="submit" className="flex-grow bg-[#006699] text-white font-black py-4 rounded-xl shadow-lg">PROVISION ACCESS</button><button type="button" onClick={resetUserForm} className="px-10 bg-white text-slate-400 font-black rounded-xl border border-slate-200">CANCEL</button></div>
              </form>
            ) : (
              <div className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-100"><tr className="text-[10px] font-black text-slate-400 uppercase"><th className="px-8 py-5">Identity</th><th className="px-8 py-5">Role</th><th className="px-8 py-5 text-right">Actions</th></tr></thead>
                  <tbody className="divide-y divide-slate-50">{users.map(user => (<tr key={user.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="px-8 py-6"><div className="font-black text-slate-900">{user.name}</div><div className="text-xs text-slate-400">{user.email}</div></td>
                    <td className="px-8 py-6"><span className="text-[9px] font-black px-3 py-1.5 rounded-lg border uppercase tracking-widest bg-white">{user.role}</span></td>
                    <td className="px-8 py-6 text-right"><button onClick={() => deleteUser(user.id)} disabled={user.id === activeUser?.id} className="p-2 text-slate-300 hover:text-red-500 disabled:opacity-30 transition-colors"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg></button></td>
                  </tr>))}</tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === 'deployment' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-2xl font-black text-slate-900 mb-2">Production Deployment Intel</h3>
            <p className="text-slate-500 mb-10 max-w-2xl font-medium">Strategic resources for hosting the GrantBeacon Portal on evalyemen.org.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-200">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block">Configure Domain Subpath</label>
                <div className="flex items-center bg-white border border-slate-200 rounded-xl overflow-hidden focus-within:ring-4 focus-within:ring-blue-100 transition-all">
                  <span className="pl-4 text-slate-400 font-bold">https://</span>
                  <input 
                    className="flex-grow p-4 outline-none font-bold text-slate-700" 
                    value={customDomain} 
                    onChange={e => setCustomDomain(e.target.value)} 
                    placeholder="evalyemen.org/GrantBeaconPortal"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white border-2 border-slate-100 p-6 rounded-[2rem] flex justify-between items-center group hover:border-blue-300 transition-all">
                  <div>
                    <h4 className="font-black text-slate-900 leading-tight">Public Viewer Link</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Requires Viewer Credentials</p>
                  </div>
                  <button 
                    onClick={() => handleCopyLink(`https://${customDomain}?public=true`, 'Public')}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${copyStatus === 'Public' ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-white hover:bg-blue-600'}`}
                  >
                    {copyStatus === 'Public' ? 'COPIED!' : 'COPY'}
                  </button>
                </div>
                
                <div className="bg-white border-2 border-slate-100 p-6 rounded-[2rem] flex justify-between items-center group hover:border-blue-300 transition-all">
                  <div>
                    <h4 className="font-black text-slate-900 leading-tight">Admin Gateway</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Full Command Control</p>
                  </div>
                  <button 
                    onClick={() => handleCopyLink(`https://${customDomain}#admin`, 'Staff')}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${copyStatus === 'Staff' ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-white hover:bg-blue-600'}`}
                  >
                    {copyStatus === 'Staff' ? 'COPIED!' : 'COPY'}
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-900 rounded-[2.5rem] p-8 text-blue-100">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-black uppercase text-xs tracking-widest">Apache (.htaccess)</h4>
                  <button onClick={() => handleCopyLink(apacheConfig, 'Apache')} className="text-[10px] font-black text-blue-400 hover:text-white">COPY CONFIG</button>
                </div>
                <pre className="text-[10px] font-mono leading-relaxed bg-slate-800 p-4 rounded-xl overflow-x-auto">
                  {apacheConfig}
                </pre>
              </div>

              <div className="bg-slate-900 rounded-[2.5rem] p-8 text-blue-100">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-black uppercase text-xs tracking-widest">Nginx (Config)</h4>
                  <button onClick={() => handleCopyLink(nginxConfig, 'Nginx')} className="text-[10px] font-black text-blue-400 hover:text-white">COPY CONFIG</button>
                </div>
                <pre className="text-[10px] font-mono leading-relaxed bg-slate-800 p-4 rounded-xl overflow-x-auto">
                  {nginxConfig}
                </pre>
              </div>
            </div>

            <div className="mt-12 bg-blue-50/50 rounded-[2.5rem] border border-blue-100 p-10">
              <h4 className="text-lg font-black text-slate-900 mb-6 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 mr-3 text-[#006699]">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
                Pre-Launch Strategic Checklist
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <li className="flex items-start space-x-3 text-sm text-slate-600 font-medium">
                  <span className="text-[#006699] font-black mt-0.5">•</span>
                  <span><strong>SSL Security:</strong> Ensure the domain has an active Let's Encrypt or professional SSL certificate.</span>
                </li>
                <li className="flex items-start space-x-3 text-sm text-slate-600 font-medium">
                  <span className="text-[#006699] font-black mt-0.5">•</span>
                  <span><strong>API Variable:</strong> Ensure <code>process.env.API_KEY</code> is correctly injected via your CI/CD or server environment.</span>
                </li>
                <li className="flex items-start space-x-3 text-sm text-slate-600 font-medium">
                  <span className="text-[#006699] font-black mt-0.5">•</span>
                  <span><strong>Subfolder:</strong> Upload all files to <code>/public_html/GrantBeaconPortal/</code>.</span>
                </li>
                <li className="flex items-start space-x-3 text-sm text-slate-600 font-medium">
                  <span className="text-[#006699] font-black mt-0.5">•</span>
                  <span><strong>Team Access:</strong> Create at least one "Viewer" account to test public link sharing.</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
