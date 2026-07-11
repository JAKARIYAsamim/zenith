import { motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Bell, ArrowRight } from 'lucide-react';

const CountUpStat = ({ value }: { value: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const [display, setDisplay] = useState(match ? `0${match[2]}` : value);

  useEffect(() => {
    if (!isInView || !match) return;
    const target = parseFloat(match[1]);
    const suffix = match[2];
    const isInt = Number.isInteger(target);
    const duration = 1200;
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplay(`${isInt ? Math.round(current) : current.toFixed(1)}${suffix}`);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView]);

  return <div ref={ref}>{match ? display : value}</div>;
};

const stats = [
  { value: "85%", label: "of global employers demand verified skills" },
  { value: "10k+", label: "learners seeking international standards locally" },
  { value: "EU DPP", label: "compliance required by 2027 for major exports" }
];

const upcoming = [
  { 
    title: "Advanced Green Tech", 
    sector: "Sustainability", 
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=800",
    desc: "Next-generation energy systems and sustainable infrastructure frameworks."
  },
  { 
    title: "Global Supply Chain", 
    sector: "Logistics", 
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
    desc: "Master international logistics, resilience, and trade compliance."
  },
  { 
    title: "Cybersecurity Frameworks", 
    sector: "Technology", 
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    desc: "Protect critical digital infrastructure with globally recognized protocols."
  }
];

export const ContextAndFuture = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-[400px] bg-z-bg/50 rounded-bl-[100px] -z-10" />
      <div className="absolute -left-32 bottom-0 w-[500px] h-[500px] bg-z-magenta/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Market Proof */}
        <div className="mb-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-z-line/50">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="pt-8 md:pt-0 md:px-8 first:pt-0 md:first:pl-0 flex flex-col items-center md:items-start text-center md:text-left"
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-z-violet to-z-magenta mb-3">
                  <CountUpStat value={stat.value} />
                </div>
                <div className="text-lg font-sans text-z-ink-2 max-w-[250px]">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Future Courses */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <span className="inline-block px-3 py-1 bg-z-violet/10 text-z-violet font-sans text-[13px] font-bold tracking-widest uppercase rounded-full mb-4">
                Future Roadmap
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-z-ink mb-4 tracking-tight">
                Coming Soon
              </h2>
              <p className="text-lg text-z-ink-2 font-sans">
                Explore our upcoming VTCT-certified programs designed to keep your workforce ahead of global trends.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {upcoming.map((course, idx) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 60, x: idx % 2 === 0 ? -30 : 30, rotate: idx % 2 === 0 ? -4 : 4 }}
                whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="group relative h-[420px] rounded-[32px] overflow-hidden bg-z-ink shadow-sm hover:shadow-xl hover:shadow-z-violet/10 transition-shadow duration-500"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700 ease-out opacity-60 group-hover:opacity-40"
                  />
                  {/* Gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-z-ink via-z-ink/60 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-z-violet/30 to-transparent opacity-0 group-hover:opacity-100 mix-blend-overlay transition-opacity duration-500" />
                </div>

                {/* Content */}
                <div className="relative h-full p-8 flex flex-col justify-end">
                  {/* Badge */}
                  <div className="absolute top-8 left-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-sans text-[11px] font-bold tracking-widest uppercase shadow-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-z-magenta animate-pulse shadow-[0_0_10px_rgba(229,25,127,0.8)]" />
                      Coming Soon
                    </div>
                  </div>

                  {/* Text and Actions */}
                  <div className="transform translate-y-12 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <span className="inline-block font-sans font-bold text-[11px] uppercase tracking-widest text-z-line mb-3 border border-z-line/30 px-2 py-1 rounded-md">
                      {course.sector}
                    </span>
                    
                    <h3 className="text-2xl lg:text-3xl font-display font-bold text-white mb-3 leading-tight drop-shadow-md">
                      {course.title}
                    </h3>
                    
                    <p className="text-white/70 font-sans text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 leading-relaxed">
                      {course.desc}
                    </p>
                    
                    <button className="flex items-center gap-3 text-white font-sans font-medium text-sm group/btn hover:text-white transition-colors">
                      <span className="relative overflow-hidden flex items-center justify-center w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 group-hover/btn:bg-z-violet group-hover/btn:border-z-violet transition-colors duration-300">
                        <Bell size={18} className="group-hover/btn:rotate-12 transition-transform" />
                      </span>
                      <span className="opacity-0 -translate-x-4 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all duration-300">
                        Notify me
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
