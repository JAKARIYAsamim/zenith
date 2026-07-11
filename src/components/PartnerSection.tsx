import { motion } from 'motion/react';
import { Button } from './ui/Button';

export const PartnerSection = () => {
  return (
    <section id="partners" className="py-20 bg-white border-y border-z-line scroll-mt-24">
      {/* Trust Strip */}
      <div className="max-w-7xl mx-auto px-6 mb-24">
        <p className="text-center text-sm font-sans font-bold text-z-muted uppercase tracking-wider mb-8">
          Recognised & Trusted By
        </p>
        <motion.div
          className="flex flex-wrap justify-center items-center gap-12 md:gap-24 grayscale hover:grayscale-0 transition-all duration-500"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.img
            src="https://res.cloudinary.com/dyalnmjj5/image/upload/v1783690883/logo_dz3yh8.svg"
            alt="VTCT Skills"
            className="h-12 w-auto object-contain"
            variants={{ hidden: { opacity: 0, scale: 0.7, y: 12 }, visible: { opacity: 0.6, scale: 1, y: 0 } }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.div
            className="flex items-center gap-2"
            variants={{ hidden: { opacity: 0, scale: 0.7, y: 12 }, visible: { opacity: 0.6, scale: 1, y: 0 } }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="https://res.cloudinary.com/dyalnmjj5/image/upload/v1783690977/city_guilds_logo_group_endorsement_rgb_png-png_rfzcwf.png"
              alt="City & Guilds"
              className="h-12 w-auto object-contain"
            />
            <span className="text-xs font-sans text-z-gold bg-z-gold/10 px-2 py-1 rounded-full uppercase tracking-wider ml-1">Coming Soon</span>
          </motion.div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="w-24 h-24 bg-z-violet/10 rounded-2xl flex items-center justify-center mb-8"
            initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.15 }}
          >
            <span className="font-display font-bold text-3xl text-z-violet">VTCT</span>
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-z-ink mb-6">
            Official VTCT Partner
          </h2>
          <p className="text-lg text-z-ink-2 font-sans mb-6 text-balance">
            We are proud to be the official VTCT Skills partner in Bangladesh. Internationally recognised certificates matter because they provide a universal standard of excellence, ensuring your skills are valued globally.
          </p>
          <p className="text-lg text-z-ink-2 font-sans mb-8 text-balance">
            Choose Zenith for uncompromised quality, expert instructors, and a curriculum aligned with global industry demands.
          </p>
          <Button variant="ghost" className="text-z-magenta font-bold flex items-center gap-2 hover:text-z-magenta-dark">
            About the partnership
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </Button>
        </motion.div>

        <motion.div
          className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-z-bg border border-z-line group"
          initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.4 }}
          whileInView={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Placeholder for authentic Bangladeshi learner imagery with violet duotone */}
          <div className="absolute inset-0 bg-z-violet mix-blend-color z-10 opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-z-ink/80 to-transparent z-20 opacity-80 transition-opacity duration-500"></div>
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
            alt="Students collaborating"
            className="object-cover w-full h-full group-hover:grayscale transition-all duration-500"
          />
          <div className="absolute bottom-8 left-8 z-30">
            <p className="text-white font-sans font-medium">Globally Standardised. Locally Delivered.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
