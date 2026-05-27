import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const Unauthorized = () => {
    return (
        <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 font-inter">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full text-center"
            >
                <div className="bg-red-500/10 border border-red-500/20 p-12 rounded-[48px] backdrop-blur-3xl shadow-2xl">
                    <div className="bg-red-500 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-red-500/20">
                        <ShieldAlert className="text-white w-10 h-10" />
                    </div>
                    <h1 className="text-4xl font-black text-white tracking-tighter mb-4 uppercase">Access Restricted</h1>
                    <p className="text-slate-500 font-medium mb-10 text-sm leading-relaxed uppercase tracking-widest">
                        You do not have the required clearance to access this sector of the enterprise.
                    </p>
                    <Link 
                        to="/" 
                        className="btn-primary w-full !py-4 flex items-center justify-center gap-3 font-black uppercase text-xs tracking-widest"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Return to Dashboard
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default Unauthorized;
