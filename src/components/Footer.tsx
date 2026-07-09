import { motion } from 'motion/react';
import { Button } from './ui/Button';

export const Footer = () => {
  return (
    <footer className="bg-z-ink text-white py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex flex-col mb-6">
              <span className="font-display font-bold text-2xl tracking-tighter text-white">Zenith</span>
              <span className="font-sans text-[10px] uppercase tracking-widest text-z-muted font-bold -mt-1">International Skills Academy</span>
            </div>
            <p className="text-white/60 font-sans max-w-sm">
              Empowering Bangladeshi professionals with internationally recognised skills, ethical practices, and enterprise-ready certifications.
            </p>
          </div>
          
          <div>
            <h4 className="font-sans font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3 font-sans text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">All Courses</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Corporate Training</a></li>
              <li><a href="#" className="hover:text-white transition-colors">About VTCT Partnership</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-sans font-bold text-lg mb-4">Legal</h4>
            <ul className="space-y-3 font-sans text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 text-center font-sans text-sm text-white/40">
          &copy; {new Date().getFullYear()} Zenith International Skills Academy. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
