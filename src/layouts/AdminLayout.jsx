import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    BarChart3, Users, BookOpen, CreditCard, PieChart,
    Settings, LogOut, Bell, Search, LayoutDashboard,
    Menu, X, Moon, Sun
} from 'lucide-react';

const AdminLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [dark, setDark] = useState(false);
    const navigate = useNavigate();

    const toggleDarkMode = () => {
        setDark(!dark);
        document.documentElement.classList.toggle('dark');
    };

    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
        { name: 'Admissions', icon: Users, path: '/admin/admissions' },
        { name: 'Courses', icon: BookOpen, path: '/admin/courses' },
        { name: 'Fees', icon: CreditCard, path: '/admin/fees' },
        { name: 'Reports', icon: BarChart3, path: '/admin/reports' },
        { name: 'Analytics', icon: PieChart, path: '/admin/analytics' },
    ];

    return (
        <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors duration-300`}>
            {/* Sidebar */}
            <aside className={`
        ${sidebarOpen ? 'w-64' : 'w-20'} 
        bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 
        transition-all duration-300 fixed h-full z-40
      `}>
                <div className="h-16 flex items-center px-6 border-b border-slate-200 dark:border-slate-800">
                    <div className="w-8 h-8 bg-primary-600 rounded-lg shrink-0 flex items-center justify-center">
                        <LayoutDashboard size={18} className="text-white" />
                    </div>
                    {sidebarOpen && <span className="ml-3 font-bold text-xl dark:text-white">AdminPanel</span>}
                </div>

                <nav className="p-4 space-y-2 mt-4">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) => `
                flex items-center p-3 rounded-xl transition-all group
                ${isActive
                                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 shadow-sm shadow-primary-500/10'
                                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}
              `}
                        >
                            <item.icon size={20} className={sidebarOpen ? 'mr-3' : 'mx-auto'} />
                            {sidebarOpen && <span className="font-medium">{item.name}</span>}
                        </NavLink>
                    ))}
                </nav>

                <div className="absolute bottom-4 w-full px-4 space-y-2">
                    <button
                        onClick={toggleDarkMode}
                        className="w-full flex items-center p-3 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    >
                        {dark ? <Sun size={20} className={sidebarOpen ? 'mr-3' : 'mx-auto'} /> : <Moon size={20} className={sidebarOpen ? 'mr-3' : 'mx-auto'} />}
                        {sidebarOpen && <span>{dark ? 'Light Mode' : 'Dark Mode'}</span>}
                    </button>
                    <button
                        onClick={() => navigate('/')}
                        className="w-full flex items-center p-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                        <LogOut size={20} className={sidebarOpen ? 'mr-3' : 'mx-auto'} />
                        {sidebarOpen && <span className="font-medium">Sign Out</span>}
                    </button>
                </div>
            </aside>
            {/* Main Content */}  
            <div className={`flex-1 ${sidebarOpen ? 'ml-64' : 'ml-20'} transition-all duration-300`}>
                {/*  Header */}
                <header className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 sticky top-0 z-30">
                   <div className="flex items-center gap-4">
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500">
                            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                          </button>
                        <div className="relative hidden md:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"           
                                placeholder="Search student, invoice..."
                                     className="bg-slate-100 dark:bg-slate-800 border-none rounded-lg pl-10 pr-4 py-2 text-sm w-64 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="relative p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
                        </button>
                        <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 mx-2"></div>
                        <div className="flex items-center gap-3">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold dark:text-white">Admin User</p>
                                <p className="text-[10px] text-slate-500 font-medium uppercase tracking-tight">Super Administrator</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold">
                                AD
                            </div>
                        </div>
                    </div>
                </header>

                <main className="p-8">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
