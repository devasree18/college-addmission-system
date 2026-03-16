import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User, Sparkles, HelpCircle, Mic, MicOff, Volume2, VolumeX, ExternalLink } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const ZaraChatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: "Hello! I'm Zara, your intelligent college guide. I'm trained to help with admissions, fees, and more. Try saying 'Hey Zara'!", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [interimTranscript, setInterimTranscript] = useState('');
    const [isMuted, setIsMuted] = useState(false);
    const messagesEndRef = useRef(null);
    const location = useLocation();
    const navigate = useNavigate();
    const recognitionRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping, interimTranscript]);

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;
            recognitionRef.current.lang = 'en-US';

            recognitionRef.current.onresult = (event) => {
                let finalTranscript = '';
                let currentInterim = '';

                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    } else {
                        currentInterim += event.results[i][0].transcript;
                    }
                }

                if (currentInterim) {
                    setInterimTranscript(currentInterim);
                }

                if (finalTranscript) {
                    setInterimTranscript('');
                    handleVoiceInput(finalTranscript);
                }
            };

            recognitionRef.current.onerror = (event) => {
                if (event.error === 'no-speech') return;
                setIsListening(false);
            };

            recognitionRef.current.onend = () => {
                if (isListening) {
                    recognitionRef.current.start();
                }
            };
        }

        return () => {
            if (recognitionRef.current) recognitionRef.current.stop();
        };
    }, [isListening]);

    // Internal Knowledge Engine
    const knowledgeBase = {
        admissions: {
            keywords: ['admission', 'apply', 'application', 'steps', 'process', 'form', 'start'],
            response: "To apply, head over to the Admission page. It's a quick 4-step process where you'll provide your details and upload certificates. Zara will guide you through each step!",
            actions: [{ label: "Start Application", path: "/admission" }]
        },
        fees: {
            keywords: ['fee', 'payment', 'cost', 'pay', 'upi', 'card', 'price', 'scholarship', 'money'],
            response: "The fee system is fully digital! You can pay using UPI, Cards, or Netbanking. We also offer merit-based scholarships. Want to see the breakdown?",
            actions: [{ label: "Go to Payments", path: "/fees" }]
        },
        prediction: {
            keywords: ['predict', 'chance', 'probability', 'ai', 'algorithm', 'score', 'percentile', 'matching'],
            response: "Zara's AI brain calculates your admission probability by analyzing historical data. Input your grades on the Predictor page to get your personalized report!",
            actions: [{ label: "Check My Chances", path: "/prediction" }]
        },
        documents: {
            keywords: ['document', 'upload', 'pdf', 'jpg', 'photo', 'camera', 'marksheet', 'certificate', 'verify'],
            response: "Zara accepts PDF and JPG formats. On Step 3 of the form, you can even use your mobile camera to snap a photo and Zara will help verify it!",
        },
        deadlines: {
            keywords: ['deadline', 'last date', 'closing', 'when', 'date'],
            response: "Important! The Early Bird application phase ends on March 15th. Apply today to secure your spot and get a scholarship discount!",
        },
        campus: {
            keywords: ['campus', 'hostel', 'library', 'facility', 'sports', 'canteen'],
            response: "EduSmart Campus features a high-tech library, modern hostels, and multi-sport complexes. It's a vibrant place to grow!",
        },
        greetings: {
            keywords: ['hello', 'hi', 'hey', 'greetings', 'morning', 'evening', 'zara'],
            response: "Hello! Zara here. I'm ready to help you navigate your college admission journey. What can I do for you today?",
        }
    };

    const handleZaraResponse = (response, actions = []) => {
        const botMsg = {
            id: Date.now() + Math.random(),
            type: 'bot',
            text: response,
            actions: actions,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, botMsg]);
        setIsTyping(false);

        if (!isMuted && 'speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(response);
            utterance.rate = 1.05;
            utterance.pitch = 1.1;
            window.speechSynthesis.speak(utterance);
        }
    };

    const handleVoiceInput = (transcript) => {
        const text = transcript.trim().toLowerCase();
        const zaraTrigger = /(?:hey|hay|ok)?\s?zara\s?(.*)/i;
        const match = text.match(zaraTrigger);

        if (match) {
            const command = match[1].trim();
            if (!command) {
                handleZaraResponse("I'm listening! How can Zara assist you today?");
                return;
            }
            handleSend(command);
        } else if (isListening) {
            handleSend(transcript);
            setIsListening(false);
            recognitionRef.current?.stop();
        }
    };

    const toggleListening = () => {
        if (isListening) {
            setIsListening(false);
            recognitionRef.current?.stop();
        } else {
            if (!recognitionRef.current) {
                alert("Speech recognition is not supported in this browser.");
                return;
            }
            setIsListening(true);
            recognitionRef.current.start();
        }
    };

    const handleSend = (text) => {
        const messageText = text || input;
        if (!messageText.trim()) return;

        const userMsg = {
            id: Date.now() + Math.random(),
            type: 'user',
            text: messageText,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Simulated AI Logic
        setTimeout(() => {
            const lowerText = messageText.toLowerCase();
            let matched = null;

            for (const key in knowledgeBase) {
                if (knowledgeBase[key].keywords.some(k => lowerText.includes(k))) {
                    matched = knowledgeBase[key];
                    break;
                }
            }

            if (matched) {
                handleZaraResponse(matched.response, matched.actions);
            } else if (lowerText.includes('thank')) {
                handleZaraResponse("Zara is delighted to help! Is there anything else you need?");
            } else {
                handleZaraResponse("That's an interesting question! Zara is still learning. You can ask me about admissions, fees, or AI predictions for now.");
            }
        }, 1200);
    };

    return (
        <div className="fixed bottom-6 right-6 z-[100]">
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 relative ${isOpen ? 'bg-white dark:bg-slate-800 text-slate-400 rotate-90' : 'bg-primary-600 text-white'}`}
            >
                {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
                {!isOpen && (
                    <div className="absolute inset-0 rounded-full border-4 border-primary-400/30 animate-ping"></div>
                )}
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: 50, scale: 0.9, filter: 'blur(10px)' }}
                        className="absolute bottom-24 right-0 w-[380px] md:w-[420px] h-[620px] glass rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col border border-white/50 dark:border-slate-800"
                    >
                        {/* Header */}
                        <div className="p-6 bg-gradient-to-br from-primary-600 to-indigo-600 text-white relative">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="relative">
                                        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-xl border border-white/30 rotate-3">
                                            <Bot size={26} className="animate-pulse" />
                                        </div>
                                        <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-4 border-primary-600"></span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg tracking-tight">Zara AI</h3>
                                        <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest leading-none">Vocal Intelligence</p>
                                    </div>
                                </div>
                                <div className="flex gap-1">
                                    <button onClick={() => setIsMuted(!isMuted)} className="p-2 hover:bg-white/10 rounded-xl transition-all">
                                        {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                                    </button>
                                    <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-xl transition-all"><X size={18} /></button>
                                </div>
                            </div>

                            {isListening && (
                                <div className="mt-4 flex items-center gap-2 h-4">
                                    <span className="text-[10px] font-bold opacity-80 animate-pulse uppercase tracking-widest">Zara is listening...</span>
                                    <div className="flex items-center gap-1">
                                        {[1, 2, 3, 4, 5].map(i => (
                                            <motion.div
                                                key={i}
                                                animate={{ height: [4, 12, 4] }}
                                                transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                                                className="w-1 bg-white/60 rounded-full"
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Chat Body */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30 dark:bg-slate-900/40 custom-scrollbar">
                            {messages.map((msg) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    key={msg.id}
                                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`flex gap-3 max-w-[85%] ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                        <div className={`w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center text-xs font-bold ${msg.type === 'user' ? 'bg-primary-600 text-white' : 'bg-white dark:bg-slate-800 border dark:border-slate-700 shadow-sm'}`}>
                                            {msg.type === 'user' ? <User size={14} /> : 'Z'}
                                        </div>
                                        <div className="space-y-3">
                                            <div className={`p-4 rounded-3xl shadow-sm text-sm leading-relaxed ${msg.type === 'user' ? 'bg-primary-600 text-white rounded-tr-none' : 'bg-white dark:bg-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-100 dark:border-slate-700'}`}>
                                                {msg.text}
                                            </div>
                                            {msg.actions && msg.actions.length > 0 && (
                                                <div className="flex flex-wrap gap-2">
                                                    {msg.actions.map((action, i) => (
                                                        <button
                                                            key={i}
                                                            onClick={() => { navigate(action.path); setIsOpen(false); }}
                                                            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-700 text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-900/50 rounded-xl text-xs font-bold hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all shadow-sm group"
                                                        >
                                                            {action.label}
                                                            <ExternalLink size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}

                            {interimTranscript && (
                                <div className="flex justify-end opacity-50">
                                    <div className="bg-primary-50 dark:bg-primary-900/10 p-3 rounded-2xl italic text-xs text-primary-600">
                                        "{interimTranscript}..."
                                    </div>
                                </div>
                            )}

                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="w-12 h-6 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center gap-1 border dark:border-slate-700 shadow-sm">
                                        <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1 h-1 bg-primary-400 rounded-full" />
                                        <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1 h-1 bg-primary-500 rounded-full" />
                                        <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1 h-1 bg-primary-600 rounded-full" />
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Section */}
                        <div className="p-6 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                            <div className="flex items-center gap-3">
                                <div className="relative flex-1 group">
                                    <div className="absolute inset-0 bg-primary-500/5 rounded-2xl blur-lg transition-all group-focus-within:bg-primary-500/10"></div>
                                    <input
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                        placeholder="Type or say Zara..."
                                        className="w-full relative px-5 py-4 bg-slate-50 dark:bg-slate-800/50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-primary-500 outline-none transition-all dark:text-white"
                                    />
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={toggleListening}
                                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${isListening ? 'bg-red-500 text-white shadow-xl shadow-red-500/40' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-primary-600 shadow-sm'}`}
                                >
                                    {isListening ? <MicOff size={22} /> : <Mic size={22} />}
                                </motion.button>

                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => handleSend()}
                                    disabled={!input.trim()}
                                    className="w-12 h-12 bg-primary-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/30 disabled:opacity-50 disabled:shadow-none"
                                >
                                    <Send size={22} />
                                </motion.button>
                            </div>
                            <p className="text-[9px] text-center text-slate-400 font-bold mt-4 uppercase tracking-[0.2em]">
                                Zara Smart Assistant v2.1
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ZaraChatbot;
