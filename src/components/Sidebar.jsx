import React, { useContext } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
    LayoutDashboard, 
    Shirt, 
    Warehouse, 
    ClipboardList, 
    Factory, 
    FileText, 
    LogOut,
    Users,
    ChevronRight,
    ShieldCheck,
    Settings
} from 'lucide-react';

const Sidebar = () => {
    const { user, logout } = useContext(AuthContext);
    const location = useLocation();

    // Mapping of links based on roles
    const superAdminLinks = [
        { name: 'System Core', icon: Settings, path: '/super-admin-dashboard' },
        { name: 'Operations', icon: LayoutDashboard, path: '/admin-dashboard' },
        { name: 'Identity Hub', icon: Users, path: '/users' },
        { name: 'Global Stock', icon: Warehouse, path: '/warehouse' },
        { name: 'Order Hub', icon: ClipboardList, path: '/orders' },
    ];

    const adminLinks = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/admin-dashboard' },
        { name: 'Inventory', icon: Shirt, path: '/products' },
        { name: 'Warehouse', icon: Warehouse, path: '/warehouse' },
        { name: 'Order Pipeline', icon: ClipboardList, path: '/admin-requests' },
        { name: 'Manufacturing', icon: Factory, path: '/production' },
        { name: 'Order Archive', icon: FileText, path: '/orders' },
    ];

    const userLinks = [
        { name: 'My Portal', icon: LayoutDashboard, path: '/user-dashboard' },
        { name: 'New Request', icon: Shirt, path: '/new-request' },
        { name: 'Order History', icon: ClipboardList, path: '/orders' },
        { name: 'My Invoices', icon: FileText, path: '/invoices' },
    ];

    let links = [];
    if (user?.role === 'SUPER_ADMIN') links = superAdminLinks;
    else if (user?.role === 'ADMIN') links = adminLinks;
    else links = userLinks;

    return (
        <div className="w-80 bg-white h-screen text-slate-800 flex flex-col p-8 fixed shadow-xl border-r border-slate-100 font-inter z-50">
            <div className="flex items-center gap-4 mb-16 px-2">
                <div className="bg-emerald-600 p-3 rounded-2xl shadow-xl shadow-emerald-600/20">
                    <ShieldCheck className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-black tracking-tighter uppercase leading-none text-slate-900">Garments</h1>
                  <span className="text-[10px] font-black tracking-[0.4em] text-emerald-600 uppercase">Enterprise</span>
                </div>
            </div>

            <div className="flex-1 space-y-3">
                <p className="text-[10px] uppercase font-black text-slate-400 mb-6 px-4 tracking-[0.3em]">Authorised Access</p>
                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) => `
                            flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-300 group relative
                            ${isActive ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
                        `}
                    >
                        {({ isActive }) => (
                            <>
                                <div className="flex items-center gap-4 z-10">
                                    <link.icon className={`w-5 h-5 transition-all duration-300 ${isActive ? 'text-emerald-600' : 'text-slate-400 group-hover:text-emerald-600'}`} />
                                    <span className="font-bold text-sm tracking-wide">{link.name}</span>
                                </div>
                                <ChevronRight className={`w-4 h-4 transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1`} />
                                
                                {isActive && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-emerald-600 rounded-r-lg shadow-[4px_0_12px_rgba(5,150,105,0.4)]" />
                                )}
                            </>
                        )}
                    </NavLink>
                ))}
            </div>

            <div className="mt-auto pt-8">
                <button 
                    onClick={logout}
                    className="flex items-center justify-center gap-3 px-6 py-4 rounded-2xl w-full text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-all font-bold text-sm border border-transparent hover:border-rose-100"
                >
                    <LogOut className="w-5 h-5" />
                    Secure Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
