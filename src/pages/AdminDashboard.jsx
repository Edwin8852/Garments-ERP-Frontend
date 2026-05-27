import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { Shirt, ClipboardList, Warehouse, Factory, TrendingUp, AlertCircle, Calendar, ArrowUpRight, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalOrders: 0,
        lowStock: 0,
        pendingProduction: 0
    });
    const [warehouseData, setWarehouseData] = useState([]);
    const [allData, setAllData] = useState({ products: [], requests: [], stock: [] });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [p, r, s, pr] = await Promise.all([
                    api.get('/products'),
                    api.get('/requests'),
                    api.get('/warehouse/stock'),
                    api.get('/production')
                ]);
                setStats({
                    totalProducts: p.data.length,
                    totalOrders: r.data.length,
                    lowStock: s.data.filter(item => item.quantity < 50).length,
                    pendingProduction: pr.data.filter(item => item.status !== 'Completed').length
                });
                setWarehouseData(s.data.slice(0, 5)); // Top 5 for analytics
                setAllData({
                    products: p.data,
                    requests: r.data,
                    stock: s.data
                });
            } catch (err) {
                console.error(err);
            }
        };
        fetchStats();
    }, []);

    const cards = [
        { title: 'Global Catalog', value: stats.totalProducts, detail: 'Unique SKUs', icon: Shirt, color: 'text-blue-500', gFrom: 'from-blue-500/20', gTo: 'to-transparent', path: '/products' },
        { title: 'Logistics Flow', value: stats.totalOrders, detail: 'Total Orders', icon: ClipboardList, color: 'text-emerald-500', gFrom: 'from-emerald-500/20', gTo: 'to-transparent', path: '/admin-requests' },
        { title: 'Stock Criticality', value: stats.lowStock, detail: 'Alerts Active', icon: AlertCircle, color: 'text-rose-500', gFrom: 'from-rose-500/20', gTo: 'to-transparent', path: '/warehouse' },
        { title: 'Factory Output', value: stats.pendingProduction, detail: 'Queue Active', icon: Factory, color: 'text-purple-500', gFrom: 'from-purple-500/20', gTo: 'to-transparent', path: '/production' },
    ];

    const [debouncedSearch, setDebouncedSearch] = useState('');

    useEffect(() => {
        const handler = setTimeout(() => setDebouncedSearch(searchTerm), 300);
        return () => clearTimeout(handler);
    }, [searchTerm]);

    const getSearchResults = () => {
        if (!debouncedSearch) return [];
        const lowerTerm = debouncedSearch.toLowerCase();
        
        const prodMatch = allData.products.filter(p => p.name.toLowerCase().includes(lowerTerm)).map(p => ({
            type: 'Product', label: p.name, desc: `Price: ₹${p.price.toLocaleString()}`, link: '/products'
        }));

        const reqMatch = allData.requests.filter(r => 
            (r.Product?.name.toLowerCase().includes(lowerTerm)) || 
            (r.invoiceNumber?.toLowerCase().includes(lowerTerm)) ||
            (r.id.toString().includes(lowerTerm)) ||
            (r.User?.name.toLowerCase().includes(lowerTerm))
        ).map(r => ({
            type: 'Order Tracker', label: `Invoice: ${r.invoiceNumber || '#' + r.id}`, desc: `Client: ${r.User?.name} | Status: ${r.status}`, link: '/admin-requests'
        }));

        const stockMatch = allData.stock.filter(s => s.Product?.name.toLowerCase().includes(lowerTerm)).map(s => ({
            type: 'Warehouse', label: `${s.Product?.name} (${s.size})`, desc: `Quantity Remaining: ${s.quantity}`, link: '/warehouse'
        }));

        return [...prodMatch, ...reqMatch, ...stockMatch].slice(0, 6);
    };

    const searchResults = getSearchResults();

    return (
        <div className="flex bg-slate-50 min-h-screen font-inter overflow-hidden text-slate-900">
            <Sidebar />
            <div className="flex-1 ml-80 overflow-y-auto">
                <Navbar onSearch={setSearchTerm} />
                <div className="p-12 pt-36">
                    <header className="mb-14 flex justify-between items-start">
                    <div>
                        <motion.div 
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-widest mb-4"
                        >
                          <TrendingUp className="w-4 h-4" /> Global Performance
                        </motion.div>
                        <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-2">Admin Dashboard</h2>
                        <p className="text-slate-500 font-medium">Real-time overview of your garment enterprise operations</p>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="bg-white border border-slate-200 px-6 py-3 rounded-2xl shadow-sm">
                        <div className="flex items-center gap-3 text-slate-500 text-xs font-bold uppercase tracking-widest">
                          <Calendar className="w-4 h-4 text-emerald-600" /> 
                          {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </div>
                      </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-14">
                    {cards.map((card, i) => (
                        <Link 
                            to={card.path}
                            key={i}
                            className="block"
                        >
                            <motion.div 
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className={`relative bg-white p-8 rounded-[32px] border border-slate-200 overflow-hidden group hover:border-emerald-600/50 hover:shadow-2xl hover:shadow-emerald-600/5 transition-all duration-300 cursor-pointer h-full shadow-sm`}
                            >
                                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${card.gFrom} ${card.gTo} blur-2xl -mr-16 -mt-16 group-hover:opacity-100 opacity-50 transition-opacity`}></div>
                                
                                <div className="relative z-10">
                                  <div className={`${card.color} bg-slate-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-8 border border-slate-100 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 shadow-sm`}>
                                      <card.icon className="w-7 h-7" />
                                  </div>
                                  <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.25em] mb-3">{card.title}</h3>
                                  <div className="flex items-end gap-3">
                                    <p className="text-4xl font-black text-slate-900">{card.value}</p>
                                    <span className="text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">{card.detail}</span>
                                  </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>

                {searchTerm && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-14 bg-white border border-slate-200 rounded-3xl p-10 shadow-lg"
                    >
                        <h3 className="text-xl font-bold text-slate-800 mb-8">Search Results</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {searchResults.length > 0 ? searchResults.map((res, i) => (
                                <a key={i} href={res.link} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 group cursor-pointer hover:border-emerald-600/30 transition-all block">
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">{res.type}</p>
                                    <p className="text-slate-800 font-bold uppercase truncate">{res.label}</p>
                                    <p className="text-xs text-slate-500 mt-2">{res.desc}</p>
                                </a>
                            )) : (
                                <div className="p-10 text-center col-span-full border border-dashed border-slate-200 rounded-2xl">
                                    <p className="text-sm text-slate-400 font-medium tracking-wide">No exact matches found</p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 pb-20">
                    <section className="bg-white p-10 rounded-3xl shadow-sm border border-slate-200">
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-3">
                                    <Shirt className="text-emerald-600 w-6 h-6" /> Stock Levels
                                </h3>
                                <p className="text-xs text-slate-500 mt-1">Real-time inventory availability across sizes</p>
                            </div>
                            <div className="bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase border border-emerald-100 italic">Connected</div>
                        </div>

                        <div className="space-y-6">
                            {allData.stock.slice(0, 5).map((item, i) => (
                                <div key={i}>
                                    <div className="flex justify-between items-end mb-2">
                                        <span className="text-sm font-semibold text-slate-700">{item.Product?.name} ({item.size})</span>
                                        <span className={`text-xs font-bold ${item.quantity < 10 ? 'text-rose-500' : 'text-slate-900'}`}>{item.quantity} units</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: `${Math.min((item.quantity / 500) * 100, 100)}%` }}
                                            transition={{ duration: 1, delay: i * 0.1 }}
                                            className={`h-full rounded-full ${item.quantity < 10 ? 'bg-rose-500' : 'bg-emerald-600'}`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="bg-white p-10 rounded-3xl shadow-sm border border-slate-200">
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-3">
                                    <TrendingUp className="text-emerald-600 w-6 h-6" /> Active Orders
                                </h3>
                                <p className="text-xs text-slate-500 mt-1">Pending approval and verification</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {allData.requests.filter(r => r.status === 'Pending').slice(0, 4).length > 0 ? (
                                allData.requests.filter(r => r.status === 'Pending').slice(0, 4).map((order, i) => (
                                    <div key={i} className="flex items-center justify-between p-5 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-white hover:shadow-lg transition-all group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-bold text-emerald-600 shadow-sm transition-transform">
                                                {order.User?.name[0]}
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800 text-sm">{order.User?.name}</p>
                                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Order ID: {order.id}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-slate-900 text-sm">₹{order.totalAmount?.toLocaleString()}</p>
                                            <span className="text-[9px] font-bold text-amber-600 uppercase tracking-widest">Awaiting Review</span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="flex flex-col items-center justify-center py-16 text-slate-300">
                                    <TrendingUp className="w-10 h-10 mb-2 opacity-30" />
                                    <p className="font-bold text-[10px] uppercase tracking-widest">Empty Queue</p>
                                </div>
                            )}
                        </div>
                    </section>
                </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
