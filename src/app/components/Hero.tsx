'use client'

import { motion } from 'framer-motion';
import { ArrowRight, Zap, Mail, Linkedin } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center bg-background px-4 overflow-hidden pt-16">
      {/* Efeito visual de glow no fundo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[160px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto"
      >
        <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-white/5 mb-6 text-sm text-primary">
          <Zap size={14} className="animate-pulse" />
          <span>Securing Infrastructures Globally.</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
          The Gold Standard in <br />
          <span className="text-primary">Cloud Security.</span>
        </h1>

        <p className="text-xl text-muted max-w-2xl mb-12">
          Defend your network perimeter with end-to-end encryption, automated threat detection, and seamless server integration. Real-time protection, zero-trust architecture.
        </p>

        {/* Botões de Ação Principais */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <a 
            href="mailto:simaodaniel23saymon@gmail.com" // TROQUE PELO SEU EMAIL
            className="flex items-center gap-2 px-8 py-3 bg-primary text-black font-semibold rounded-lg hover:bg-primary-hover transition-all duration-200"
          >
            Hire Me <Mail size={20} />
          </a>
          <a 
            href="#features" 
            className="flex items-center gap-2 px-8 py-3 bg-white/5 border border-border text-foreground font-medium rounded-lg hover:bg-white/10 transition-all duration-200"
          >
            View Infrastructure <ArrowRight size={20} />
          </a>
        </div>

        {/* Botão Social Secundário */}
        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1 }}
        >
          <a 
            href="https://www.linkedin.com/in/
simão-daniel-mbulo-b71a53363
Nome fantasia da URL
" // TROQUE PELO SEU LINKEDIN
            target="_blank"
            className="flex items-center gap-2 text-muted hover:text-primary transition-colors text-sm border-b border-transparent hover:border-primary pb-1"
          >
            <Linkedin size={16} /> Connect on LinkedIn
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};