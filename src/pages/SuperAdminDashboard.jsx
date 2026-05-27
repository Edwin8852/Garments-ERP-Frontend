import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { 
    Users, 
    TrendingUp, 
    Warehouse, 
    Factory, 
    IndianRupee, 
    ShieldCheck, 
    Trash2, 
    UserPlus,
    BarChart3,
    ArrowUpRight,
    Search
} from 'lucide-react';
import { motion } from 'framer-motion';

const SuperAdminDashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchGlobalData();
    }, []);

    const fetchGlobalData = async () => {
        try {
            const res = await api.get('/superadmin/stats');
            setData(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteUser = async (id) => {
        if (!window.confirm('Are you sure? This will remove the entity from the system.')) return;
        try {
            await api.delete(`/superadmin/users/${id}`);
            fetchGlobalData();
        } catch (err) {
            alert(err.response?.data?.message || 'Delete failed');
        }
    };

    const handleRoleChange = async (id, newRole) => {
        try {
            await api.patch(`/superadmin/users/${id}/role`, { role: newRole });
            fetchGlobalData();
        } catch (err) {
            alert('Update failed');
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center font-bold text-emerald-600 animate-pulse uppercase tracking-[0.4em]">
            Loading System State...
        </div>
    );

    const mainStats = [
        { label: 'Total Users', value: data.stats.totalUsers, icon: Users, color: 'text-blue-600', bgColor: 'bg-blue-50' },
        { label: 'Gross Revenue', value: `₹${data.stats.grandTotal.toFixed(0)}`, icon: IndianRupee, color: 'text-emerald-600', bgColor: 'bg-emerald-50' },
        { label: 'GST Collection', value: `₹${data.stats.totalGst.toFixed(0)}`, icon: BarChart3, color: 'text-amber-600', bgColor: 'bg-amber-50' },
        { label: 'Total Orders', value: data.stats.totalOrders, icon: TrendingUp, color: 'text-emerald-600', bgColor: 'bg-emerald-50' },
    ];

    const filteredUsers = data.users.filter(u => 
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        u.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex bg-slate-50 min-h-screen font-inter text-slate-900 overflow-hidden">
            <Sidebar />
            <div className="flex-1 ml-80 overflow-y-auto">
                <Navbar onSearch={setSearchTerm} />
                <div className="p-12 pt-36">
                    <header className="mb-14">
                        <div className="flex items-center gap-3 text-emerald-600 font-bold text-xs tracking-widest mb-4 uppercase">
                            <ShieldCheck className="w-4 h-4" /> System Administration
                        </div>
                        <h1 className="text-6xl font-black tracking-tighter mb-2 text-slate-900">
                            Enterprise Dashboard
                        </h1>
                        <p className="text-slate-500 font-medium tracking-tight">Global management authority for users, financials and logistics</p>
                    </header>

                    {/* Statistics Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                        {mainStats.map((stat, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow group"
                            >
                                <div className={`w-12 h-12 ${stat.bgColor} ${stat.color} rounded-2xl flex items-center justify-center mb-6`}>
                                    <stat.icon className="w-6 h-6" />
                                </div>
                                <p className="text-[10px] font-bold uppercase text-slate-400 tracking-widest mb-2">{stat.label}</p>
                                <p className="text-4xl font-black text-slate-900 tracking-tight">{stat.value}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
                        {/* User Access Directory */}
                        <div className="xl:col-span-2 space-y-8">
                            <section className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm">
                                <div className="flex justify-between items-center mb-10">
                                    <h3 className="text-2xl font-black tracking-tight flex items-center gap-4 text-slate-800">
                                        <Users className="text-emerald-600 w-8 h-8" />
                                        User Directory
                                    </h3>
                                    <div className="relative">
                                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <input 
                                            type="text" 
                                            placeholder="Search entities..."
                                            className="bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-12 pr-6 text-sm outline-none focus:ring-2 focus:ring-indigo-600/30 w-64 font-medium"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    {filteredUsers.map((user) => (
                                        <div key={user.id} className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100 flex items-center justify-between group hover:bg-white hover:border-emerald-100 hover:shadow-lg transition-all">
                                            <div className="flex items-center gap-6">
                                                <div className="w-14 h-14 bg-white border border-slate-200 rounded-2xl flex items-center justify-center font-bold text-emerald-600 shadow-sm uppercase">
                                                    {user.name[0]}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-lg text-slate-800 tracking-tight">{user.name}</p>
                                                    <p className="text-xs text-slate-400 font-medium">{user.email}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-8">
                                                <select 
                                                    className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-emerald-600 font-bold text-[10px] uppercase tracking-widest outline-none cursor-pointer focus:ring-2 focus:ring-emerald-100 shadow-sm"
                                                    value={user.role}
                                                    onChange={(e) => handleRoleChange(user.id, e.target.value)}
                                                >
                                                    <option value="USER">User</option>
                                                    <option value="ADMIN">Admin</option>
                                                    <option value="SUPER_ADMIN">Super Admin</option>
                                                </select>
                                                <button 
                                                    onClick={() => handleDeleteUser(user.id)}
                                                    className="p-3 bg-rose-50 text-rose-600 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity hover:bg-rose-600 hover:text-white border border-rose-100/50"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>

                        {/* Financial Report Summary */}
                        <div className="space-y-8">
                            <section className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm relative overflow-hidden group">
                                 <div className="absolute top-0 right-0 p-8 opacity-5 transform translate-x-4 -translate-y-4">
                                    <IndianRupee className="w-32 h-32 text-slate-900" />
                                 </div>
                                 <h3 className="text-slate-800 text-xl font-black uppercase tracking-wider mb-8">Financial Summary</h3>
                                 <div className="space-y-8 relative z-10">
                                    <div>
                                        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Total Net Sales</p>
                                        <p className="text-5xl font-black text-slate-900 tracking-tighter">₹{data.stats.totalRevenue.toLocaleString()}</p>
                                    </div>
                                    <div className="pt-8 border-t border-slate-100">
                                        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Tax Collected</p>
                                        <p className="text-2xl font-black text-slate-800">₹{data.stats.totalGst.toLocaleString()}</p>
                                    </div>
                                    <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-emerald-600/20">
                                        Download Fiscal Report
                                    </button>
                                 </div>
                            </section>

                            <section className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
                                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-8">Inventory Alerts</h4>
                                <div className="space-y-4">
                                    {data.warehouseStock.filter(s => s.status !== 'IN_STOCK').slice(0, 3).map((item, i) => (
                                        <div key={i} className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                            <div>
                                                <p className="text-sm font-bold text-slate-800">{item.Product?.name}</p>
                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{item.size} • Qty: {item.quantity}</p>
                                            </div>
                                            <div className={`px-3 py-1 bg-white border rounded text-[10px] font-bold uppercase ${item.status === 'OUT_OF_STOCK' ? 'text-rose-600 border-rose-100' : 'text-amber-600 border-amber-100'}`}>
                                                {item.status.replace('_', ' ')}
                                            </div>
                                        </div>
                                    ))}
                                    {data.warehouseStock.filter(s => s.status !== 'IN_STOCK').length === 0 && (
                                        <p className="text-center text-slate-400 py-4 font-medium italic text-sm">All inventory healthy</p>
                                    )}
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SuperAdminDashboard;
