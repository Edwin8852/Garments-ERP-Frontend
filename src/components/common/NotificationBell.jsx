import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Bell, Clock, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NotificationBell = () => {
    const [notifications, setNotifications] = useState([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const unreadCount = notifications.filter(n => !n.isRead).length;

    const fetchNotifications = async () => {
        try {
            const res = await api.get('/notifications');
            setNotifications(res.data);
        } catch (err) {
            console.error('Failed to fetch notifications');
        }
    };

    useEffect(() => {
        fetchNotifications();
        const interval = setInterval(fetchNotifications, 10000);
        return () => clearInterval(interval);
    }, []);

    const markAsRead = async () => {
        if (unreadCount === 0) return;
        try {
            await api.patch('/notifications/read');
            fetchNotifications();
        } catch (err) {
            console.error('Failed to mark notifications as read');
        }
    };

    return (
        <div className="relative">
            <button 
                onClick={() => {
                    setShowDropdown(!showDropdown);
                    if (!showDropdown) markAsRead();
                }}
                className="relative p-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group"
            >
                <Bell className={`w-5 h-5 ${unreadCount > 0 ? 'text-indigo-500 animate-pulse' : 'text-slate-400'}`} />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-[#020617] shadow-lg">
                        {unreadCount}
                    </span>
                )}
            </button>

            <AnimatePresence>
                {showDropdown && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        className="absolute right-0 mt-4 w-96 bg-[#0f172a] border border-white/10 rounded-[32px] shadow-2xl overflow-hidden z-[100] backdrop-blur-2xl"
                    >
                        <div className="p-6 border-b border-white/5 flex justify-between items-center">
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Telemetry Feed</h4>
                            {unreadCount > 0 && <span className="text-[9px] bg-rose-500/20 text-rose-500 px-2 py-0.5 rounded font-black italic">NEW ACTIVITY</span>}
                        </div>
                        <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                            {notifications.length > 0 ? notifications.map((n, i) => (
                                <div key={n.id} className={`p-6 border-b border-white/5 hover:bg-white/5 transition-all flex gap-4 ${!n.isRead ? 'bg-indigo-500/5' : ''}`}>
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${!n.isRead ? 'bg-indigo-500/20 text-indigo-500' : 'bg-white/5 text-slate-600'}`}>
                                        {n.message.toLowerCase().includes('order') ? <Clock className="w-5 h-5" /> : <Check className="w-5 h-5" />}
                                    </div>
                                    <div>
                                        <p className={`text-xs font-medium leading-relaxed ${!n.isRead ? 'text-white' : 'text-slate-500'}`}>{n.message}</p>
                                        <p className="text-[9px] text-slate-600 mt-2 font-black uppercase tracking-widest">{new Date(n.createdAt).toLocaleTimeString()}</p>
                                    </div>
                                </div>
                            )) : (
                                <div className="p-12 text-center">
                                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-dashed border-white/10">
                                        <Bell className="w-6 h-6 text-slate-800" />
                                    </div>
                                    <p className="text-[10px] text-slate-600 font-black uppercase tracking-widest italic">All nodes synchronized</p>
                                </div>
                            )}
                        </div>
                        <div className="p-4 bg-white/5 text-center">
                            <button className="text-[9px] text-slate-500 font-black uppercase tracking-widest hover:text-white transition-colors">Archive All Modules</button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default NotificationBell;
