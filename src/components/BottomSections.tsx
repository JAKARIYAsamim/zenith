import { motion, useMotionValue, useMotionTemplate } from 'motion/react';
import type { MouseEvent } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

const testimonials = [
  {
    quote: "The curriculum bridges the exact gap we see in local hires. The global standard applied locally makes a tremendous difference to our operations.",
    author: "Operations Director",
    company: "Leading Export Firm",
    featured: true,
  },
  {
    quote: "Finally, a pathway to internationally recognized certifications without leaving Dhaka. The quality of instruction is genuinely world-class.",
    author: "Recent Graduate",
    company: "ESOL International",
    featured: false,
  },
  {
    quote: "Their enterprise training completely transformed how our teams approach compliance and digital product passports. Invaluable partnership.",
    author: "VP of Sustainability",
    company: "Global RMG Manufacturer",
    featured: false,
  }
];

export const BottomSections = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(500px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.18), transparent 70%)`;

  const handleCtaMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <>
      {/* Testimonials */}
      <section id="testimonials" className="py-24 relative overflow-hidden bg-white scroll-mt-24">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-z-bg/50 rounded-l-[100px] -z-10" />
        <div className="absolute -left-20 top-20 w-[500px] h-[500px] bg-z-violet/5 rounded-full blur-[100px] -z-10" />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="inline-block px-3 py-1 bg-z-violet/10 text-z-violet font-sans text-[13px] font-bold tracking-widest uppercase rounded-full mb-4">
                Testimonials
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-z-ink tracking-tight">
                Trusted by the Community
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Featured Testimonial */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-7 relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-z-violet to-z-violet-dark rounded-[32px] transform transition-transform duration-500 group-hover:scale-[1.02] -z-10" />
              <div className="h-full bg-z-ink text-white p-10 md:p-14 rounded-[32px] flex flex-col justify-between overflow-hidden relative border border-white/10">
                <div className="absolute -right-10 -top-10 text-[200px] leading-none font-display font-bold text-white/5 select-none">"</div>
                <div className="relative z-10">
                  <div className="flex gap-1 mb-8">
                    {[1,2,3,4,5].map(star => (
                      <svg key={star} className="w-5 h-5 text-z-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-2xl md:text-3xl lg:text-4xl font-display leading-tight mb-12 text-balance">
                    "{testimonials[0].quote}"
                  </p>
                </div>
                <div className="relative z-10 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-display font-bold text-xl">
                    {testimonials[0].author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-sans font-bold text-lg">{testimonials[0].author}</div>
                    <div className="font-sans text-white/60">{testimonials[0].company}</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Smaller Testimonials Grid */}
            <div className="md:col-span-5 grid grid-cols-1 gap-6">
              {testimonials.slice(1).map((t, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 30, rotate: 3 }}
                  whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 120, damping: 16, delay: idx * 0.2 + 0.2 }}
                  className="bg-white p-8 md:p-10 rounded-[32px] border border-z-line hover:border-z-violet/30 transition-colors shadow-sm relative overflow-hidden group h-full flex flex-col justify-between"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-z-bg rounded-bl-full -z-10 transition-transform duration-500 group-hover:scale-110" />
                  <p className="text-lg md:text-xl font-display text-z-ink leading-relaxed mb-8">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-z-violet/10 text-z-violet flex items-center justify-center font-display font-bold">
                      {t.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-sans font-bold text-z-ink">{t.author}</div>
                      <div className="font-sans text-sm text-z-muted">{t.company}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 bg-white relative">
        <div
          className="max-w-6xl mx-auto relative rounded-[40px] overflow-hidden"
          onMouseMove={handleCtaMouseMove}
        >
          {/* Background Elements */}
          <div className="absolute inset-0 bg-z-ink z-0" />
          <div className="absolute inset-0 bg-gradient-to-br from-z-violet/60 to-z-magenta/40 z-0 mix-blend-overlay" />

          {/* Cursor-tracking spotlight */}
          <motion.div className="absolute inset-0 z-0 pointer-events-none" style={{ background: spotlight }} />

          {/* Abstract floating shapes */}
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-z-magenta/40 rounded-full blur-[100px] z-0 animate-pulse" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-z-violet/40 rounded-full blur-[100px] z-0 animate-pulse" style={{ animationDelay: '1s' }} />

          {/* Noise/Texture Overlay */}
          <div className="absolute inset-0 opacity-[0.04] z-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

          {/* Decorative grid */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] z-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]" />

          <div className="relative z-10 py-24 md:py-32 px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-8 text-white font-sans text-sm font-medium"
            >
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-z-magenta opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-z-magenta"></span>
              </div>
              Admissions now open
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-8 text-balance max-w-4xl mx-auto"
            >
              Ready to elevate your skills to a global standard?
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <Button variant="conversion" className="bg-white text-z-ink hover:bg-z-bg shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
                Enroll Now
              </Button>
              <Button variant="secondary" className="border-white/20 text-white hover:bg-white/10 hover:text-white hover:border-white/40 backdrop-blur-sm">
                Explore Courses
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};
