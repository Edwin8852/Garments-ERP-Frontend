import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { CreditCard, QrCode, Banknote, ShieldCheck, ArrowRight, Loader } from 'lucide-react';

const PaymentPage = () => {
    const { orderId } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [paymentMethod, setPaymentMethod] = useState('');

    useEffect(() => {
        api.get(`/requests`).then(res => {
            const found = res.data.find(r => r.id === parseInt(orderId));
            setOrder(found);
            setLoading(false);
        });
    }, [orderId]);

    const handlePayment = async (method) => {
        setPaymentMethod(method);
        try {
            await api.post(`/payments/${orderId}/process`, { method });
            alert(`Success: Payment via ${method} confirmed!`);
            navigate('/orders');
        } catch (err) {
            alert('Payment failed');
        }
    };

    if (loading) return <div className="flex h-screen items-center justify-center bg-slate-50 text-emerald-600"><Loader className="animate-spin w-12 h-12" /></div>;
    if (!order) return <div className="flex h-screen items-center justify-center bg-slate-50 text-slate-400 font-bold uppercase tracking-widest text-xl">Order Not Found - 404</div>;

    const subtotal = order.totalAmount || 0;
    const gst = order.gstAmount || 0;
    const total = subtotal + gst;

    return (
        <div className="flex bg-slate-50 min-h-screen font-inter text-slate-900 overflow-hidden">
            <Sidebar />
            <div className="flex-1 ml-80 overflow-y-auto">
                <div className="p-12 pt-36">
                    <header className="mb-14">
                        <div className="text-emerald-600 font-bold text-xs tracking-widest mb-4 uppercase flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4" /> Secure Payment
                        </div>
                        <h2 className="text-5xl font-black text-slate-900 tracking-tighter">Checkout</h2>
                        <p className="text-slate-500 mt-2 font-medium tracking-tight">Select your preferred payment method to finalize your order</p>
                    </header>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Summary Section */}
                        <div className="bg-white border border-slate-200 rounded-[40px] p-12 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-800 uppercase tracking-tight mb-10 flex items-center justify-between">
                                Order Summary
                                <span className="text-emerald-600">#{order.id}</span>
                            </h3>
                            
                            <div className="space-y-6 mb-12 border-b border-slate-100 pb-12">
                                {order.RequestItems?.map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-center group">
                                        <div className="flex gap-4">
                                            <div className="w-12 h-12 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center">
                                                <span className="font-bold text-xs text-emerald-600">{item.size}</span>
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800 uppercase tracking-tight">{order.Product?.name}</p>
                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{item.color || 'Standard'} • {item.quantity} units</p>
                                            </div>
                                        </div>
                                        <p className="font-bold text-slate-900">₹{item.totalPrice?.toLocaleString()}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between text-slate-500 font-bold text-sm tracking-widest uppercase">
                                    <span>Subtotal</span>
                                    <span>₹{subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-emerald-600 font-bold text-sm tracking-widest uppercase">
                                    <span>GST (18%)</span>
                                    <span>₹{gst.toLocaleString()}</span>
                                </div>
                                <div className="pt-8 mt-8 border-t border-slate-200 flex justify-between items-end">
                                    <div>
                                        <p className="text-[10px] font-bold uppercase text-slate-400 tracking-widest mb-1">Total Amount</p>
                                        <p className="text-5xl font-black text-slate-900 tracking-tighter">₹{total.toLocaleString()}</p>
                                    </div>
                                    <ShieldCheck className="w-8 h-8 text-emerald-500 mb-2 opacity-20" />
                                </div>
                            </div>
                        </div>

                        {/* Method Selector */}
                        <div className="space-y-6">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-4 ml-4">Select Payment Method</label>
                            
                            <button 
                                onClick={() => handlePayment('QR')} 
                                className="w-full bg-white border border-slate-200 p-8 rounded-[32px] flex items-center justify-between transition-all group hover:border-emerald-600 hover:shadow-lg"
                            >
                                <div className="flex items-center gap-6">
                                    <div className="w-16 h-16 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-sm">
                                        <QrCode className="w-8 h-8" />
                                    </div>
                                    <div className="text-left">
                                        <h4 className="font-bold text-slate-800 text-xl uppercase tracking-tight">QR Payment</h4>
                                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Instant UPI Settlement</p>
                                    </div>
                                </div>
                                <ArrowRight className="w-6 h-6 text-slate-300 group-hover:text-emerald-600 transition-all" />
                            </button>

                            <button 
                                onClick={() => handlePayment('CARD')} 
                                className="w-full bg-white border border-slate-200 p-8 rounded-[32px] flex items-center justify-between transition-all group hover:border-rose-600 hover:shadow-lg"
                            >
                                <div className="flex items-center gap-6">
                                    <div className="w-16 h-16 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center group-hover:bg-rose-600 group-hover:text-white transition-all shadow-sm">
                                        <CreditCard className="w-8 h-8" />
                                    </div>
                                    <div className="text-left">
                                        <h4 className="font-bold text-slate-800 text-xl uppercase tracking-tight">Card Payment</h4>
                                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Debit / Credit Cards</p>
                                    </div>
                                </div>
                                <ArrowRight className="w-6 h-6 text-slate-300 group-hover:text-rose-600 transition-all" />
                            </button>

                            <button 
                                onClick={() => handlePayment('CASH')} 
                                className="w-full bg-white border border-slate-200 p-8 rounded-[32px] flex items-center justify-between transition-all group hover:border-emerald-600 hover:shadow-lg"
                            >
                                <div className="flex items-center gap-6">
                                    <div className="w-16 h-16 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-sm">
                                        <Banknote className="w-8 h-8" />
                                    </div>
                                    <div className="text-left">
                                        <h4 className="font-bold text-slate-800 text-xl uppercase tracking-tight">Cash Payment</h4>
                                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Verify at Warehouse</p>
                                    </div>
                                </div>
                                <ArrowRight className="w-6 h-6 text-slate-300 group-hover:text-emerald-600 transition-all" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;
