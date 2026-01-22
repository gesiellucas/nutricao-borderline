import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Menu, X } from 'lucide-react';
import { Button } from '../common';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-teal-50/50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-teal-400 to-emerald-400 rounded-full flex items-center justify-center text-white">
            <Brain size={18} />
          </div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">
            NeuroNutri<span className="text-teal-500">.BPD</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#fisiologia" className="text-slate-600 hover:text-teal-600 font-medium transition-colors">Fisiologia</a>
          <a href="#ciclo" className="text-slate-600 hover:text-teal-600 font-medium transition-colors">O Ciclo</a>
          <a href="#tabela-mestra" className="text-slate-600 hover:text-teal-600 font-medium transition-colors">Alimentos</a>
          <a href="#blog" className="text-slate-600 hover:text-teal-600 font-medium transition-colors">Blog</a>
          <Button variant="primary" className="!py-2.5 !px-6 text-sm">Guia Inicial</Button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-slate-600">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-teal-50 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              <a href="#fisiologia" onClick={() => setIsOpen(false)} className="text-slate-600 font-medium">Fisiologia</a>
              <a href="#ciclo" onClick={() => setIsOpen(false)} className="text-slate-600 font-medium">O Ciclo</a>
              <a href="#tabela-mestra" onClick={() => setIsOpen(false)} className="text-slate-600 font-medium">Alimentos</a>
              <a href="#blog" onClick={() => setIsOpen(false)} className="text-slate-600 font-medium">Blog</a>
              <Button variant="primary" className="w-full">Baixar Guia</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
