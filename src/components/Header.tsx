import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from './ui/Button';

export const Header = () => {
  const { scrollY } = useScroll();
  const background = useTransform(
    scrollY,
    [0, 50],
    ['rgba(244, 243, 250, 1)', 'rgba(244, 243, 250, 0.95)']
  );
  const border = useTransform(
    scrollY,
    [0, 50],
    ['1px solid rgba(219, 205, 238, 0)', '1px solid rgba(219, 205, 238, 1)']
  );
  const backdropFilter = useTransform(
    scrollY,
    [0, 50],
    ['blur(0px)', 'blur(8px)']
  );

  return (
    <motion.header
      style={{ background, borderBottom: border, backdropFilter }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex flex-col hover:opacity-80 transition-opacity">
          <span className="font-display font-bold text-2xl tracking-tighter text-z-violet">Zenith</span>
          <span className="font-sans text-[10px] uppercase tracking-widest text-z-muted font-bold -mt-1">International Skills Academy</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-sans font-medium text-z-ink-2">
          <a href="/#courses" className="hover:text-z-violet transition-colors">Courses</a>
          <a href="/#about" className="hover:text-z-violet transition-colors">About Us</a>
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/enroll">
            <Button variant="conversion" className="hidden md:inline-flex py-2 px-5 text-sm">Enroll Now</Button>
          </Link>
          <button className="md:hidden text-z-ink-2 p-2">
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M4 6h16M4 18h16"/></svg>
          </button>
        </div>
      </div>
    </motion.header>
  );
};
