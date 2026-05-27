import React from 'react';

const Badge = ({ children, color = 'indigo' }) => {
    const colors = {
        indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
        emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        rose: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
        amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        sky: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
        purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    };

    return (
        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${colors[color] || colors.indigo}`}>
            {children}
        </span>
    );
};

export const RoleBadge = ({ role }) => {
    const mapping = {
        SUPER_ADMIN: { label: 'Cluster Admin', color: 'purple' },
        ADMIN: { label: 'Node Manager', color: 'indigo' },
        USER: { label: 'Client Partner', color: 'sky' }
    };
    const config = mapping[role] || { label: role, color: 'indigo' };
    return <Badge color={config.color}>{config.label}</Badge>;
};

export const StatusBadge = ({ status }) => {
    const mapping = {
        'PAID': { color: 'emerald' },
        'PENDING': { color: 'amber' },
        'CASH_PENDING': { color: 'rose' },
        'Approved': { color: 'emerald' },
        'InProduction': { color: 'purple' },
        'Rejected': { color: 'rose' },
        'LOW_STOCK': { color: 'amber' },
        'OUT_OF_STOCK': { color: 'rose' },
        'IN_STOCK': { color: 'emerald' }
    };
    const config = mapping[status] || { color: 'indigo' };
    return <Badge color={config.color}>{status.replace('_', ' ')}</Badge>;
};

export default Badge;
