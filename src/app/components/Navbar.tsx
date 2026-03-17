'use client'
import { Shield } from 'lucide-react';

export const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 border-b border-border bg-background/80 backdrop-blur-md">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
        <Shield className="text-primary" />
        SENTINEL<span className="text-primary">NODE</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
        <a href="#" className="hover:text-primary transition-colors">Infrastructure</a>
        <a href="#" className="hover:text-primary transition-colors">Security</a>
        <a href="#" className="hover:text-primary transition-colors">Pricing</a>
      </div>
      <button className="px-5 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-primary transition-all">
        Contact Sales
      </button>
    </div>
  </nav>
);