'use client';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 pt-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-4"
      >
        <span className="text-sky-400 font-medium tracking-widest uppercase text-sm">Welcome to my space</span>
        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
          Hi, I'm Sabbir Hossain
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
          Full-Stack Web Developer. আমি MERN Stack (Next.js, React, Node.js) দিয়ে চমৎকার এবং হাই-পারফরম্যান্স ওয়েব অ্যাপ্লিকেশন তৈরি করি।
        </p>
        <div className="pt-6 flex justify-center gap-4">
          <a href="#projects" className="bg-sky-500 hover:bg-sky-600 text-slate-900 font-semibold px-6 py-3 rounded-xl transition shadow-lg shadow-sky-500/20">
            View My Works
          </a>
          <a href="#contact" className="border border-slate-700 hover:border-sky-400 text-slate-300 px-6 py-3 rounded-xl transition">
            Let's Talk
          </a>
        </div>
      </motion.div>
    </section>
  );
}