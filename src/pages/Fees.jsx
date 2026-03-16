import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Smartphone, Landmark, CheckCircle, Download, ShieldCheck, AlertCircle } from 'lucide-react';

const Fees = () => {
    const [method, setMethod] = useState('card');
    const [isPaid, setIsPaid] = useState(false);

    const feeDetails = [
        { label: 'Admission Fee', amount: 5000 },
        { label: 'Tuition Fee (Semester 1)', amount: 45000 },
        { label: 'Library & Lab Charges', amount: 7500 },
        { label: 'Development Fund', amount: 2500 },
    ];

    const total = feeDetails.reduce((acc, curr) => acc + curr.amount, 0);

    const handlePayment = (e) => {
        e.preventDefault();
        // Simulate payment
        setIsPaid(true);
    };

    if (isPaid) {
        return (
            <div className="max-w-2xl mx-auto px-4 py-12 text-center">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="card py-16 space-y-6"
                >
                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center mx-auto">
                        <CheckCircle size={40} />
                    </div>
                    <h2 className="text-3xl font-bold">Payment Successful!</h2>
                    <p className="text-slate-600 dark:text-slate-400">Your enrollment for B.Tech CSE (S1) is now confirmed.</p>

                    <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl max-w-sm mx-auto text-left">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-sm font-medium">Transaction ID</span>
                            <span className="text-xs text-slate-500 font-mono">#TXN-88294721</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">Amount Paid</span>
                            <span className="text-lg font-bold text-primary-600">₹{total.toLocaleString()}</span>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                        <button className="flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-all font-medium">
                            <Download size={18} /> Download Receipt
                        </button>
                        <button className="flex items-center justify-center gap-2 px-6 py-3 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all font-medium">
                            Go to Dashboard
                        </button>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid lg:grid-cols-3 gap-8">
                {/* Left: Summary */}
                <div className="lg:col-span-2 space-y-8">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Complete Your Payment</h1>
                        <p className="text-slate-600 dark:text-slate-400 flex items-center gap-2">
                            <ShieldCheck className="text-green-500" size={18} /> All transactions are secured with military-grade encryption.
                        </p>
                    </div>

                    <div className="card">
                        <h3 className="text-lg font-bold mb-6">Fee Breakup</h3>
                        <div className="space-y-4">
                            {feeDetails.map((item, i) => (
                                <div key={i} className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-800 last:border-0">
                                    <span className="text-slate-600 dark:text-slate-300">{item.label}</span>
                                    <span className="font-semibold">₹{item.amount.toLocaleString()}</span>
                                </div>
                            ))}
                            <div className="flex justify-between items-center pt-4 mt-2 border-t-2 border-slate-100 dark:border-slate-800">
                                <span className="text-xl font-bold">Total Amount</span>
                                <span className="text-2xl font-black text-primary-600">₹{total.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800/30 p-4 rounded-xl flex items-start gap-4">
                        <AlertCircle className="text-amber-500 shrink-0 mt-0.5" size={20} />
                        <p className="text-sm text-amber-700 dark:text-amber-400">
                            A late fee of 5% will be applied if the payment is not completed before <strong>March 15th, 2026</strong>. Please process your payment early to avoid extra charges.
                        </p>
                    </div>
                </div>

                {/* Right: Payment Method */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="card">
                        <h3 className="text-lg font-bold mb-6">Select Payment Method</h3>
                        <div className="grid grid-cols-3 gap-3 mb-8">
                            {[
                                { id: 'card', name: 'Card', icon: CreditCard },
                                { id: 'upi', name: 'UPI', icon: Smartphone },
                                { id: 'net', name: 'Net', icon: Landmark },
                            ].map((m) => {
                                const Icon = m.icon;
                                return (
                                    <button
                                        key={m.id}
                                        onClick={() => setMethod(m.id)}
                                        className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${method === m.id ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-600' : 'border-slate-100 dark:border-slate-800'}`}
                                    >
                                        <Icon size={20} />
                                        <span className="text-[10px] font-bold mt-2 uppercase">{m.name}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <form onSubmit={handlePayment} className="space-y-4">
                            {method === 'card' && (
                                <>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-slate-500">Card Number</label>
                                        <input type="text" className="input-field text-sm" placeholder="XXXX XXXX XXXX XXXX" required />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase text-slate-500">Expiry (MM/YY)</label>
                                            <input type="text" className="input-field text-sm" placeholder="MM/YY" required />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase text-slate-500">CVV</label>
                                            <input type="text" className="input-field text-sm" placeholder="123" required />
                                        </div>
                                    </div>
                                </>
                            )}

                            {method === 'upi' && (
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase text-slate-500">UPI ID / VPA</label>
                                    <input type="text" className="input-field text-sm" placeholder="username@upi" required />
                                </div>
                            )}

                            {method === 'net' && (
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase text-slate-500">Select Bank</label>
                                    <select className="input-field text-sm">
                                        <option>State Bank of India</option>
                                        <option>HDFC Bank</option>
                                        <option>ICICI Bank</option>
                                        <option>Axis Bank</option>
                                    </select>
                                </div>
                            )}

                            <button type="submit" className="w-full btn-primary py-4 mt-4 font-bold tracking-wide">
                                Pay ₹{total.toLocaleString()}
                            </button>
                        </form>

                        <div className="mt-6 flex items-center justify-center gap-4 border-t border-slate-100 dark:border-slate-800 pt-6">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Visa_Logo.png/640px-Visa_Logo.png" alt="Visa" className="h-4 grayscale hover:grayscale-0 transition-all opacity-50 hover:opacity-100" />
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="Master" className="h-6 grayscale hover:grayscale-0 transition-all opacity-50 hover:opacity-100" />
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo.png/600px-UPI-Logo.png" alt="UPI" className="h-4 grayscale hover:grayscale-0 transition-all opacity-50 hover:opacity-100" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Fees;
