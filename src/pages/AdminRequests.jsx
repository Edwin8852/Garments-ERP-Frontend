import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import InvoiceView from '../components/InvoiceView';
import api from '../services/api';
import { CheckCircle, XCircle, Clock, Factory, Banknote, ShieldAlert, CreditCard, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminRequests = () => {
    const [requests, setRequests] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showInvoice, setShowInvoice] = useState(false);

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        const res = await api.get('/requests');
        setRequests(res.data);
    };

    const filteredRequests = requests.filter(r => 
        r.Product?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.User?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.id.toString().includes(searchTerm)
    );

    const handleAction = async (id, status) => {
        try {
            const res = await api.patch(`/requests/${id}/process`, { status });
            alert(res.data.message);
            fetchRequests();
        } catch (err) {
            alert(err.response?.data?.message || 'Operation failed. Ensure payment is confirmed.');
        }
    };

    const verifyCash = async (id) => {
        if (!window.confirm('Verifying cash receipt. This will mark the order as PAID. Continue?')) return;
        try {
            await api.patch(`/payments/${id}/verify-cash`);
            fetchRequests();
        } catch (err) {
            alert('Verification failed.');
        }
    };

    return (
        <div className="flex bg-slate-50 min-h-screen font-inter overflow-hidden text-slate-900">
            <Sidebar />
            <div className="flex-1 ml-80 overflow-y-auto">
                <Navbar onSearch={setSearchTerm} />
                <div className="p-12 pt-36">
                    <header className="mb-14">
                        <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-widest mb-4">
                            <ShieldAlert className="w-4 h-4" /> Administration
                        </div>
                        <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-2">Order Management</h2>
                        <p className="text-slate-500 font-medium tracking-tight">Review incoming garment orders, verify payments, and approve for production</p>
                    </header>

                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm"
                    >
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-bold tracking-[0.2em] border-b border-slate-100">
                                <tr>
                                    <th className="px-10 py-6">Customer</th>
                                    <th className="px-10 py-6">Order Details</th>
                                    <th className="px-10 py-6 text-center">Payment</th>
                                    <th className="px-10 py-6">Status</th>
                                    <th className="px-10 py-6 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredRequests.map((r, i) => (
                                    <motion.tr 
                                        key={r.id} 
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="hover:bg-slate-50/50 transition-all group"
                                    >
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center font-bold text-emerald-600 text-lg uppercase shadow-sm">
                                                    {r.User?.name[0]}
                                                </div>
                                                <div>
                                                    <span className="font-bold text-slate-800 text-lg block leading-none mb-2">{r.User?.name}</span>
                                                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">ID: #USR-{r.userId}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className="flex flex-col gap-2">
                                                <div className="font-bold text-slate-900 text-lg tracking-tight uppercase">{r.Product?.name}</div>
                                                <div className="flex items-center gap-3">
                                                    <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest border
                                                        ${r.urgency === 'High' ? 'bg-rose-50 text-rose-600 border-rose-100' : 
                                                          r.urgency === 'Low' ? 'bg-slate-50 text-slate-500 border-slate-200' : 
                                                          'bg-amber-50 text-amber-600 border-amber-100'}
                                                    `}>{r.urgency || 'Medium'} Priority</span>
                                                    <div className="h-1 flex-1 bg-slate-100 rounded-full overflow-hidden">
                                                        <div className={`h-full rounded-full ${r.urgency === 'High' ? 'bg-rose-500 w-full' : r.urgency === 'Low' ? 'bg-slate-400 w-1/3' : 'bg-amber-500 w-2/3'}`}></div>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className="flex flex-wrap gap-2 mt-4">
                                                {r.RequestItems && r.RequestItems.length > 0 ? (
                                                    r.RequestItems.map((item, idx) => (
                                                        <span key={idx} className="text-[9px] bg-slate-50 border border-slate-200 px-2 py-1 rounded-md font-bold text-slate-500">
                                                            {item.size} • {item.color} • {item.quantity}u
                                                        </span>
                                                    ))
                                                ) : (
                                                    <span className="text-[10px] text-slate-400 uppercase font-bold">{r.size} • Qty: {r.quantity}</span>
                                                )}
                                            </div>

                                            {r.note && (
                                                <div className="mt-4 p-3 bg-slate-50 border border-slate-100 rounded-xl text-[10px] text-slate-500 font-medium italic">
                                                    Order note: {r.note}
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-10 py-8 text-center">
                                            {r.paymentStatus === 'PAID' ? (
                                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-600">
                                                    <CheckCircle className="w-4 h-4" />
                                                    <span className="text-[10px] font-bold uppercase tracking-widest">Paid</span>
                                                </div>
                                            ) : r.paymentStatus === 'CASH_PENDING' ? (
                                                <button 
                                                    onClick={() => verifyCash(r.id)}
                                                    className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl transition-all shadow-lg shadow-amber-500/20"
                                                >
                                                    <Banknote className="w-4 h-4" />
                                                    <span className="text-[10px] font-bold uppercase tracking-widest">Verify Cash</span>
                                                </button>
                                            ) : (
                                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-50 border border-rose-100 rounded-xl text-rose-600">
                                                    <CreditCard className="w-4 h-4" />
                                                    <span className="text-[10px] font-bold uppercase tracking-widest">Unpaid</span>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-10 py-8">
                                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border
                                                ${r.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-100' : ''}
                                                ${r.status === 'Approved' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : ''}
                                                ${r.status === 'Rejected' ? 'bg-rose-50 text-rose-600 border-rose-100' : ''}
                                                ${r.status === 'InProduction' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : ''}
                                            `}>
                                                {r.status}
                                            </span>
                                        </td>
                                        <td className="px-10 py-8 text-right">
                                            {r.status === 'Pending' && (
                                                <div className="flex justify-end gap-3">
                                                    <button 
                                                        onClick={() => { setSelectedOrder(r); setShowInvoice(true); }}
                                                        className="p-3 bg-slate-50 text-slate-400 hover:bg-white hover:shadow-lg rounded-xl transition-all border border-slate-200"
                                                        title="View Details"
                                                    >
                                                        <Search className="w-5 h-5" />
                                                    </button>
                                                    <button 
                                                        disabled={r.paymentStatus !== 'PAID'}
                                                        onClick={() => handleAction(r.id, 'Approved')} 
                                                        className={`p-3 rounded-xl transition-all ${r.paymentStatus === 'PAID' ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-600/20' : 'bg-slate-100 text-slate-300 cursor-not-allowed border border-slate-200'}`}
                                                    >
                                                        <CheckCircle className="w-5 h-5" />
                                                    </button>
                                                    <button onClick={() => handleAction(r.id, 'Rejected')} className="p-3 bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white rounded-xl transition-all border border-rose-100">
                                                        <XCircle className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            )}
                                            {r.status === 'InProduction' && (
                                                <div className="flex items-center justify-end gap-2 text-emerald-600 font-bold text-[10px] uppercase tracking-widest">
                                                    <Factory className="w-4 h-4" /> Production
                                                </div>
                                            )}
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </motion.div>
                </div>
            </div>

            {selectedOrder && (
                <InvoiceView 
                    order={selectedOrder}
                    isOpen={showInvoice}
                    onClose={() => setShowInvoice(false)}
                />
            )}
        </div>
    );
};

export default AdminRequests;
