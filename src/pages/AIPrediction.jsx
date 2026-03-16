import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Sparkles, TrendingUp, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const AIPrediction = () => {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const calculateChance = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate AI analysis
        setTimeout(() => {
            setResult({
                chance: 78,
                factors: [
                    { name: 'Academic Record', score: 85, impact: 'Positive' },
                    { name: 'Course Demand', score: 40, impact: 'Negative' },
                    { name: 'Extracurriculars', score: 90, impact: 'Positive' },
                    { name: 'Eligibility Score', score: 95, impact: 'Positive' },
                ],
                advice: "Your strong academic record in Science subjects gives you a high chance. Consider highlighting your recent coding project to further boost your profile."
            });
            setLoading(false);
        }, 2000);
    };

    const chartData = result ? [
        { name: 'Chance', value: result.chance },
        { name: 'Remaining', value: 100 - result.chance },
    ] : [];

    const COLORS = ['#0ea5e9', '#f1f5f9'];

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse">
                    <BrainCircuit size={32} />
                </div>
                <h1 className="text-3xl font-bold mb-2">AI Admission Predictor</h1>
                <p className="text-slate-600 dark:text-slate-400">Calculate your probability of getting into your desired course using our trained ML model.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="card">
                    <h3 className="text-lg font-bold mb-6">Enter Your Details</h3>
                    <form onSubmit={calculateChance} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Desired Course</label>
                            <select className="input-field">
                                <option>B.Tech Computer Science</option>
                                <option>B.Sc Physics</option>
                                <option>B.A Economics</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Previous Year Percentage</label>
                            <input type="number" className="input-field" placeholder="e.g. 92" required />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Entrance Score (if any)</label>
                            <input type="number" className="input-field" placeholder="e.g. 850" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Research / Projects</label>
                            <select className="input-field">
                                <option>None</option>
                                <option>1-2 Projects</option>
                                <option>3+ Projects / Internships</option>
                            </select>
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary py-4 flex items-center justify-center gap-2 mt-4"
                        >
                            {loading ? (
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                                >
                                    <Sparkles size={20} />
                                </motion.div>
                            ) : <><Sparkles size={20} /> Predict Admission Chance</>}
                        </button>
                    </form>
                </div>

                <div>
                    {loading ? (
                        <div className="h-full flex flex-col items-center justify-center space-y-4 py-20">
                            <div className="flex gap-2">
                                {[1, 2, 3].map(i => (
                                    <motion.div
                                        key={i}
                                        animate={{ y: [0, -10, 0] }}
                                        transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }}
                                        className="w-3 h-3 bg-primary-600 rounded-full"
                                    />
                                ))}
                            </div>
                            <p className="text-sm font-medium text-slate-500">AI is analyzing historical data...</p>
                        </div>
                    ) : result ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="space-y-6"
                        >
                            <div className="card text-center p-8 relative overflow-hidden">
                                <div className="relative z-10">
                                    <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Admission Probability</p>
                                    <div className="h-48 w-full relative">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart>
                                                <Pie
                                                    data={chartData}
                                                    cx="50%"
                                                    cy="50%"
                                                    innerRadius={60}
                                                    outerRadius={80}
                                                    paddingAngle={0}
                                                    dataKey="value"
                                                    startAngle={90}
                                                    endAngle={450}
                                                >
                                                    {chartData.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={index === 0 ? 10 : 0} />
                                                    ))}
                                                </Pie>
                                            </PieChart>
                                        </ResponsiveContainer>
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                            <span className="text-4xl font-black text-primary-600">{result.chance}%</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-center gap-2 text-green-600 font-bold">
                                        <TrendingUp size={18} /> High Chance of Admission
                                    </div>
                                </div>
                            </div>

                            <div className="card space-y-4">
                                <h4 className="font-bold flex items-center gap-2">
                                    <Info size={16} className="text-primary-600" /> Key Insights
                                </h4>
                                <div className="space-y-3">
                                    {result.factors.map((f, i) => (
                                        <div key={i} className="flex items-center justify-between">
                                            <span className="text-sm text-slate-600 dark:text-slate-400">{f.name}</span>
                                            <div className="flex items-center gap-2">
                                                <div className="w-24 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                                    <div className="h-full bg-primary-500" style={{ width: `${f.score}%` }}></div>
                                                </div>
                                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${f.impact === 'Positive' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                                    {f.impact}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
                                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed italic">
                                        "{result.advice}"
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <div className="card h-full flex flex-col items-center justify-center text-center p-12 border-dashed border-2">
                            <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-300 mb-4">
                                <Sparkles size={32} />
                            </div>
                            <p className="text-slate-500 font-medium">Fill the form to see your admission prediction</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AIPrediction;
