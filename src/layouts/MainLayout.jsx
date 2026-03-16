import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Moon, Sun, GraduationCap, Menu, X, Bell } from 'lucide-react';
import Chatbot from '../components/Chatbot';

const Navbar = () => {
    const [dark, setDark] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (dark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [dark]);

    return (
        <nav className="fixed w-full z-50 glass top-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex items-center space-x-2">
                        <div className="p-2 bg-primary-600 rounded-lg">
                            <GraduationCap className="text-white" size={24} />
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                            EduSmart
                        </span>
                    </div>
                    <div className="hidden md:flex items-center space-x-8">
                        <NavLink to="/" className={({ isActive }) => isActive ? "text-primary-600 font-medium" : "text-slate-600 dark:text-slate-300 hover:text-primary-600 transition-colors"}>Home</NavLink>
                        <NavLink to="/admission" className={({ isActive }) => isActive ? "text-primary-600 font-medium" : "text-slate-600 dark:text-slate-300 hover:text-primary-600 transition-colors"}>Admission</NavLink>
                        <NavLink to="/prediction" className={({ isActive }) => isActive ? "text-primary-600 font-medium" : "text-slate-600 dark:text-slate-300 hover:text-primary-600 transition-colors"}>AI Predictor</NavLink>
                        <NavLink to="/fees" className={({ isActive }) => isActive ? "text-primary-600 font-medium" : "text-slate-600 dark:text-slate-300 hover:text-primary-600 transition-colors"}>Fees</NavLink>
                        <div className="relative group">
                            <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300 relative">
                                <Bell size={20} />
                                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
                            </button>
                            {/* Notification Dropdown */}
                            <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[60]">
                                <div className="w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                                    <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                                        <h4 className="font-bold text-sm">Notifications</h4>
                                        <span className="text-[10px] font-bold text-primary-600 bg-primary-50 px-2 py-0.5 rounded-full">3 New</span>
                                    </div>
                                    <div className="max-h-[300px] overflow-y-auto">
                                        {[
                                            { title: 'Admission Open', time: '2h ago', desc: 'Summer 2026 intake is now live!', type: 'info' },
                                            { title: 'Document Verified', time: '5h ago', desc: 'Your high school marksheet was approved.', type: 'success' },
                                            { title: 'Fee Deadline', time: '1d ago', desc: 'Last date for Early Bird discount is Mar 1st.', type: 'warning' },
                                        ].map((n, i) => (
                                            <div key={i} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border-b border-slate-50 dark:border-slate-800 last:border-0 cursor-pointer">
                                                <div className="flex justify-between items-start mb-1">
                                                    <h5 className="text-xs font-bold dark:text-white">{n.title}</h5>
                                                    <span className="text-[9px] text-slate-400 font-medium">{n.time}</span>
                                                </div>
                                                <p className="text-[11px] text-slate-500 line-clamp-2">{n.desc}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="w-full py-3 text-xs font-bold text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-colors uppercase tracking-widest">
                                        View All Alerts
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>
                        <button
                            onClick={() => setDark(!dark)}
                            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                            {dark ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-slate-600" />}
                        </button>
                        <NavLink to="/login" className="btn-primary py-2 px-6">
                            Sign In
                        </NavLink>\
                    </div>
                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center space-x-4">
                        <button
                            onClick={() => setDark(!dark)}
                            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            {dark ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-slate-600" />}
                        </button>
                        <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 dark:text-slate-300">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>
            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden glass border-t border-slate-100 dark:border-slate-800 animate-in slide-in-from-top duration-300">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <NavLink to="/" className="block px-3 py-2 rounded-md text-base font-medium">Home</NavLink>
                        <NavLink to="/admission" className="block px-3 py-2 rounded-md text-base font-medium">Admission</NavLink>
                        <NavLink to="/prediction" className="block px-3 py-2 rounded-md text-base font-medium">AI Predictor</NavLink>
                        <NavLink to="/fees" className="block px-3 py-2 rounded-md text-base font-medium">Fees</NavLink>
                        <NavLink to="/login" className="block w-full text-center mt-4 btn-primary">Sign In</NavLink>
                    </div>
                </div>
            )}
        </nav>
    );
};
const Layout = ({ children }) => {
    return (
        <div className="min-height-screen">
            <Navbar />
            <main className="pt-20">
                {children}
            </main>
            <Chatbot />
        </div>
    );
};
export default Layout;
