import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import InvoiceView from '../components/InvoiceView';
import api from '../services/api';
import { Search, Filter, FileText, ChevronRight, Clock, CheckCircle, Package, Truck, LayoutGrid } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { StatusBadge } from '../components/common/Badges';

const OrderHistory = () => {
    const [orders, setOrders] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showInvoice, setShowInvoice] = useState(false);
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        api.get('/requests').then(res => setOrders(res.data));
    }, []);

    const filteredOrders = orders.filter(o => 
        o.Product?.name.toLowerCase().includes(search.toLowerCase()) ||
        o.invoiceNumber?.toLowerCase().includes(search.toLowerCase()) ||
        o.User?.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="flex bg-slate-50 min-h-screen font-inter overflow-hidden text-slate-900">
            <Sidebar />
            <div className="flex-1 ml-80 overflow-y-auto">
                <Navbar onSearch={setSearch} />
                <div className="p-12 pt-36">
                    <header className="mb-14">
                        <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-widest mb-4">
                            <LayoutGrid className="w-4 h-4" /> Reports
                        </div>
                        <h2 className="text-6xl font-black text-slate-900 tracking-tighter">Order Ledger</h2>
                        <p className="text-slate-500 mt-2 font-medium tracking-tight">Access complete historical order records and financial reports</p>
                    </header>

                    <div className="space-y-4">
                        <AnimatePresence>
                            {filteredOrders.map((o, i) => (
                                <motion.div 
                                    key={o.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="bg-white border border-slate-200 rounded-3xl p-8 flex items-center justify-between hover:shadow-lg transition-all"
                                >
                                    <div className="flex items-center gap-10 flex-1">
                                        <div className="w-16 h-16 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center font-bold text-slate-400 shadow-sm">
                                            #{o.id}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-3 mb-1">
                                                <h4 className="font-bold text-xl text-slate-800 tracking-tight leading-none uppercase">{o.Product?.name}</h4>
                                                <span className="text-[10px] bg-slate-50 border border-slate-200 px-3 py-1 rounded-full font-bold text-slate-500 uppercase">{o.User?.name}</span>
                                            </div>
                                            <div className="flex gap-2">
                                                {o.RequestItems?.map((item, idx) => (
                                                    <span key={idx} className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-1 rounded border border-emerald-100">
                                                        {item.size}: {item.quantity}u
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-12">
                                        <div className="text-right w-40">
                                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Total Value</p>
                                            <p className="font-bold text-lg text-slate-900">₹{(o.totalAmount + o.gstAmount).toLocaleString()}</p>
                                        </div>

                                        <div className="w-32">
                                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-2 text-center">Payment</p>
                                            <div className="flex justify-center">
                                                <StatusBadge status={o.paymentStatus} />
                                            </div>
                                        </div>

                                        <div className="w-32 text-center">
                                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-2 text-center">Fulfillment</p>
                                            <div className="flex justify-center">
                                                <StatusBadge status={o.status} />
                                            </div>
                                        </div>

                                        <button 
                                            onClick={() => { setSelectedOrder(o); setShowInvoice(true); }}
                                            className="p-5 bg-slate-50 text-slate-400 hover:text-emerald-600 rounded-2xl transition-all border border-slate-200"
                                        >
                                            <FileText className="w-5 h-5" />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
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

export default OrderHistory;
