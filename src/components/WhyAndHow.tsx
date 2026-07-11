import { motion } from 'motion/react';
import { Award, Briefcase, MapPin, Globe, CheckCircle } from 'lucide-react';
import { Button } from './ui/Button';

const pillars = [
  { icon: Award, title: "Accredited", desc: "Recognised by VTCT Skills and international boards." },
  { icon: Briefcase, title: "Job-Ready", desc: "Curriculum designed to bridge the gap between education and employment." },
  { icon: MapPin, title: "Local Delivery", desc: "World-class education delivered in context for Bangladeshi learners." },
  { icon: Globe, title: "Global Standard", desc: "Maintain international compliance and ethical transparency." }
];

const steps = [
  "Find your course or certification.",
  "Enroll via our streamlined process.",
  "Learn from expert instructors locally.",
  "Complete rigorous assessments.",
  "Earn your globally recognised certificate."
];

export const WhyAndHow = () => {
  return (
    <section id="about" className="py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Why Zenith */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-z-ink mb-4">
              Why Choose Zenith
            </h2>
            <p className="text-lg text-z-ink-2 font-sans max-w-2xl mx-auto">
              We stand on four core pillars to deliver education that actually moves the needle for your career.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center p-6"
                >
                  <motion.div
                    className="w-16 h-16 rounded-2xl bg-z-violet/10 flex items-center justify-center text-z-violet mb-6"
                    initial={{ opacity: 0, scale: 0.4, rotate: -30 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    whileHover={{ rotate: 8, scale: 1.08 }}
                    transition={{ type: "spring", stiffness: 220, damping: 14, delay: idx * 0.1 + 0.1 }}
                  >
                    <Icon size={32} strokeWidth={1.5} />
                  </motion.div>
                  <h3 className="text-xl font-display font-bold text-z-ink mb-3">{pillar.title}</h3>
                  <p className="text-z-ink-2 font-sans">{pillar.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-z-bg rounded-[2rem] p-10 md:p-16 lg:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-z-violet/10 blur-[80px] rounded-full pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-z-ink mb-6">
                Your Path to Certification
              </h2>
              <p className="text-lg text-z-ink-2 font-sans mb-10 text-balance">
                Five simple steps from discovering your potential to earning a credential that global employers respect.
              </p>
              <Button variant="primary">Explore Courses</Button>
            </div>

            <div className="space-y-6">
              {steps.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/50 transition-colors"
                >
                  <div className="mt-1 flex-shrink-0 text-z-teal">
                    <CheckCircle size={24} strokeWidth={2} />
                  </div>
                  <div>
                    <span className="font-sans font-bold text-z-violet text-sm block mb-1">Step 0{idx + 1}</span>
                    <p className="font-sans text-z-ink text-lg font-medium">{step}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
