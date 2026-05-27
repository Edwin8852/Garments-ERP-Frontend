import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import PaymentModal from '../components/PaymentModal';
import InvoiceView from '../components/InvoiceView';
import api from '../services/api';
import { ClipboardList, Plus, FileText, CreditCard, CheckCircle, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const UserDashboard = () => {
    const [requests, setRequests] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showPayment, setShowPayment] = useState(false);
    const [showInvoice, setShowInvoice] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetchMyRequests();
    }, []);

    const fetchMyRequests = async () => {
        const res = await api.get('/requests');
        setRequests(res.data);
    };

    const filteredRequests = requests.filter(r => 
        r.Product?.name?.toLowerCase().includes(search.toLowerCase()) || 
        r.invoiceNumber?.toLowerCase().includes(search.toLowerCase()) ||
        r.id.toString().includes(search.toLowerCase())
    );

    return (
        <div className="flex bg-slate-50 min-h-screen font-inter overflow-hidden text-slate-900">
            <Sidebar />
            <div className="flex-1 ml-80 overflow-y-auto">
                <Navbar onSearch={setSearch} />
                <div className="p-12 pt-36">
                    <header className="mb-14 flex justify-between items-start">
                        <div>
                            <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-2">User Portal</h2>
                            <p className="text-slate-500 font-medium">Manage your garment orders, payments and invoices</p>
                        </div>
                        <button 
                            onClick={() => navigate('/new-request')} 
                            className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-2xl flex items-center gap-3 font-bold uppercase text-xs tracking-widest transition-all shadow-xl shadow-emerald-600/20"
                        >
                            <Plus className="w-5 h-5" />
                            Place New Order
                        </button>
                    </header>

                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm"
                    >
                        <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                            <h3 className="font-bold text-lg flex items-center gap-3 text-slate-800">
                                <ClipboardList className="w-6 h-6 text-emerald-600" />
                                Order History
                            </h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-bold tracking-[0.2em] border-b border-slate-100">
                                    <tr>
                                        <th className="px-10 py-5">Order ID</th>
                                        <th className="px-10 py-5">Product Details</th>
                                        <th className="px-10 py-5">Total Value</th>
                                        <th className="px-10 py-5">Status</th>
                                        <th className="px-10 py-5">Payment</th>
                                        <th className="px-10 py-5 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {requests.map((r, i) => (
                                        <motion.tr 
                                            key={r.id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: i * 0.05 }}
                                            className="hover:bg-slate-50/50 transition-all group"
                                        >
                                            <td className="px-10 py-8 text-slate-400 font-medium text-xs">#RQ-{r.id}</td>
                                            <td className="px-10 py-8">
                                                <p className="font-bold text-slate-800 text-lg tracking-tight leading-none mb-2">{r.Product?.name}</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {r.RequestItems && r.RequestItems.length > 0 ? (
                                                        r.RequestItems.map((item, idx) => (
                                                            <span key={idx} className="text-[9px] bg-slate-50 border border-slate-200 px-2 py-1 rounded-md font-bold text-slate-500">
                                                                {item.size}: {item.quantity}u
                                                            </span>
                                                        ))
                                                    ) : (
                                                        <span className="text-[10px] text-slate-400 font-bold uppercase">{r.size}</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-10 py-8">
                                                <div className="font-bold text-lg text-slate-900">₹{(r.totalAmount + (r.gstAmount || 0)).toLocaleString()}</div>
                                                <div className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Total Payable</div>
                                            </td>
                                            <td className="px-10 py-8">
                                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border
                                                    ${r.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-100' : ''}
                                                    ${r.status === 'Approved' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                                                      r.status === 'Rejected' ? 'bg-rose-50 text-rose-600 border-rose-100' : 
                                                      'bg-emerald-50 text-emerald-600 border-emerald-100'}
                                                `}>
                                                    {r.status}
                                                </span>
                                            </td>
                                            <td className="px-10 py-8">
                                                {r.paymentStatus === 'PAID' ? (
                                                    <div className="flex items-center gap-2 text-emerald-600">
                                                        <CheckCircle className="w-4 h-4" />
                                                        <span className="text-[10px] font-bold uppercase tracking-widest">Settled</span>
                                                    </div>
                                                ) : r.paymentStatus === 'CASH_PENDING' ? (
                                                    <div className="flex items-center gap-2 text-amber-500 animate-pulse">
                                                        <Clock className="w-4 h-4" />
                                                        <span className="text-[10px] font-black uppercase tracking-widest italic">Verifying Cash</span>
                                                    </div>
                                                ) : (
                                                    <button 
                                                        onClick={() => { setSelectedOrder(r); setShowPayment(true); }}
                                                        className="flex items-center gap-2 text-rose-500 hover:text-rose-400 transition-colors"
                                                    >
                                                        <CreditCard className="w-4 h-4" />
                                                        <span className="text-[10px] font-black uppercase tracking-widest underline underline-offset-4">Pay Invoice</span>
                                                    </button>
                                                )}
                                            </td>
                                            <td className="px-10 py-8 text-right flex justify-end gap-3">
                                                {r.paymentStatus === 'PAID' && (
                                                    <button 
                                                        onClick={() => { setSelectedOrder(r); setShowInvoice(true); setTimeout(() => window.print(), 1000); }}
                                                        className="flex items-center gap-2 px-4 py-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20 hover:bg-emerald-500 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest"
                                                    >
                                                        <FileText className="w-4 h-4" />
                                                        Download
                                                    </button>
                                                )}
                                                <button 
                                                    onClick={() => { setSelectedOrder(r); setShowInvoice(true); }}
                                                    className="p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all group"
                                                    title="View Invoice"
                                                >
                                                    <FileText className="w-5 h-5 text-slate-400 group-hover:text-emerald-400" />
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Modals */}
            {selectedOrder && (
                <>
                    <PaymentModal 
                        order={selectedOrder} 
                        isOpen={showPayment} 
                        onClose={() => setShowPayment(false)} 
                        onSuccess={fetchMyRequests}
                    />
                    <InvoiceView 
                        order={selectedOrder} 
                        isOpen={showInvoice} 
                        onClose={() => setShowInvoice(false)} 
                    />
                </>
            )}
        </div>
    );
};

export default UserDashboard;
