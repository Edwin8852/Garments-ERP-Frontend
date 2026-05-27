import React from 'react';
import { Crown, Shield, User as UserIcon } from 'lucide-react';

const RoleBadge = ({ role }) => {
    const config = {
        SUPER_ADMIN: {
            text: 'Super Admin',
            icon: Crown,
            styles: 'bg-red-500/10 text-red-500 border-red-500/20 shadow-red-500/10',
            dot: 'bg-red-500'
        },
        ADMIN: {
            text: 'Admin',
            icon: Shield,
            styles: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20 shadow-indigo-500/10',
            dot: 'bg-indigo-500'
        },
        USER: {
            text: 'User',
            icon: UserIcon,
            styles: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 shadow-emerald-500/10',
            dot: 'bg-emerald-500'
        }
    };

    const current = config[role] || config.USER;
    const Icon = current.icon;

    return (
        <div className={`px-4 py-1.5 rounded-full border flex items-center gap-2.5 backdrop-blur-md transition-all duration-500 ${current.styles}`}>
            <div className={`w-1.5 h-1.5 rounded-full ${current.dot} animate-pulse shadow-[0_0_10px_rgba(0,0,0,0.5)]`}></div>
            <Icon className="w-3.5 h-3.5" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">{current.text}</span>
        </div>
    );
};

export default RoleBadge;
