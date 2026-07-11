import { useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/Button';

const navLinks = [
  { label: 'Courses', hash: '#courses' },
  { label: 'Why Zenith', hash: '#about' },
  { label: 'Partners', hash: '#partners' },
  { label: 'Testimonials', hash: '#testimonials' },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const background = useTransform(
    scrollY,
    [0, 50],
    ['rgba(227, 222, 247, 1)', 'rgba(227, 222, 247, 0.95)']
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
        <Link to="/" className="flex flex-col hover:opacity-80 transition-opacity" onClick={() => setIsMenuOpen(false)}>
          <span className="font-display font-bold text-2xl tracking-tighter text-z-violet">Zenith</span>
          <span className="font-sans text-[10px] uppercase tracking-widest text-z-muted font-bold -mt-1">International Skills Academy</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-sans font-medium text-z-ink-2">
          {navLinks.map((link) => (
            <Link
              key={link.hash}
              to={{ pathname: '/', hash: link.hash }}
              className="hover:text-z-violet transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/enroll">
            <Button variant="conversion" className="hidden md:inline-flex py-2 px-5 text-sm">Enroll Now</Button>
          </Link>
          <button
            className="md:hidden text-z-ink-2 p-2"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-white/95 backdrop-blur-md border-t border-z-line"
          >
            <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1 text-sm font-sans font-medium text-z-ink-2">
              {navLinks.map((link) => (
                <Link
                  key={link.hash}
                  to={{ pathname: '/', hash: link.hash }}
                  onClick={() => setIsMenuOpen(false)}
                  className="py-3 hover:text-z-violet transition-colors border-b border-z-line/50 last:border-b-0"
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/enroll" onClick={() => setIsMenuOpen(false)} className="pt-4">
                <Button variant="conversion" className="w-full py-2.5 text-sm">Enroll Now</Button>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
