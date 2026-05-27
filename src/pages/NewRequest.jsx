import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { Send, Shirt, Layers, Plus, Trash2, Calculator, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const NewRequest = () => {
    const [products, setProducts] = useState([]);
    const [pricingRules, setPricingRules] = useState([]);
    const [productId, setProductId] = useState('');
    const [urgency, setUrgency] = useState('Medium');
    const [note, setNote] = useState('');
    const [items, setItems] = useState([{ size: 'M', quantity: 1, color: 'Black', material: 'Cotton' }]);
    const navigate = useNavigate();

    useEffect(() => {
        api.get('/products').then(res => setProducts(res.data));
        api.get('/products/pricing-rules').then(res => setPricingRules(res.data));
    }, []);

    const addItem = () => setItems([...items, { size: 'M', quantity: 1, color: 'Black', material: 'Cotton' }]);
    const removeItem = (index) => setItems(items.filter((_, i) => i !== index));
    const updateItem = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = value;
        setItems(newItems);
    };

    const calculateItemPrice = (size) => {
        const product = products.find(p => p.id == productId);
        if (!product) return 0;
        const rule = pricingRules.find(r => r.size === size);
        const adjustment = rule ? rule.adjustment : 0;
        return product.price + adjustment;
    };

    const getSummary = () => {
        let subtotal = 0;
        items.forEach(item => {
            subtotal += calculateItemPrice(item.size) * item.quantity;
        });
        const gst = subtotal * 0.18;
        return { subtotal, gst, total: subtotal + gst };
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/requests', { productId, items, urgency, note });
            navigate(`/payment/${res.data.request.id}`);
        } catch (err) {
            alert('Request failed: ' + (err.response?.data?.message || err.message));
        }
    };

    const summary = getSummary();

    return (
        <div className="flex bg-slate-50 min-h-screen font-inter overflow-hidden text-slate-900">
            <Sidebar />
            <div className="flex-1 ml-80 overflow-y-auto">
                <Navbar />
                <div className="p-12 pt-36">
                    <header className="mb-14">
                        <motion.div 
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-widest mb-4"
                        >
                          <Shirt className="w-4 h-4" /> Order Configuration
                        </motion.div>
                        <h2 className="text-6xl font-black text-slate-900 tracking-tighter">Create Order</h2>
                        <p className="text-slate-500 mt-2 font-medium tracking-tight">Configure your garment batch with size-based dynamic pricing</p>
                    </header>

                    <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-8">
                        {/* Main Selection */}
                        <div className="col-span-2 space-y-8">
                            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-200 relative overflow-hidden group">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-3 mb-8">
                                    <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></div>
                                    Base configuration
                                </label>
                                
                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Order Priority</span>
                                        <div className="flex gap-2">
                                            {['Low', 'Medium', 'High'].map(u => (
                                                <button 
                                                    key={u}
                                                    type="button"
                                                    onClick={() => setUrgency(u)}
                                                    className={`flex-1 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all border
                                                        ${urgency === u ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg' : 'bg-slate-50 text-slate-400 border-slate-100 hover:bg-slate-100'}
                                                    `}
                                                >
                                                    {u}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Select Product</span>
                                        <select 
                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-6 text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-emerald-500/20" 
                                            value={productId}
                                            onChange={e => setProductId(e.target.value)}
                                            required
                                        >
                                            <option value="">Choose Catalog...</option>
                                            {products.map(p => <option key={p.id} value={p.id}>{p.name} (Base: ₹{p.price})</option>)}
                                        </select>
                                    </div>

                                    <div className="col-span-2 space-y-3">
                                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Order Note</span>
                                        <textarea 
                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-6 text-sm font-medium text-slate-800 outline-none focus:ring-2 focus:ring-emerald-500/20 min-h-[100px]"
                                            placeholder="Specify stitching details or special instructions..."
                                            value={note}
                                            onChange={(e) => setNote(e.target.value)}
                                        ></textarea>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-200">
                                <div className="flex justify-between items-center mb-10">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></div>
                                        2. Size & Quantity Breakdown
                                    </label>
                                    <button 
                                        type="button" 
                                        onClick={addItem}
                                        className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-5 py-3 rounded-xl hover:bg-emerald-600 hover:text-white transition-all border border-emerald-100"
                                    >
                                        <Plus className="w-4 h-4" /> Add Item
                                    </button>
                                </div>

                                <div className="space-y-6">
                                    {items.map((item, index) => (
                                        <div key={index} className="bg-slate-50/50 p-6 rounded-2xl border border-slate-100 space-y-6">
                                            <div className="grid grid-cols-4 gap-4">
                                                <div className="space-y-2">
                                                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Size</span>
                                                    <select 
                                                        className="w-full bg-white border border-slate-200 rounded-lg py-3 px-4 text-xs font-bold transition-all focus:ring-2 focus:ring-emerald-500/20 outline-none" 
                                                        value={item.size}
                                                        onChange={e => updateItem(index, 'size', e.target.value)}
                                                    >
                                                        {['XS', 'S', 'M', 'L', 'XL', 'XXL', '32', '34', '36', '38', '40', '42'].map(s => (
                                                            <option key={s} value={s}>{s}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <div className="space-y-2">
                                                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Color</span>
                                                    <input 
                                                        className="w-full bg-white border border-slate-200 rounded-lg py-3 px-4 text-xs font-bold outline-none focus:ring-2 focus:ring-emerald-500/20" 
                                                        placeholder="e.g. Black"
                                                        value={item.color}
                                                        onChange={e => updateItem(index, 'color', e.target.value)}
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Material</span>
                                                    <input 
                                                        className="w-full bg-white border border-slate-200 rounded-lg py-3 px-4 text-xs font-bold outline-none focus:ring-2 focus:ring-emerald-500/20" 
                                                        placeholder="e.g. Cotton"
                                                        value={item.material}
                                                        onChange={e => updateItem(index, 'material', e.target.value)}
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Quantity</span>
                                                    <input 
                                                        type="number" 
                                                        min="1"
                                                        className="w-full bg-white border border-slate-200 rounded-lg py-3 px-4 text-xs font-bold outline-none focus:ring-2 focus:ring-emerald-500/20" 
                                                        value={item.quantity}
                                                        onChange={e => updateItem(index, 'quantity', parseInt(e.target.value))}
                                                    />
                                                </div>
                                            </div>
                                            
                                            <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                                    Item Price: <span className="text-emerald-600 ml-1">₹{calculateItemPrice(item.size).toLocaleString()}</span>
                                                </div>
                                                {items.length > 1 && (
                                                    <button 
                                                        type="button" 
                                                        onClick={() => removeItem(index)}
                                                        className="text-rose-400 hover:text-rose-600 transition-colors"
                                                    >
                                                        <Trash2 className="w-5 h-5" />
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Order Summary Sidebar */}
                        <div className="space-y-6">
                            <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 sticky top-36 overflow-hidden">
                                <h3 className="text-xl font-bold text-slate-800 mb-8 flex items-center gap-3">
                                    <Calculator className="w-6 h-6 text-emerald-600" />
                                    Order Summary
                                </h3>
                                
                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-slate-500 text-sm font-medium">
                                        <span>Subtotal</span>
                                        <span>₹{summary.subtotal.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-slate-500 text-sm font-medium">
                                        <span>GST (18%)</span>
                                        <span>₹{summary.gst.toLocaleString()}</span>
                                    </div>
                                    <div className="h-px bg-slate-100 my-4"></div>
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <span className="text-emerald-600 font-bold uppercase text-[10px] tracking-widest block mb-1">Total Amount</span>
                                            <span className="text-4xl font-black text-slate-900 tracking-tight">₹{summary.total.toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>

                                <button 
                                    type="submit" 
                                    disabled={!productId}
                                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-5 rounded-xl transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-3 uppercase tracking-widest text-xs disabled:opacity-50"
                                >
                                    <Send className="w-5 h-5" />
                                    Place Order
                                </button>

                                <div className="mt-8 flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                                    <Info className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                    <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                                        Pricing is calculated based on current catalog price and size-based adjustments.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default NewRequest;
