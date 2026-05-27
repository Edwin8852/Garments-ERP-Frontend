import React, { useState } from 'react';
import { QrCode, CreditCard, Banknote, X, CheckCircle, ShieldCheck } from 'lucide-react';
import api from '../services/api';

const PaymentModal = ({ order, isOpen, onClose, onSuccess }) => {
    const [method, setMethod] = useState(null);
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handlePayment = async (selectedMethod) => {
        setLoading(true);
        try {
            await api.post(`/payments/${order.id}/pay`, { method: selectedMethod });
            onSuccess();
            onClose();
        } catch (err) {
            alert('Payment execution failed. Please retry.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-[#020617]/90 backdrop-blur-xl z-[100] flex items-center justify-center p-6">
            <div className="bg-[#0f172a] border border-white/10 w-full max-w-xl rounded-[48px] overflow-hidden shadow-2xl relative">
                <button onClick={onClose} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors">
                    <X className="w-6 h-6" />
                </button>

                <div className="p-12">
                    <div className="mb-10 text-center">
                        <div className="inline-flex p-4 bg-emerald-500/10 rounded-2xl mb-6">
                            <ShieldCheck className="w-8 h-8 text-emerald-500" />
                        </div>
                        <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">Secure Checkout</h2>
                        <p className="text-slate-500 font-medium mt-2 lowercase">Authorize transaction for Reference #RQ-{order.id}</p>
                    </div>

                    {!method ? (
                        <div className="grid grid-cols-1 gap-6">
                            <button 
                                onClick={() => setMethod('QR')}
                                className="group bg-white/5 border border-white/5 p-6 rounded-3xl flex items-center justify-between hover:border-emerald-500/50 hover:bg-white/10 transition-all duration-500"
                            >
                                <div className="flex items-center gap-5">
                                    <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <QrCode className="text-white w-7 h-7" />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-white font-bold text-lg">UPI / QR Code</p>
                                        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Instant settlement</p>
                                    </div>
                                </div>
                                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-emerald-500 group-hover:border-transparent transition-all">
                                    <CheckCircle className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                            </button>

                            <button 
                                onClick={() => handlePayment('CARD')}
                                className="group bg-white/5 border border-white/5 p-6 rounded-3xl flex items-center justify-between hover:border-indigo-500/50 hover:bg-white/10 transition-all duration-500"
                            >
                                <div className="flex items-center gap-5">
                                    <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <CreditCard className="text-white w-7 h-7" />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-white font-bold text-lg">Credit / Debit Card</p>
                                        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Secure Gateway</p>
                                    </div>
                                </div>
                                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-indigo-500 group-hover:border-transparent transition-all">
                                    <CheckCircle className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                            </button>

                            <button 
                                onClick={() => handlePayment('CASH')}
                                className="group bg-white/5 border border-white/5 p-6 rounded-3xl flex items-center justify-between hover:border-indigo-500/50 hover:bg-white/10 transition-all duration-500"
                            >
                                <div className="flex items-center gap-5">
                                    <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Banknote className="text-white w-7 h-7" />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-white font-bold text-lg">Cash / Office Payment</p>
                                        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest text-rose-500 italic">Manual Verification Required</p>
                                    </div>
                                </div>
                                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-indigo-500 group-hover:border-transparent transition-all">
                                    <CheckCircle className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                            </button>
                        </div>
                    ) : (
                        <div className="text-center animate-in zoom-in duration-500">
                             <div className="p-10 bg-white/5 rounded-[40px] border border-white/10 mb-10 inline-block">
                                <img 
                                    src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=GARMENTS-ERP-UPI" 
                                    alt="UPI QR" 
                                    className="rounded-2xl shadow-2xl brightness-90 contrast-125"
                                />
                             </div>
                             <p className="text-slate-500 font-medium mb-10">Scan the QR code above to finalize your payment of <span className="text-white font-black italic">₹{(order.Product?.price * order.quantity * 1.18).toFixed(2)}</span></p>
                             <div className="flex gap-4">
                                <button onClick={() => setMethod(null)} className="flex-1 py-4 rounded-2xl border border-white/10 text-slate-400 font-bold hover:bg-white/5 transition-all uppercase text-[10px] tracking-widest">Switch Method</button>
                                <button 
                                    onClick={() => handlePayment('QR')}
                                    className="flex-1 py-4 rounded-2xl bg-emerald-600 text-white font-black hover:bg-emerald-500 transition-all uppercase text-[10px] tracking-widest shadow-2xl shadow-emerald-600/30"
                                >
                                    Confirm Transfer
                                </button>
                             </div>
                        </div>
                    )}
                </div>
                
                <div className="bg-white/5 px-12 py-6 border-t border-white/5 text-center">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">End-to-end Encrypted Architecture</p>
                </div>
            </div>
        </div>
    );
};

export default PaymentModal;
