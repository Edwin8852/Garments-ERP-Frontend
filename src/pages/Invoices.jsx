import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { FileText, Download, Printer, ShieldCheck, ArrowLeft } from 'lucide-react';

const Invoices = () => {
    const [invoices, setInvoices] = useState([]);
    const [selectedInvoice, setSelectedInvoice] = useState(null);

    useEffect(() => {
        // Fetch requests with financial data
        api.get('/requests').then(res => {
            const billable = res.data.filter(r => r.paymentStatus !== 'PENDING');
            setInvoices(billable);
        });
    }, []);

    const InvoiceCard = ({ invoice }) => {
        const subtotal = invoice.totalAmount || 0;
        const gst = invoice.gstAmount || 0;
        const total = subtotal + gst;
        const hasItems = invoice.RequestItems && invoice.RequestItems.length > 0;

        return (
            <div className="bg-white p-16 rounded-[40px] shadow-2xl border border-slate-200 max-w-4xl mx-auto font-sans text-slate-800">
                <div className="flex justify-between items-start mb-16">
                    <div>
                        <h1 className="text-4xl font-black text-emerald-600 tracking-tighter uppercase mb-2 italic">Tax Invoice</h1>
                        <p className="text-slate-400 font-bold text-sm tracking-widest uppercase">#{invoice.invoiceNumber || 'INV-'+invoice.id}</p>
                    </div>
                    <div className="text-right">
                        <div className="flex items-center justify-end gap-2 text-emerald-600 font-black mb-2 uppercase italic">
                            <ShieldCheck className="w-6 h-6" /> Garments ERP
                        </div>
                        <p className="text-sm font-medium text-slate-500">Global Industrial Hub, Phase II</p>
                        <p className="text-sm font-medium text-slate-500">GSTIN: 27AAAAA0000A1Z5</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-12 mb-16 pb-12 border-b border-slate-100">
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Customer Details</h4>
                        <p className="font-bold text-xl uppercase italic">{invoice.User?.name}</p>
                        <p className="text-slate-500 font-medium">Internal ID: #USR-{invoice.User?.id}</p>
                        <p className="text-slate-500 text-sm mt-1">{invoice.User?.email}</p>
                    </div>
                    <div className="text-right">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Invoice Details</h4>
                        <p className="font-bold text-slate-700">Issued: {new Date(invoice.createdAt).toLocaleDateString()}</p>
                        <p className="text-slate-500 font-medium">Payment: {invoice.paymentMethod}</p>
                    </div>
                </div>

                <table className="w-full mb-16">
                    <thead className="border-b-2 border-slate-900">
                        <tr className="text-left py-4">
                            <th className="py-4 text-[10px] uppercase font-black tracking-widest">Description</th>
                            <th className="py-4 text-[10px] uppercase font-black tracking-widest text-center">Size</th>
                            <th className="py-4 text-[10px] uppercase font-black tracking-widest text-right">Rate</th>
                            <th className="py-4 text-[10px] uppercase font-black tracking-widest text-center">Qty</th>
                            <th className="py-4 text-[10px] uppercase font-black tracking-widest text-right">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {hasItems ? (
                            invoice.RequestItems.map((item, idx) => (
                                <tr key={idx} className="py-6">
                                    <td className="py-8">
                                        <p className="font-bold text-lg text-slate-900 uppercase italic">{invoice.Product?.name}</p>
                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Industrial Grade Garment</p>
                                    </td>
                                    <td className="py-8 text-center font-bold text-indigo-600 uppercase">{item.size}</td>
                                    <td className="py-8 text-right font-mono font-medium">₹{item.pricePerUnit?.toLocaleString()}</td>
                                    <td className="py-8 text-center font-bold">{item.quantity}</td>
                                    <td className="py-8 text-right font-bold text-xl italic tracking-tight text-slate-900">₹{item.totalPrice?.toLocaleString()}</td>
                                </tr>
                            ))
                        ) : (
                            <tr className="py-6">
                                <td className="py-8">
                                    <p className="font-bold text-lg text-slate-900 uppercase italic">{invoice.Product?.name}</p>
                                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Standard Item</p>
                                </td>
                                <td className="py-8 text-center font-bold text-emerald-600 uppercase">{invoice.size}</td>
                                <td className="py-8 text-right font-mono font-medium">₹{invoice.Product?.price.toLocaleString()}</td>
                                <td className="py-8 text-center font-bold">{invoice.quantity}</td>
                                <td className="py-8 text-right font-bold text-xl italic tracking-tight text-slate-900">₹{(invoice.Product?.price * invoice.quantity).toLocaleString()}</td>
                            </tr>
                        )}
                    </tbody>
                </table>

                <div className="flex justify-end pr-4">
                    <div className="w-80 space-y-4">
                        <div className="flex justify-between text-slate-400">
                            <span className="font-bold text-[10px] uppercase tracking-widest">Subtotal</span>
                            <span className="font-bold">₹{subtotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-rose-500">
                            <span className="font-bold text-[10px] uppercase tracking-widest">GST (18%)</span>
                            <span className="font-bold">₹{gst.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center pt-6 border-t-2 border-slate-900">
                            <span className="font-black text-[10px] uppercase tracking-[0.3em]">Total Payable</span>
                            <span className="font-black text-4xl text-emerald-600 italic tracking-tighter">₹{total.toLocaleString()}</span>
                        </div>
                    </div>
                </div>

                <div className="mt-24 pt-8 border-t border-slate-100 flex justify-between items-center">
                    <div className="text-[10px] font-bold text-slate-300 tracking-widest uppercase">
                        Computer Generated Invoice
                    </div>
                    {invoice.paymentStatus === 'PAID' ? (
                        <div className="px-6 py-2 border-2 border-emerald-500 text-emerald-500 font-black uppercase text-xl rotate-[-12deg] opacity-60">
                            PAID ✔
                        </div>
                    ) : (
                        <div className="px-6 py-2 border-2 border-rose-500 text-rose-500 font-black uppercase text-xl rotate-[-12deg] opacity-60">
                            PENDING
                        </div>
                    )}
                </div>
            </div>
        );
    }

    if (selectedInvoice) {
        return (
            <div className="flex bg-slate-50 min-h-screen">
                <Sidebar />
                <div className="flex-1 ml-72 p-10 overflow-y-auto">
                    <div className="mb-12 flex justify-between max-w-4xl mx-auto">
                        <button onClick={() => setSelectedInvoice(null)} className="text-slate-500 hover:text-slate-900 font-black uppercase text-[10px] tracking-widest flex items-center gap-2 transition-all">
                             <ArrowLeft className="w-4 h-4" /> Back to History
                        </button>
                        <div className="flex gap-4">
                            <button onClick={() => window.print()} className="bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hover:scale-105 transition-all text-emerald-600" title="Print Invoice"><Printer className="w-5 h-5"/></button>
                            <button onClick={() => window.print()} className="bg-emerald-600 p-4 rounded-2xl shadow-xl hover:bg-emerald-700 hover:scale-105 transition-all text-white flex items-center gap-3 font-black text-[10px] uppercase tracking-widest" title="Download">
                                <Download className="w-5 h-5"/> Download PDF
                            </button>
                        </div>
                    </div>
                    <InvoiceCard invoice={selectedInvoice} />
                </div>
            </div>
        )
    }

    return (
        <div className="flex bg-slate-50 min-h-screen">
            <Sidebar />
            <div className="flex-1 ml-72 p-12">
                <header className="mb-14">
                    <h2 className="text-5xl font-black text-slate-900 tracking-tighter italic uppercase">Invoice History</h2>
                    <p className="text-slate-500 mt-2 font-medium">Review invoices and payment records</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {invoices.map((inv) => (
                        <div 
                            key={inv.id} 
                            onClick={() => setSelectedInvoice(inv)}
                            className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-200 cursor-pointer hover:shadow-lg hover:-translate-y-2 transition-all group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 italic font-black text-emerald-100 text-6xl flex items-center justify-center translate-x-4 -translate-y-4">
                                #
                            </div>
                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-8">
                                    <div className="p-4 bg-emerald-600 text-white rounded-2xl shadow-lg group-hover:bg-slate-900 transition-colors">
                                        <FileText className="w-6 h-6" />
                                    </div>
                                    <span className="font-mono text-xs text-slate-400 font-bold">INV-{inv.id}</span>
                                </div>
                                <h4 className="font-bold text-slate-800 text-xl mb-1 uppercase tracking-tight line-clamp-1">{inv.Product?.name}</h4>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest pb-6 mb-6 border-b border-slate-50">Customer: {inv.User?.name}</p>
                                
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-[10px] font-black uppercase text-slate-300 tracking-widest mb-1">Settlement</p>
                                        <p className="text-3xl font-black text-emerald-600 italic">₹{((inv.totalAmount || 0) + (inv.gstAmount || 0)).toLocaleString()}</p>
                                    </div>
                                    <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-all">
                                        <Download className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {invoices.length === 0 && (
                    <div className="h-96 border-4 border-dashed border-slate-100 rounded-[50px] flex flex-col items-center justify-center">
                        <FileText className="w-16 h-16 text-slate-200 mb-6" />
                        <p className="text-slate-300 font-black text-xs uppercase tracking-[0.5em]">No Records Found</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Invoices;
