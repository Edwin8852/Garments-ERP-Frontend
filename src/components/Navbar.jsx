import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { RoleBadge } from './common/Badges';
import NotificationBell from './common/NotificationBell';
import { User as UserIcon, Search } from 'lucide-react';

const Navbar = ({ onSearch }) => {
    const { user } = useContext(AuthContext);

    return (
        <nav className="fixed top-0 right-0 left-80 bg-white/80 backdrop-blur-xl h-24 border-b border-slate-100 flex items-center justify-between px-12 z-[40]">
            <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                <input 
                    type="text" 
                    placeholder="Search systems..."
                    onChange={(e) => onSearch && onSearch(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-12 pr-6 text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-emerald-500/30 w-80 transition-all font-medium"
                />
            </div>

            <div className="flex items-center gap-10">
                <div className="flex items-center gap-6 pr-10 border-r border-slate-100">
                    <NotificationBell />
                    <RoleBadge role={user?.role} />
                </div>

                <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="text-right">
                        <p className="text-sm font-bold text-slate-800 leading-none mb-1 uppercase tracking-tight">{user?.name}</p>
                        <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">{user?.role.replace('_', ' ')}</p>
                    </div>
                    <div className="w-12 h-12 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center group-hover:bg-emerald-600 transition-all">
                        <UserIcon className="text-slate-400 group-hover:text-white w-6 h-6" />
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
