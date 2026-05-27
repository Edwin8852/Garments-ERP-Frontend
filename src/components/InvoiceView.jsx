import React from 'react';
import { X, Printer, ShieldCheck, IndianRupee, Factory } from 'lucide-react';

const InvoiceView = ({ order, isOpen, onClose }) => {
    if (!isOpen || !order) return null;

    const hasItems = order.RequestItems && order.RequestItems.length > 0;
    const subtotal = order.totalAmount || 0;
    const gstPrice = order.gstAmount || 0;
    const totalPrice = subtotal + gstPrice;

    return (
        <div className="fixed inset-0 bg-[#020617]/95 backdrop-blur-3xl z-[100] flex items-center justify-center p-6 overflow-y-auto">
            <div className="w-full max-w-4xl bg-white rounded-[40px] shadow-2xl relative text-slate-800 overflow-hidden min-h-[90vh] my-10">
                
                {/* Header Section */}
                <div className="bg-[#0f172a] p-12 text-white flex justify-between items-start">
                    <div>
                        <div className="flex items-center gap-3 mb-6 bg-indigo-500/20 w-fit px-4 py-1.5 rounded-full border border-indigo-500/30">
                            <ShieldCheck className="w-4 h-4 text-indigo-500" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">Authentic Invoice</span>
                        </div>
                        <h1 className="text-5xl font-black italic uppercase tracking-tighter leading-none mb-1">GARMENTS</h1>
                        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500">Global Enterprise</p>
                    </div>
                    <div className="text-right">
                        <p className="text-4xl font-black italic mb-2">TAX INVOICE</p>
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]"># {order.invoiceNumber || 'PENDING_GENERATION'}</p>
                    </div>
                </div>

                <div className="p-16">
                    {/* Meta Data */}
                    <div className="grid grid-cols-2 gap-20 mb-20">
                        <div>
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-6">Billed To</h4>
                            <p className="text-xl font-black uppercase tracking-tight mb-2">Account Entry #{order.userId}</p>
                            <p className="text-sm text-slate-500 font-medium">Garments ERP Node: Local Cluster</p>
                        </div>
                        <div className="text-right">
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-6">Payment Status</h4>
                            <div className="inline-block relative">
                                {order.paymentStatus === 'PAID' ? (
                                    <div className="w-32 h-32 border-8 border-emerald-500 rounded-full flex items-center justify-center text-emerald-500 font-black text-2xl uppercase tracking-tighter rotate-[-15deg] shadow-[0_0_20px_rgba(16,185,129,0.3)] bg-emerald-500/5 select-none scale-125">
                                        <div className="border-2 border-emerald-500 w-24 h-24 rounded-full flex items-center justify-center">
                                            PAID
                                        </div>
                                    </div>
                                ) : order.paymentStatus === 'CASH_PENDING' ? (
                                    <div className="border-4 border-rose-500 text-rose-500 px-8 py-4 rounded-2xl font-black text-2xl uppercase tracking-widest rotate-[-6deg] opacity-80 select-none">
                                        CASH PENDING
                                    </div>
                                ) : (
                                    <div className="border-4 border-amber-500 text-amber-500 px-8 py-4 rounded-2xl font-black text-2xl uppercase tracking-widest rotate-[-5deg] opacity-80 select-none">
                                        PAYMENT PENDING
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <table className="w-full mb-20">
                        <thead>
                            <tr className="border-b-2 border-slate-100 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                                <th className="py-6 text-left">Description</th>
                                <th className="py-6 text-center">Size</th>
                                <th className="py-6 text-center">Unit Price</th>
                                <th className="py-6 text-center">Qty</th>
                                <th className="py-6 text-right">Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {hasItems ? (
                                order.RequestItems.map((item, idx) => (
                                    <tr key={idx}>
                                        <td className="py-8">
                                            <p className="font-black text-xl tracking-tight uppercase italic">{order.Product?.name}</p>
                                            <p className="text-xs text-slate-500 font-medium mt-1 uppercase tracking-widest flex items-center gap-2">
                                                <Factory className="w-3 h-3" /> Managed Logistics Batch
                                            </p>
                                        </td>
                                        <td className="py-8 text-center font-bold text-slate-500">{item.size}</td>
                                        <td className="py-8 text-center font-bold">₹{item.pricePerUnit?.toLocaleString()}</td>
                                        <td className="py-8 text-center font-black">{item.quantity}</td>
                                        <td className="py-8 text-right font-black text-xl italic tracking-tight">₹{item.totalPrice?.toLocaleString()}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td className="py-8">
                                        <p className="font-black text-xl tracking-tight uppercase italic">{order.Product?.name}</p>
                                        <p className="text-xs text-slate-500 font-medium mt-1 uppercase tracking-widest flex items-center gap-2">
                                            <Factory className="w-3 h-3" /> Managed Logistics Batch
                                        </p>
                                    </td>
                                    <td className="py-8 text-center font-bold text-slate-500">{order.size}</td>
                                    <td className="py-8 text-center font-bold">₹{order.Product?.price.toLocaleString()}</td>
                                    <td className="py-8 text-center font-black">{order.quantity}</td>
                                    <td className="py-8 text-right font-black text-xl italic tracking-tight">₹{(order.Product?.price * order.quantity).toLocaleString()}</td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    {/* Calculation */}
                    <div className="flex justify-end pt-10 border-t-4 border-slate-900">
                        <div className="w-80 space-y-6">
                            <div className="flex justify-between items-center text-slate-500">
                                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Subtotal</span>
                                <span className="font-bold">₹{subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center text-rose-500">
                                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Procurement Tax (GST 18%)</span>
                                <span className="font-bold">₹{gstPrice.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center pt-6 border-t border-slate-100">
                                <span className="text-xl font-black uppercase tracking-tighter italic">Grand Total</span>
                                <div className="text-right">
                                    <span className="text-4xl font-black text-indigo-600 block leading-none tabular-nums">₹{totalPrice.toLocaleString()}</span>
                                    <p className="text-[10px] text-slate-400 font-bold mt-2 uppercase tracking-widest italic">Inclusive of all taxes</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer buttons */}
                <div className="bg-slate-50 p-12 flex justify-between items-center border-t border-slate-100">
                    <button onClick={onClose} className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all">
                        Exit Preview
                    </button>
                    <div className="flex gap-4">
                        <button onClick={() => window.print()} className="px-8 py-4 border border-slate-200 rounded-2xl font-bold flex items-center gap-3 hover:bg-white transition-all">
                            <Printer className="w-5 h-5 text-indigo-500" /> Print Record
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InvoiceView;
