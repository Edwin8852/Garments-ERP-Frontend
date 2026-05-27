import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { Factory, Activity, CheckCircle2, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductionModule = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchProduction();
    }, []);

    const fetchProduction = async () => {
        const res = await api.get('/production');
        setOrders(res.data);
    };

    const updateStatus = async (id, status) => {
        try {
            await api.patch(`/production/${id}/status`, { status });
            fetchProduction();
        } catch (err) {
            alert(err.response?.data?.message || 'Update failed');
        }
    };

    return (
        <div className="flex bg-slate-50 min-h-screen">
            <Sidebar />
            <div className="flex-1 ml-72 p-10">
                <header className="mb-10">
                    <h2 className="text-3xl font-black text-slate-800 tracking-tight">Production Floor</h2>
                    <p className="text-slate-500 mt-1">Monitor manufacturing queue & manufacturing status</p>
                </header>

                <div className="grid grid-cols-1 gap-6">
                    {orders.map((o) => (
                        <div key={o.id} className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 flex items-center justify-between group hover:shadow-2xl transition-all">
                            <div className="flex items-center gap-6">
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${o.status === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                    <Factory className="w-8 h-8" />
                                </div>
                                <div>
                                    <h3 className="font-black text-slate-800 text-xl tracking-tight uppercase">Batch #{o.id} - {o.Product?.name}</h3>
                                    <div className="flex items-center gap-4 mt-1 text-slate-400 font-bold text-[10px] tracking-widest">
                                        <span className="text-slate-800 bg-slate-100 px-2 py-0.5 rounded">SIZE: {o.size}</span>
                                        <span>QTY: {o.quantity} UNITS</span>
                                        <span>•</span>
                                        <span>CAT: {o.Product?.category}</span>
                                        <span>•</span>
                                        <span className="text-emerald-500 px-2 py-0.5 bg-emerald-50 rounded">REF REQ: {o.requestId}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-8">
                                <div className="text-right">
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Status</p>
                                    <div className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-tighter shadow-sm
                                        ${o.status === 'Pending' ? 'bg-slate-100 text-slate-500' : ''}
                                        ${o.status === 'In Progress' ? 'bg-amber-100 text-amber-600 animate-pulse' : ''}
                                        ${o.status === 'Completed' ? 'bg-green-100 text-green-600' : ''}
                                    `}>
                                        {o.status}
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    {o.status === 'Pending' && (
                                        <button onClick={() => updateStatus(o.id, 'In Progress')} className="btn-primary !py-2 !px-4 flex items-center gap-2">
                                            <Play className="w-4 h-4" /> Start
                                        </button>
                                    )}
                                    {o.status === 'In Progress' && (
                                        <button onClick={() => updateStatus(o.id, 'Completed')} className="btn-secondary !py-2 !px-4 flex items-center gap-2">
                                            <CheckCircle2 className="w-4 h-4" /> Finalize
                                        </button>
                                    )}
                                    {o.status === 'Completed' && (
                                        <CheckCircle2 className="w-8 h-8 text-green-500" />
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductionModule;
