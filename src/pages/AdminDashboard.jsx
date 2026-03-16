import React from 'react';
import { motion } from 'framer-motion';
import {
    Users, UserPlus, CreditCard, TrendingUp,
    ArrowUpRight, ArrowDownRight, MoreVertical,
    CheckCircle, Clock, XCircle
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';

const data = [
    { name: 'Mon', admissions: 12, revenue: 12000 },
    { name: 'Tue', admissions: 19, revenue: 18500 },
    { name: 'Wed', admissions: 15, revenue: 14000 },
    { name: 'Thu', admissions: 22, revenue: 21000 },
    { name: 'Fri', admissions: 30, revenue: 28000 },
    { name: 'Sat', admissions: 10, revenue: 9000 },
    { name: 'Sun', admissions: 5, revenue: 4500 },
];

const AdminDashboard = () => {
    const stats = [
        { title: 'Total Admissions', value: '1,284', trend: '+12.5%', isUp: true, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
        { title: 'New Applications', value: '43', trend: '+5.2%', isUp: true, icon: UserPlus, color: 'text-purple-600', bg: 'bg-purple-100' },
        { title: 'Total Revenue', value: '₹4.2M', trend: '+8.1%', isUp: true, icon: CreditCard, color: 'text-green-600', bg: 'bg-green-100' },
        { title: 'Dropoff Rate', value: '2.4%', trend: '-0.3%', isUp: false, icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-100' },
    ];

    const recentApps = [
        { name: 'Emma Wilson', course: 'B.Tech CSE', status: 'Approved', time: '2 mins ago', initial: 'EW' },
        { name: 'Liam Garcia', course: 'B.Sc Physics', status: 'Pending', time: '15 mins ago', initial: 'LG' },
        { name: 'Sophia Chen', course: 'B.Arch', status: 'Approved', time: '1 hour ago', initial: 'SC' },
        { name: 'Noah Brown', course: 'BCA', status: 'Rejected', time: '3 hours ago', initial: 'NB' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div>
                <h1 className="text-2xl font-bold dark:text-white">Admin Dashboard</h1>
                <p className="text-slate-500 text-sm">Welcome back! Here's what's happening today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="card p-6"
                    >
                        <div className="flex justify-between items-start">
                            <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
                                <stat.icon size={24} />
                            </div>
                            <div className={`flex items-center text-xs font-bold ${stat.isUp ? 'text-green-600' : 'text-red-600'}`}>
                                {stat.isUp ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
                                {stat.trend}
                            </div>
                        </div>
                        <div className="mt-4">
                            <p className="text-slate-500 text-sm font-medium">{stat.title}</p>
                            <h3 className="text-2xl font-black mt-1 dark:text-white">{stat.value}</h3>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Chart Column */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="card p-6">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="font-bold text-lg dark:text-white">Admissions Overview</h3>
                            <select className="bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-xs font-bold px-3 py-2 outline-none">
                                <option>Last 7 Days</option>
                                <option>Last 30 Days</option>
                            </select>
                        </div>
                        <div className="h-[350px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}>
                                    <defs>
                                        <linearGradient id="colorAdm" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Area type="monotone" dataKey="admissions" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorAdm)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="card p-6">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="font-bold text-lg dark:text-white">Revenue Comparison</h3>
                            <button className="text-primary-600 text-sm font-bold flex items-center gap-1 hover:underline">
                                View Detailed Report <ArrowUpRight size={14} />
                            </button>
                        </div>
                        <div className="h-[250px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                    <Tooltip
                                        cursor={{ fill: 'transparent' }}
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Bar dataKey="revenue" fill="#16a34a" radius={[6, 6, 0, 0]} barSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Recent Activity Column */}
                <div className="space-y-8">
                    <div className="card p-6">
                        <h3 className="font-bold text-lg mb-6 dark:text-white">Recent Applications</h3>
                        <div className="space-y-6">
                            {recentApps.map((app, i) => (
                                <div key={i} className="flex items-center justify-between group cursor-pointer">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-500 group-hover:bg-primary-50 transition-all">
                                            {app.initial}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold dark:text-white group-hover:text-primary-600 transition-colors">{app.name}</p>
                                            <p className="text-[10px] text-slate-500 font-medium">{app.course}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className={`text-[10px] font-bold px-2 py-1 rounded-full inline-block
                      ${app.status === 'Approved' ? 'bg-green-100 text-green-600' :
                                                app.status === 'Pending' ? 'bg-amber-100 text-amber-600' : 'bg-red-100 text-red-600'}
                    `}>
                                            {app.status}
                                        </div>
                                        <p className="text-[8px] text-slate-400 mt-1 uppercase font-bold tracking-tighter">{app.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-8 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all">
                            View All Applications
                        </button>
                    </div>

                    <div className="card p-6 bg-primary-600 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="font-bold text-lg mb-2">Upgrade Storage</h3>
                            <p className="text-primary-100 text-sm mb-6">Your document storage is at 85%. Upgrade to unlimited storage.</p>
                            <button className="px-6 py-2 bg-white text-primary-600 rounded-lg text-sm font-bold hover:shadow-lg transition-all">
                                Upgrade Now
                            </button>
                        </div>
                        <CreditCard className="absolute -bottom-4 -right-4 w-32 h-32 text-primary-500 opacity-20 rotate-12" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
