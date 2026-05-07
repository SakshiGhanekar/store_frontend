import React, { useState, useEffect } from "react";
import api from "../api/axios.ts";
import toast from "react-hot-toast";
import { Users, Store, Star, Plus, Filter, ArrowUpDown, X, User as UserIcon, Mail, MapPin, Shield, Loader2 } from "lucide-react";

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [users, setUsers] = useState<any[]>([]);
  const [stores, setStores] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'users' | 'stores'>('users');
  const [showUserModal, setShowUserModal] = useState(false);
  const [showStoreModal, setShowStoreModal] = useState(false);
  const [showEditStoreModal, setShowEditStoreModal] = useState<any>(null);
  const [showDetailModal, setShowDetailModal] = useState<any>(null);

  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });

  useEffect(() => {
    fetchStats();
    fetchData();
  }, [activeTab, sortConfig, filters]);

  const fetchStats = async () => {
    try {
      const res = await api.get("/users/stats");
      setStats(res.data);
    } catch (e) { }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = {
        ...filters,
        sortBy: sortConfig.key,
        order: sortConfig.direction
      };
      const res = await api.get(activeTab === 'users' ? "/users" : "/stores", { params });
      if (activeTab === 'users') setUsers(res.data);
      else setStores(res.data);
    } catch (error) {
      toast.error("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (key: string) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-4xl font-bold mb-2">System Admin</h1>
          <p className="text-gray-400">Manage users, stores and platform performance</p>
        </div>
        <div className="flex space-x-3 w-full md:w-auto">
          <button
            onClick={() => setShowUserModal(true)}
            className="flex-1 md:flex-none bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-indigo-500/20"
          >
            <Plus className="w-4 h-4" />
            <span>Add User</span>
          </button>
          <button
            onClick={() => setShowStoreModal(true)}
            className="flex-1 md:flex-none border border-white/10 hover:bg-white/5 text-white px-4 py-2.5 rounded-xl flex items-center justify-center space-x-2 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Store</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={<Users className="w-6 h-6" />} label="Total Users" value={stats.totalUsers} color="bg-blue-500" />
        <StatCard icon={<Store className="w-6 h-6" />} label="Total Stores" value={stats.totalStores} color="bg-emerald-500" />
        <StatCard icon={<Star className="w-6 h-6" />} label="Total Ratings" value={stats.totalRatings} color="bg-amber-500" />
      </div>

      {/* Management Section */}
      <div className="glass rounded-3xl overflow-hidden border border-white/10">
        <div className="flex bg-white/5 border-b border-white/10 p-1">
          <button
            onClick={() => setActiveTab('users')}
            className={`flex-1 md:flex-none px-12 py-4 rounded-2xl font-bold text-sm transition-all ${activeTab === 'users' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-500/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            Users
          </button>
          <button
            onClick={() => setActiveTab('stores')}
            className={`flex-1 md:flex-none px-12 py-4 rounded-2xl font-bold text-sm transition-all ${activeTab === 'stores' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-500/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            Stores
          </button>
        </div>

        <div className="p-8">
          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <FilterInput icon={<UserIcon />} placeholder="Filter by name..." value={filters.name} onChange={(v) => setFilters({ ...filters, name: v })} />
            <FilterInput icon={<Mail />} placeholder="Filter by email..." value={filters.email} onChange={(v) => setFilters({ ...filters, email: v })} />
            <FilterInput icon={<MapPin />} placeholder="Filter by address..." value={filters.address} onChange={(v) => setFilters({ ...filters, address: v })} />
            {activeTab === 'users' && (
              <select
                className="input-field py-2.5 text-sm"
                value={filters.role}
                onChange={(e) => setFilters({ ...filters, role: e.target.value })}
              >
                <option value="">All Roles</option>
                <option value="ADMIN">Admin</option>
                <option value="USER">Normal User</option>
                <option value="OWNER">Store Owner</option>
              </select>
            )}
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                {activeTab === 'users' ? (
                  <>
                    <thead>
                      <tr className="text-gray-500 text-xs font-bold uppercase tracking-widest border-b border-white/5">
                        <th className="pb-4 pl-4 cursor-pointer hover:text-indigo-400 transition-colors" onClick={() => handleSort('name')}>
                          Name <ArrowUpDown className="w-3 h-3 inline ml-1 opacity-50" />
                        </th>
                        <th className="pb-4">Email</th>
                        <th className="pb-4">Role</th>
                        <th className="pb-4">Address</th>
                        <th className="pb-4 pr-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {users.map((u) => (
                        <tr key={u.id} className="hover:bg-white/5 transition-colors group">
                          <td className="py-4 pl-4 font-bold text-white">{u.name}</td>
                          <td className="py-4 text-gray-400 text-sm">{u.email}</td>
                          <td className="py-4">
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-black tracking-widest uppercase items-center flex w-fit space-x-1 ${u.role === 'ADMIN' ? 'bg-indigo-500/20 text-indigo-400' :
                              u.role === 'OWNER' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'
                              }`}>
                              <Shield className="w-2.5 h-2.5" />
                              <span>{u.role}</span>
                            </span>
                          </td>
                          <td className="py-4 text-gray-500 text-sm max-w-xs truncate">{u.address}</td>
                          <td className="py-4 pr-4 text-right">
                            <button
                              onClick={() => setShowDetailModal(u)}
                              className="text-indigo-400 hover:text-indigo-300 font-bold text-xs uppercase tracking-widest bg-indigo-400/10 px-3 py-1.5 rounded-lg transition-all"
                            >
                              Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </>
                ) : (
                  <>
                    <thead>
                      <tr className="text-gray-500 text-xs font-bold uppercase tracking-widest border-b border-white/5">
                        <th className="pb-4 pl-4 cursor-pointer hover:text-indigo-400" onClick={() => handleSort('name')}>
                          Store Name <ArrowUpDown className="w-3 h-3 inline ml-1 opacity-50" />
                        </th>
                        <th className="pb-4">Email</th>
                        <th className="pb-4">Address</th>
                        <th className="pb-4 text-center">Avg Rating</th>
                        <th className="pb-4 pr-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {stores.map((s) => (
                        <tr key={s.id} className="hover:bg-white/5 transition-colors group">
                          <td className="py-4 pl-4 font-bold text-white">{s.name}</td>
                          <td className="py-4 text-gray-400 text-sm">{s.email}</td>
                          <td className="py-4 text-gray-500 text-sm max-w-xs truncate">{s.address}</td>
                          <td className="py-4">
                            <div className="flex items-center justify-center space-x-1">
                              <Star className={`w-3 h-3 ${(s.averageRating ?? 0) > 0 ? 'text-amber-500 fill-amber-500' : 'text-gray-700'}`} />
                              <span className={`font-black text-sm ${(s.averageRating ?? 0) > 0 ? 'text-white' : 'text-gray-700'}`}>
                                {typeof s.averageRating === 'number' && !isNaN(s.averageRating) ? s.averageRating.toFixed(1) : '0.0'}
                              </span>
                            </div>
                          </td>
                          <td className="py-4 pr-4 text-right">
                            <button 
                              onClick={() => setShowEditStoreModal(s)}
                              className="text-gray-500 hover:text-white font-bold text-xs uppercase tracking-widest hover:bg-white/10 px-3 py-1.5 rounded-lg transition-all"
                            >
                              Edit
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </>
                )}
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showUserModal && <AddUserModal onClose={() => { setShowUserModal(false); fetchData(); }} />}
      {showStoreModal && <AddStoreModal owners={users.filter(u => u.role === 'OWNER')} onClose={() => { setShowStoreModal(false); fetchData(); }} />}
      {showEditStoreModal && <EditStoreModal store={showEditStoreModal} owners={users.filter(u => u.role === 'OWNER')} onClose={() => { setShowEditStoreModal(null); fetchData(); }} />}
      {showDetailModal && <DetailModal user={showDetailModal} onClose={() => setShowDetailModal(null)} />}
    </div>
  );
};

const FilterInput = ({ icon, placeholder, value, onChange }: any) => (
  <div className="relative">
    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 scale-75">
      {icon}
    </div>
    <input
      type="text"
      placeholder={placeholder}
      className="input-field pl-9 w-full text-xs py-2.5"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

const StatCard = ({ icon, label, value, color }: any) => (
  <div className="glass p-8 rounded-3xl flex items-center space-x-6 border border-white/5">
    <div className={`${color} p-4 rounded-2xl text-white shadow-2xl shadow-current/20`}>
      {icon}
    </div>
    <div>
      <p className="text-gray-500 text-xs font-black uppercase tracking-widest mb-1">{label}</p>
      <p className="text-3xl font-black">{value}</p>
    </div>
  </div>
);

/* Modals Implementation */

const AddUserModal = ({ onClose }: any) => {
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '', role: 'USER' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/users", form);
      toast.success("User created!");
      console.log(form);
      onClose();
    } catch (error: any) {
      const msg = error.response?.data?.errors?.[0]?.message || error.response?.data?.message || "Error creating user";
      toast.error(msg);
      console.log("Creation Error:", error.response?.data);
    }
  };

  return (
    <ModalWrapper title="Add New User" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs text-gray-500 font-bold uppercase mb-2 block">Full Name (3-60 Characters)</label>
          <input className="input-field w-full" required minLength={3} maxLength={60} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="text-xs text-gray-500 font-bold uppercase mb-2 block">Email</label>
          <input type="email" className="input-field w-full" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <label className="text-xs text-gray-500 font-bold uppercase mb-2 block">Password (8-16 Chars, 1 Upper, 1 Special)</label>
          <input type="password" underline-none className="input-field w-full" required minLength={8} maxLength={16} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        </div>
        <div>
          <label className="text-xs text-gray-500 font-bold uppercase mb-2 block">Address (Max 400)</label>
          <textarea className="input-field w-full" maxLength={400} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
        </div>
        <div>
          <label className="text-xs text-gray-500 font-bold uppercase mb-2 block">Role</label>
          <select className="input-field w-full" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
            <option value="ADMIN">Admin</option>
            <option value="USER">Normal User</option>
            <option value="OWNER">Store Owner</option>
          </select>
        </div>
        <button type="submit" className="btn-primary w-full py-4 mt-4 font-black uppercase tracking-widest text-sm">Create Database Entry</button>
      </form>
    </ModalWrapper>
  );
};

const AddStoreModal = ({ owners, onClose }: any) => {
  const [form, setForm] = useState({ name: '', email: '', address: '', ownerId: owners[0]?.id || '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/stores", form);
      toast.success("Store added!");
      onClose();
    } catch (error: any) {
      toast.error("Error creating store");
    }
  };

  return (
    <ModalWrapper title="Register New Store" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="input-field w-full" placeholder="Store Name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input type="email" className="input-field w-full" placeholder="Contact Email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <textarea className="input-field w-full" placeholder="Store Address" maxLength={400} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
        <select className="input-field w-full" value={form.ownerId} onChange={e => setForm({ ...form, ownerId: e.target.value })}>
          <option value="" disabled>Select Owner</option>
          {owners.map((o: any) => (
            <option key={o.id} value={o.id}>{o.name}</option>
          ))}
        </select>
        <button type="submit" className="btn-primary w-full py-4 mt-2 font-black uppercase tracking-widest text-sm">Add Store</button>
      </form>
    </ModalWrapper>
  );
};

const EditStoreModal = ({ store, owners, onClose }: any) => {
  const [form, setForm] = useState({ name: store.name, email: store.email, address: store.address, ownerId: store.ownerId });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.put(`/stores/${store.id}`, form);
      toast.success("Store updated!");
      onClose();
    } catch (error: any) {
      toast.error("Error updating store");
    }
  };

  return (
    <ModalWrapper title="Edit Store Details" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs text-gray-500 font-bold uppercase mb-2 block">Store Name</label>
          <input className="input-field w-full" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="text-xs text-gray-500 font-bold uppercase mb-2 block">Contact Email</label>
          <input type="email" className="input-field w-full" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <label className="text-xs text-gray-500 font-bold uppercase mb-2 block">Store Address</label>
          <textarea className="input-field w-full" required maxLength={400} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
        </div>
        <div>
          <label className="text-xs text-gray-500 font-bold uppercase mb-2 block">Change Owner</label>
          <select className="input-field w-full" value={form.ownerId} onChange={e => setForm({ ...form, ownerId: e.target.value })}>
            {owners.map((o: any) => (
              <option key={o.id} value={o.id}>{o.name}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn-primary w-full py-4 mt-2 font-black uppercase tracking-widest text-sm">Save Changes</button>
      </form>
    </ModalWrapper>
  );
};

const DetailModal = ({ user: initialUser, onClose }: any) => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/users/${initialUser.id}`).then(res => {
      setUser(res.data);
      setLoading(false);
    });
  }, []);

  return (
    <ModalWrapper title="User Records" onClose={onClose}>
      {loading ? <Loader2 className="animate-spin mx-auto text-indigo-500" /> : (
        <div className="space-y-6">
          <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-3">Basic Information</p>
            <h3 className="text-2xl font-black text-white leading-tight">{user.name}</h3>
            <p className="text-indigo-400 font-bold mb-4">{user.email}</p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
              <div>
                <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Role Assigned</p>
                <p className="text-white font-bold">{user.role}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Registered On</p>
                <p className="text-white font-bold">{new Date(user.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-white/5">
              <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Physical Address</p>
              <p className="text-gray-300 text-sm leading-relaxed">{user.address || 'No address provided'}</p>
            </div>
          </div>

          {user.role === 'OWNER' && user.stores && (
            <div className="space-y-3">
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest pl-2">Ownership Portfolio</p>
              {user.stores.map((s: any) => (
                <div key={s.id} className="glass p-4 rounded-2xl flex justify-between items-center">
                  <div>
                    <p className="font-bold text-white mb-0.5">{s.name}</p>
                    <p className="text-[10px] text-gray-500">{s.email}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-1 justify-end">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      <span className="font-black text-indigo-400">{s.averageRating.toFixed(1)}</span>
                    </div>
                    <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">Global Rating</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </ModalWrapper>
  );
};

const ModalWrapper = ({ title, children, onClose }: any) => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
    <div className="glass w-full max-w-lg rounded-[2.5rem] shadow-2xl relative border border-white/10">
      <div className="p-8 border-b border-white/5 flex items-center justify-between">
        <h2 className="text-xl font-black uppercase tracking-widest text-indigo-400">{title}</h2>
        <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full text-gray-500 hover:text-white transition-all">
          <X className="w-6 h-6" />
        </button>
      </div>
      <div className="p-8 max-h-[70vh] overflow-y-auto">
        {children}
      </div>
    </div>
  </div>
);

export default AdminDashboard;
