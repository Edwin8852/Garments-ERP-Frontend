import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { UserPlus, UserCircle, ShieldCheck, Mail, ShieldAlert } from 'lucide-react';

const UserManagement = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('User');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/auth/register', { name, email, password, role });
            setMessage('Account provisioned successfully!');
            setName(''); setEmail(''); setPassword('');
        } catch (err) {
            setMessage('Failed to create account');
        }
    };

    return (
        <div className="flex bg-slate-50 min-h-screen">
            <Sidebar />
            <div className="flex-1 ml-72 p-10 flex flex-col items-center">
                <div className="w-full max-w-2xl">
                    <header className="mb-10 text-center">
                        <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">Staff Management</h2>
                        <p className="text-slate-500 mt-2 font-medium">Create and manage staff and administrative accounts</p>
                    </header>

                    <form onSubmit={handleSubmit} className="bg-white p-12 rounded-[40px] shadow-sm border border-slate-200 space-y-8">
                        {message && (
                            <div className={`p-4 rounded-2xl text-center font-bold text-sm ${message.includes('success') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                                {message}
                            </div>
                        )}
                        
                        <div className="space-y-6">
                            <div className="relative">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1 mb-2 block">Full Name</label>
                                <div className="relative">
                                    <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                                    <input type="text" className="input-field pl-12" placeholder="e.g. Rahul Sharma" value={name} onChange={e => setName(e.target.value)} required />
                                </div>
                            </div>

                            <div className="relative">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1 mb-2 block">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                                    <input type="email" className="input-field pl-12" placeholder="staff@garmentserp.com" value={email} onChange={e => setEmail(e.target.value)} required />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-8">
                                <div className="relative">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1 mb-2 block">System Role</label>
                                    <select className="input-field !font-bold" value={role} onChange={e => setRole(e.target.value)}>
                                        <option value="User">Standard Staff</option>
                                        <option value="Admin">Operations Admin</option>
                                        <option value="Super Admin">Global Owner</option>
                                    </select>
                                </div>
                                <div className="relative">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1 mb-2 block">Initial Password</label>
                                    <input type="password" className="input-field" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
                                </div>
                            </div>
                        </div>

                        <div className="pt-6">
                            <button type="submit" className="w-full btn-primary !py-5 text-xl font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-lg shadow-emerald-600/20">
                                <UserPlus className="w-6 h-6" />
                                Create Account
                            </button>
                        </div>
                    </form>

                    <div className="mt-12 grid grid-cols-2 gap-6">
                        <div className="p-6 bg-white rounded-3xl border border-emerald-100 shadow-sm">
                            <ShieldCheck className="text-emerald-600 w-8 h-8 mb-4" />
                            <h4 className="font-bold text-slate-800 mb-2">Access Control</h4>
                            <p className="text-xs text-slate-500 leading-relaxed italic">Permissions are strictly enforced based on the assigned role to ensure data security.</p>
                        </div>
                        <div className="p-6 bg-white rounded-3xl border border-slate-200">
                            <ShieldAlert className="text-amber-500 w-8 h-8 mb-4" />
                            <h4 className="font-bold text-slate-800 mb-2">Audit Registry</h4>
                            <p className="text-xs text-slate-500 leading-relaxed italic">All system registrations are logged for compliance and security monitoring.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserManagement;
