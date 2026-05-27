import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { Plus, Edit, Trash2, Search, X, Settings2, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ProductManagement = () => {
    const [products, setProducts] = useState([]);
    const [pricingRules, setPricingRules] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [showRulesModal, setShowRulesModal] = useState(false);
    const [form, setForm] = useState({ name: '', category: '', price: '' });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchProducts();
        fetchRules();
    }, []);

    const fetchProducts = async () => {
        const res = await api.get('/products');
        setProducts(res.data);
    };

    const fetchRules = async () => {
        const res = await api.get('/products/pricing-rules');
        setPricingRules(res.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await api.put(`/products/${editingId}`, form);
            } else {
                await api.post('/products', form);
            }
            setShowModal(false);
            setForm({ name: '', category: '', price: '' });
            setEditingId(null);
            fetchProducts();
        } catch (err) {
            alert('Operation failed');
        }
    };

    const handleRuleUpdate = async (size, adjustment) => {
        try {
            await api.post('/products/pricing-rules', { size, adjustment });
            fetchRules();
        } catch (err) {
            alert('Failed to update rule');
        }
    };

    const handleEdit = (p) => {
        setForm({ name: p.name, category: p.category, price: p.price });
        setEditingId(p.id);
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            await api.delete(`/products/${id}`);
            fetchProducts();
        }
    };

    return (
        <div className="flex bg-slate-50 min-h-screen">
            <Sidebar />
            <div className="flex-1 ml-72 p-10">
                <header className="mb-10 flex justify-between items-end">
                    <div>
                        <h2 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            Catalog & Pricing
                        </h2>
                        <p className="text-slate-500 mt-1">Manage garment catalog and size-wise pricing rules</p>
                    </div>
                    <div className="flex gap-4">
                        <button 
                            onClick={() => setShowRulesModal(true)}
                            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition-all shadow-sm"
                        >
                            <Settings2 className="w-5 h-5" />
                            Pricing Rules
                        </button>
                        <button 
                            onClick={() => { setEditingId(null); setForm({name:'', category:'', price:''}); setShowModal(true); }}
                            className="bg-primary hover:bg-primary/90 text-white flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-primary/20"
                        >
                            <Plus className="w-5 h-5" />
                            Add New Item
                        </button>
                    </div>
                </header>

                <div className="bg-white rounded-[32px] shadow-xl overflow-hidden border border-slate-100">
                    <div className="p-6 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
                        <div className="relative w-96">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                            <input type="text" placeholder="Search products..." className="w-full pl-12 pr-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary outline-none" />
                        </div>
                    </div>
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 text-slate-400 text-xs uppercase font-bold tracking-wider">
                            <tr>
                                <th className="px-8 py-4">Product Name</th>
                                <th className="px-8 py-4">Category</th>
                                <th className="px-8 py-4">Base Price</th>
                                <th className="px-8 py-4">Last Updated</th>
                                <th className="px-8 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {products.map((p) => (
                                <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-6 font-bold text-slate-700">{p.name}</td>
                                    <td className="px-8 py-6">
                                        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-semibold">
                                            {p.category}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 font-mono text-primary font-bold">₹{p.price}</td>
                                    <td className="px-8 py-6 text-slate-400 text-sm">
                                        {new Date(p.updatedAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-8 py-6 text-right space-x-2">
                                        <button onClick={() => handleEdit(p)} className="p-2 text-slate-400 hover:text-primary transition-colors">
                                            <Edit className="w-5 h-5" />
                                        </button>
                                        <button onClick={() => handleDelete(p.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pricing Rules Modal */}
                <AnimatePresence>
                    {showRulesModal && (
                        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
                            <motion.div 
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                className="bg-white rounded-[40px] shadow-2xl w-full max-w-2xl overflow-hidden"
                            >
                                <div className="p-10 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                                    <div>
                                        <h3 className="text-3xl font-black text-slate-800 italic uppercase italic tracking-tighter">Size Pricing Rules</h3>
                                        <p className="text-slate-500 font-medium">Configure global price adjustments per size</p>
                                    </div>
                                    <button onClick={() => setShowRulesModal(false)} className="p-3 bg-white shadow-sm rounded-2xl hover:bg-slate-100 transition-colors">
                                        <X className="w-6 h-6 text-slate-400" />
                                    </button>
                                </div>
                                <div className="p-10 space-y-6">
                                    <div className="grid grid-cols-5 gap-4 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-2 px-4">
                                        <div className="col-span-2">Size Profile</div>
                                        <div className="col-span-2">Adjustment (₹)</div>
                                        <div className="text-right whitespace-nowrap">Status</div>
                                    </div>
                                    {pricingRules.map((rule) => (
                                        <div key={rule.size} className="grid grid-cols-5 gap-4 items-center bg-slate-50 p-6 rounded-3xl border border-slate-100">
                                            <div className="col-span-2">
                                                <span className="text-xl font-black text-slate-800">{rule.size}</span>
                                            </div>
                                            <div className="col-span-2">
                                                <input 
                                                    type="number" 
                                                    defaultValue={rule.adjustment}
                                                    onBlur={(e) => handleRuleUpdate(rule.size, parseFloat(e.target.value))}
                                                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 font-bold focus:ring-2 focus:ring-primary outline-none"
                                                />
                                            </div>
                                            <div className="flex justify-end">
                                               <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500">
                                                   <Save className="w-4 h-4" />
                                               </div>
                                            </div>
                                        </div>
                                    ))}
                                    <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest mt-4">
                                        Changes are applied in real-time to all new orders.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>

                {/* Product Modal */}
                <AnimatePresence>
                    {showModal && (
                        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                            <motion.div 
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                className="bg-white rounded-[32px] shadow-2xl w-full max-w-lg overflow-hidden"
                            >
                                <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                                    <h3 className="text-2xl font-black text-slate-800 tracking-tighter uppercase">{editingId ? 'Edit Item' : 'Add New Item'}</h3>
                                    <button onClick={() => setShowModal(false)} className="p-2 hover:bg-white rounded-full transition-colors">
                                         <X className="w-6 h-6 text-slate-400" />
                                     </button>
                                 </div>
                                 <form onSubmit={handleSubmit} className="p-8 space-y-6">
                                     <div className="space-y-1">
                                         <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Product Name</label>
                                         <input 
                                             type="text" 
                                             className="input-field" 
                                             placeholder="e.g. Premium Cotton Shirt" 
                                             value={form.name} 
                                             onChange={e => setForm({...form, name: e.target.value})}
                                             required 
                                         />
                                     </div>
                                     <div className="grid grid-cols-2 gap-6">
                                         <div className="space-y-1">
                                             <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Category</label>
                                             <select 
                                                 className="input-field appearance-none" 
                                                 value={form.category} 
                                                 onChange={e => setForm({...form, category: e.target.value})}
                                                 required
                                             >
                                                 <option value="">Select Category</option>
                                                 <option value="Casual">Casual</option>
                                                 <option value="Formal">Formal</option>
                                                 <option value="Workwear">Workwear</option>
                                                 <option value="Accessories">Accessories</option>
                                             </select>
                                         </div>
                                         <div className="space-y-1">
                                             <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Base Price (₹)</label>
                                             <input 
                                                 type="number" 
                                                 step="0.01" 
                                                 className="input-field" 
                                                 placeholder="0.00" 
                                                 value={form.price} 
                                                 onChange={e => setForm({...form, price: e.target.value})}
                                                 required 
                                             />
                                         </div>
                                     </div>
                                     <div className="pt-4">
                                         <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl text-lg font-black uppercase tracking-widest transition-all shadow-lg shadow-emerald-600/20">
                                             {editingId ? 'Save Changes' : 'Add Item'}
                                         </button>
                                     </div>
                                 </form>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default ProductManagement;
