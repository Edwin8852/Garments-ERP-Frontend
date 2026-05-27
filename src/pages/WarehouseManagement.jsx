import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { Warehouse as WarehouseIcon, Package, PlusCircle, MinusCircle, Layers } from 'lucide-react';
import { StatusBadge } from '../components/common/Badges';

const WarehouseManagement = () => {
    const [stock, setStock] = useState([]);
    const [materials, setMaterials] = useState([]);
    const [products, setProducts] = useState([]);
    const [showStockModal, setShowStockModal] = useState(false);
    const [stockForm, setStockForm] = useState({ productId: '', size: '', quantity: 0, operation: 'IN' });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const [s, m, p] = await Promise.all([
            api.get('/warehouse/stock'),
            api.get('/warehouse/raw-materials'),
            api.get('/products')
        ]);
        setStock(s.data);
        setMaterials(m.data);
        setProducts(p.data);
    };

    const handleStockSubmit = async (e) => {
        e.preventDefault();
        await api.post('/warehouse/stock', { ...stockForm, quantity: parseInt(stockForm.quantity) });
        setShowStockModal(false);
        fetchData();
    };

    return (
        <div className="flex bg-slate-50 min-h-screen">
            <Sidebar />
            <div className="flex-1 ml-72 p-10">
                <header className="mb-10 flex justify-between items-center">
                    <div>
                        <h2 className="text-3xl font-black text-slate-800 tracking-tight">Inventory Control</h2>
                        <p className="text-slate-500 mt-1">Monitor finished goods and raw materials</p>
                    </div>
                    <button onClick={() => setShowStockModal(true)} className="btn-primary flex items-center gap-2">
                        <PlusCircle className="w-5 h-5" />
                        Adjust Finished Goods
                    </button>
                </header>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    <div className="xl:col-span-2 space-y-8">
                        {/* Alerts Section */}
                        {stock.some(s => s.status !== 'IN_STOCK') && (
                            <section className="bg-amber-50 border-2 border-amber-200 p-6 rounded-[32px] flex flex-col gap-4">
                                <h4 className="text-amber-800 font-black text-xs uppercase tracking-[0.2em] flex items-center gap-2">
                                    <span className="w-2 h-2 bg-amber-500 rounded-full animate-ping"></span>
                                    Critical Inventory Alerts
                                </h4>
                                <div className="flex flex-wrap gap-3">
                                    {stock.filter(s => s.status !== 'IN_STOCK').map(item => (
                                        <div key={item.id} className="bg-white px-4 py-3 rounded-2xl border border-amber-300 shadow-sm flex items-center justify-between gap-6 transition-transform hover:scale-105">
                                            <span className="text-sm font-bold text-slate-800">{item.Product?.name} ({item.size})</span>
                                            <StatusBadge status={item.status} />
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        <section className="bg-white p-8 rounded-[32px] shadow-xl border border-slate-100">
                            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                                <Package className="text-primary w-6 h-6" />
                                Finished Goods Warehouse
                            </h3>
                            <div className="overflow-hidden rounded-2xl border border-slate-50">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-bold tracking-widest">
                                        <tr>
                                            <th className="px-6 py-4">Product</th>
                                            <th className="px-6 py-4 text-center">Size</th>
                                            <th className="px-6 py-4 text-right">Qty in Stock</th>
                                            <th className="px-6 py-4 text-right">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {stock.map((item) => (
                                            <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
                                                <td className="px-6 py-4 font-bold text-slate-700">{item.Product?.name}</td>
                                                <td className="px-6 py-4 text-center">
                                                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-bold uppercase">{item.size}</span>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-4">
                                                        {(item.status === 'LOW_STOCK' || item.status === 'OUT_OF_STOCK') && (
                                                            <button 
                                                                onClick={async () => {
                                                                    const amount = prompt('Enter refill quantity:', '100');
                                                                    if (!amount || isNaN(amount)) return;
                                                                    try {
                                                                        await api.patch(`/warehouse/refill/${item.id}`, { amount: parseInt(amount) });
                                                                        alert('Stock Refilled Successfully');
                                                                        fetchData();
                                                                    } catch (err) {
                                                                        alert(err.response?.data?.message || 'Refill failed');
                                                                    }
                                                                }}
                                                                className="px-3 py-1 bg-emerald-500 text-white rounded-lg text-[10px] font-black uppercase shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 transition-all"
                                                            >
                                                                Refill Stock
                                                            </button>
                                                        )}
                                                        <span className="font-mono font-bold">{item.quantity}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-right transform group-hover:scale-105 transition-transform">
                                                    <StatusBadge status={item.status} />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    </div>

                    <div className="space-y-8">
                        <section className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-200">
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-slate-800">
                                <Layers className="w-6 h-6 text-emerald-600" />
                                Raw Materials
                            </h3>
                            <div className="space-y-4">
                                {materials.length === 0 && <p className="text-slate-400 italic text-sm">No materials tracked</p>}
                                {materials.map((m) => (
                                    <div key={m.id} className="p-5 bg-slate-50 rounded-2xl border border-slate-100 group">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="font-bold text-slate-700">{m.name}</span>
                                            <span className="text-emerald-600 font-bold tracking-tight">{m.quantity} u</span>
                                        </div>
                                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                                            <div 
                                                className={`h-full ${m.quantity < 100 ? 'bg-rose-500' : 'bg-emerald-600'} transition-all duration-1000`} 
                                                style={{ width: `${Math.min(m.quantity / 5, 100)}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>

                {showStockModal && (
                    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <div className="bg-white rounded-[32px] p-8 max-w-md w-full shadow-2xl border border-slate-100">
                            <h3 className="text-2xl font-black text-slate-800 mb-6">Adjust Stock</h3>
                            <form onSubmit={handleStockSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Product</label>
                                    <select 
                                        required 
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 outline-none"
                                        value={stockForm.productId}
                                        onChange={(e) => setStockForm({...stockForm, productId: e.target.value})}
                                    >
                                        <option value="">Select Product...</option>
                                        {products.map(p => (
                                            <option key={p.id} value={p.id}>{p.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Size</label>
                                        <select 
                                            required 
                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 outline-none"
                                            value={stockForm.size}
                                            onChange={(e) => setStockForm({...stockForm, size: e.target.value})}
                                        >
                                            <option value="">Size...</option>
                                            {['S', 'M', 'L', 'XL', 'XXL', '32', '34', '36', '38', '40', '42'].map(s => (
                                                <option key={s} value={s}>{s}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Operation</label>
                                        <select 
                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 outline-none"
                                            value={stockForm.operation}
                                            onChange={(e) => setStockForm({...stockForm, operation: e.target.value})}
                                        >
                                            <option value="IN">ADD (IN)</option>
                                            <option value="OUT">DEDUCT (OUT)</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Quantity</label>
                                    <input 
                                        type="number" 
                                        required 
                                        min="1"
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 outline-none"
                                        value={stockForm.quantity}
                                        onChange={(e) => setStockForm({...stockForm, quantity: e.target.value})}
                                    />
                                </div>
                                <div className="pt-4 flex gap-3">
                                    <button 
                                        type="button" 
                                        onClick={() => setShowStockModal(false)}
                                        className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 text-slate-600 font-bold uppercase tracking-widest text-xs hover:bg-slate-50 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        type="submit" 
                                        className="flex-1 px-4 py-3 rounded-xl bg-primary text-white font-bold uppercase tracking-widest text-xs hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
                                    >
                                        Confirm
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WarehouseManagement;
