import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, FileText, BookOpen, CheckCircle, ArrowRight, ArrowLeft, Upload, Camera } from 'lucide-react';

const steps = [
    { id: 1, title: 'Personal Info', icon: User },
    { id: 2, title: 'Academic History', icon: BookOpen },
    { id: 3, title: 'Documents', icon: FileText },
    { id: 4, title: 'Review', icon: CheckCircle },
];

const Admission = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '', phone: '',
        schoolName: '', grade: '', course: '',
        documents: [],
    });

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">First Name</label>
                                <input type="text" className="input-field" placeholder="John" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Last Name</label>
                                <input type="text" className="input-field" placeholder="Doe" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email Address</label>
                            <input type="email" className="input-field" placeholder="john.doe@email.com" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Phone Number</label>
                            <input type="tel" className="input-field" placeholder="+1 (555) 000-0000" />
                        </div>
                    </motion.div>
                );
            case 2:
                return (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Last School Attended</label>
                            <input type="text" className="input-field" placeholder="Springfield High" />
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Percentage / CGPA</label>
                                <input type="text" className="input-field" placeholder="85% or 9.2" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Desired Course</label>
                                <select className="input-field">
                                    <option>B.Tech Computer Science</option>
                                    <option>B.Sc Physics</option>
                                    <option>B.A Economics</option>
                                </select>
                            </div>
                        </div>
                    </motion.div>
                );
            case 3:
                return (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center hover:border-primary-500 transition-colors group cursor-pointer">
                            <div className="w-16 h-16 bg-primary-50 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                <Upload className="text-primary-600" />
                            </div>
                            <h3 className="text-lg font-semibold">Upload Marks-sheet</h3>
                            <p className="text-sm text-slate-500 mt-2">Drag and drop or click to browse</p>
                            <input type="file" className="hidden" />
                        </div>
                        <div className="flex gap-4">
                            <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all font-medium">
                                <Camera size={20} /> Use Camera
                            </button>
                        </div>
                    </motion.div>
                );
            case 4:
                return (
                    <motion.div
                        initial={{ opacity: 1, scale: 0.95 }}
                        className="text-center space-y-6 py-10"
                    >
                        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center mx-auto">
                            <CheckCircle size={40} />
                        </div>
                        <h2 className="text-2xl font-bold">Review Your Application</h2>
                        <p className="text-slate-600 dark:text-slate-400">Please double check all your details before final submission.</p>
                        <div className="card text-left text-sm space-y-2">
                            <p><strong>Name:</strong> John Doe</p>
                            <p><strong>Course:</strong> B.Tech Computer Science</p>
                            <p><strong>Status:</strong> Ready to submit</p>
                        </div>
                    </motion.div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="mb-12">
                <h1 className="text-3xl font-bold mb-2">College Admission Form</h1>
                <p className="text-slate-600 dark:text-slate-400">Complete the steps below to apply for your desired course.</p>
            </div>

            {/* Progress Bar */}
            <div className="relative mb-12">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 dark:bg-slate-800 -translate-y-1/2"></div>
                <div
                    className="absolute top-1/2 left-0 h-1 bg-primary-500 -translate-y-1/2 transition-all duration-500"
                    style={{ width: `${(currentStep - 1) / (steps.length - 1) * 100}%` }}
                ></div>

                <div className="relative flex justify-between">
                    {steps.map((step) => {
                        const Icon = step.icon;
                        const isCompleted = currentStep > step.id;
                        const isActive = currentStep === step.id;

                        return (
                            <div key={step.id} className="flex flex-col items-center">
                                <div className={`
                  w-12 h-12 rounded-full flex items-center justify-center z-10 transition-all duration-300
                  ${isCompleted ? 'bg-primary-600 text-white' : isActive ? 'bg-white dark:bg-slate-900 border-4 border-primary-500 text-primary-600 shadow-lg' : 'bg-white dark:bg-slate-900 border-4 border-slate-100 dark:border-slate-800 text-slate-400'}
                `}>
                                    {isCompleted ? <CheckCircle size={20} /> : <Icon size={20} />}
                                </div>
                                <span className={`mt-2 text-xs font-semibold ${isActive ? 'text-primary-600' : 'text-slate-500'}`}>
                                    {step.title}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="card min-h-[400px] flex flex-col">
                <div className="flex-1">
                    <AnimatePresence mode="wait">
                        {renderStep()}
                    </AnimatePresence>
                </div>

                <div className="flex justify-between mt-12 pt-6 border-t border-slate-100 dark:border-slate-800">
                    <button
                        onClick={prevStep}
                        disabled={currentStep === 1}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-0 transition-all"
                    >
                        <ArrowLeft size={18} /> Back
                    </button>

                    <button
                        onClick={nextStep}
                        className="btn-primary flex items-center gap-2"
                    >
                        {currentStep === steps.length ? 'Submit Application' : 'Next Step'} <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Admission;
