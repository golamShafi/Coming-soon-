"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { 
  ArrowRight, 
  Package, 
  Store, 
  CreditCard, 
  CheckCircle2,
  Github,
  Twitter,
  Linkedin
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      // Here you would typically integrate with your backend or email service
      console.log("Joined waitlist:", email);
    }
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      <AnimatedBackground />

      {/* Navigation / Logo */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute top-0 w-full py-8 px-8 flex justify-between items-center max-w-7xl"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-xl">B</span>
          </div>
          <span className="text-2xl font-bold tracking-tighter text-white">Bepario</span>
        </div>
        
        <div className="hidden md:flex gap-6 text-sm font-medium text-slate-400">
          <a href="#" className="hover:text-teal-400 transition-colors">Twitter</a>
          <a href="#" className="hover:text-teal-400 transition-colors">LinkedIn</a>
        </div>
      </motion.header>

      {/* Hero Content */}
      <motion.div 
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="max-w-4xl w-full text-center z-10"
      >
        {/* Badge */}
        <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-semibold mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
          </span>
          Currently in Private Beta
        </motion.div>

        {/* H1 Headline */}
        <motion.h1 
          variants={fadeIn}
          className="text-4xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1] text-balance"
        >
          The Omnichannel Operating System for <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">
            Bangladesh&apos;s Smartest Sellers.
          </span>
        </motion.h1>

        {/* H2 Value Prop */}
        <motion.h2 
          variants={fadeIn}
          className="text-lg md:text-xl text-slate-400 mb-10 max-w-3xl mx-auto leading-relaxed font-normal text-balance"
        >
          Manage your wholesale inventory and launch a premium F-commerce storefront from a single app. 
          The ultimate platform for the modern merchants of Bangladesh.
        </motion.h2>

        {/* Waitlist Form */}
        <motion.div variants={fadeIn} className="relative max-w-md mx-auto mb-12">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 p-2 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl">
              <input
                type="email"
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-transparent px-4 py-3 outline-none text-white placeholder:text-slate-500 text-sm"
              />
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(20, 184, 166, 0.4)" }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition-all group whitespace-nowrap"
              >
                Join the Private Beta
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </form>
          ) : (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-6 rounded-2xl bg-teal-500/10 border border-teal-500/20 backdrop-blur-xl flex flex-col items-center gap-3"
            >
              <CheckCircle2 className="w-8 h-8 text-teal-400" />
              <div className="text-center">
                <h3 className="text-white font-bold">Welcome to the future!</h3>
                <p className="text-teal-400/70 text-sm">We&apos;ll notify you when your beta access is ready.</p>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Feature Badges (Keyword Rich) */}
        <motion.div 
          variants={fadeIn}
          className="flex flex-wrap justify-center gap-4 text-xs font-medium"
        >
          {[
            { icon: <Package className="w-3 h-3" />, label: "Real-time B2B Stock Management" },
            { icon: <Store className="w-3 h-3" />, label: "1-Click B2C Storefront Links" },
            { icon: <CreditCard className="w-3 h-3" />, label: "Automated bKash/Nagad Checkout" },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -2, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 backdrop-blur-sm transition-colors cursor-default"
            >
              <span className="text-teal-400">{feature.icon}</span>
              {feature.label}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Footer Decoration */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 text-[10px] uppercase tracking-widest text-slate-600 font-bold text-center"
      >
        &copy; 2026 Bepario Technologies Inc. <br />
        <span className="text-slate-700">Made for the merchants of BD.</span>
      </motion.footer>
    </main>
  );
}
