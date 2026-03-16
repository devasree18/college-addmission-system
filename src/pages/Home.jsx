import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-10 pb-20 lg:pt-20 lg:pb-32 container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-1/2 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-semibold mb-6">
                                ✨ Next-Gen Admission Portal
                            </span>
                            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                                Streamline Your <br />
                                <span className="text-primary-600 italic">Academic Journey</span>
                            </h1>
                            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg mt-6">
                                Apply to your dream college with AI-powered eligibility checks, secure document uploads, and instant fee payments.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="flex flex-wrap gap-4"
                        >
                            <Link to="/admission" className="btn-primary flex items-center gap-2">
                                Apply Now <ArrowRight size={18} />
                            </Link>
                            <button className="px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-800 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                                Learn More
                            </button>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="flex items-center gap-8 pt-4"
                        >
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold">10k+</span>
                                <span className="text-sm text-slate-500">Students Joined</span>
                            </div>
                            <div className="h-10 w-px bg-slate-200 dark:bg-slate-700"></div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold">98%</span>
                                <span className="text-sm text-slate-500">Success Rate</span>
                            </div>
                        </motion.div>
                    </div>

                    <div className="lg:w-1/2 relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="relative z-10"
                        >
                            <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white dark:border-slate-900 animate-float">
                                <img
                                    src="https://images.unsplash.com/photo-1523050853063-bd8012fbb72a?auto=format&fit=crop&q=80&w=800"
                                    alt="College Campus"
                                    className="w-full h-auto object-cover"
                                />
                            </div>

                            {/* Floating UI Elements */}
                            <div className="absolute -bottom-6 -left-10 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 flex items-center gap-3 animate-float delay-700">
                                <div className="h-10 w-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                                    <CheckCircle size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500">Application Status</p>
                                    <p className="font-bold text-sm">Approved!</p>
                                </div>
                            </div>

                            <div className="absolute top-10 -right-10 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 flex items-center gap-3 animate-float delay-1000">
                                <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                                    <Zap size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500">AI Score</p>
                                    <p className="font-bold text-sm">85% Match</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Background elements */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary-100 dark:bg-primary-900/10 rounded-full blur-3xl -z-10"></div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 bg-white dark:bg-slate-900/50">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold mb-4">Why Choose EduSmart?</h2>
                        <p className="text-slate-600 dark:text-slate-400">Our platform is designed to make the admission process seamless, transparent, and fast for everyone.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: 'AI Matching', desc: 'Predict your admission chances based on historical data and AI analysis.', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' },
                            { title: 'Secure Docs', desc: 'Blockchain-encrypted document storage for your sensitive academic records.', icon: ShieldCheck, color: 'text-blue-500', bg: 'bg-blue-50' },
                            { title: 'Fast Payment', desc: 'Settle fees instantly via UPI, Cards or Netbanking with automated receipts.', icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50' },
                        ].map((f, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="card border-none hover:shadow-md"
                            >
                                <div className={`${f.bg} w-14 h-14 rounded-2xl flex items-center justify-center ${f.color} mb-6`}>
                                    <f.icon size={28} />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400">{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
