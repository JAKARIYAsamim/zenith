import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { ArrowRight, BookOpen, Clock, ShieldCheck, Users } from 'lucide-react';

const courses = [
  {
    title: "ESOL International (CEFR A1–C2)",
    group: "Individual Certification",
    badge: "Live now",
    badgeVariant: "live" as const,
    description: "Internationally recognised English proficiency — from beginner to mastery — and the on-ramp to study, work and visas abroad.",
    duration: "CEFR A1–C2",
    audience: "Students, jobseekers and professionals; a Young Learners strand for children.",
    image: "https://res.cloudinary.com/dyalnmjj5/image/upload/v1783694521/ChatGPT_Image_Jul_10_2026_08_41_38_PM_sirzth.png"
  },
  {
    title: "Digital Product Passport (DPP) Compliance",
    group: "Enterprise Training",
    badge: "Enterprise",
    badgeVariant: "enterprise" as const,
    description: "A 3-day executive masterclass that turns the EU's Digital Product Passport from a threat into your strongest sales pitch.",
    duration: "3-day masterclass",
    audience: "RMG & manufacturing leaders, exporters, and compliance & sustainability teams.",
    image: "https://res.cloudinary.com/dyalnmjj5/image/upload/v1783696904/ChatGPT_Image_Jul_10_2026_09_02_28_PM_o5xozo.png"
  },
  {
    title: "Ethical & Responsible AI",
    group: "Enterprise Training",
    badge: "Enterprise",
    badgeVariant: "enterprise" as const,
    description: "Practical AI governance for organisations — deploy AI responsibly, manage risk and stay ahead of regulation.",
    duration: "Corporate Module",
    audience: "Leadership, AI/data, HR, compliance, legal and digital-transformation teams.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800"
  }
];

export const FeaturedCourses = () => {
  return (
    <section id="courses" className="py-24 bg-z-bg scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-z-ink mb-4">
              Featured Programs
            </h2>
            <p className="text-lg text-z-ink-2 font-sans leading-relaxed">
              Browse internationally accredited courses — ESOL International, plus enterprise programmes in EU Digital Product Passport compliance and Ethical & Responsible AI. More VTCT-certified sectors coming soon.
            </p>
          </div>
          <Button variant="secondary" className="shrink-0">Talk to an advisor</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {courses.map((course, idx) => (
            <motion.div
              key={course.title}
              className={idx === 0 ? "md:col-span-2" : "col-span-1"}
              style={{ perspective: 1200 }}
              initial={{ opacity: 0, y: 50, rotateX: -25 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: "spring", stiffness: 90, damping: 16, delay: idx * 0.12 }}
            >
              <Card className={`h-full flex flex-col hover:border-z-violet/30 transition-colors duration-300 group p-0 overflow-hidden ${idx === 0 ? 'md:flex-row' : ''}`}>
                <div className={`relative w-full border-z-line shrink-0 overflow-hidden ${idx === 0 ? 'h-64 md:h-auto md:w-1/2 md:border-r md:border-b-0 border-b' : 'h-64 border-b'}`}>
                  <img
                    src={course.image}
                    alt={course.title}
                    className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-z-ink/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-z-violet opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow-md">
                    <ArrowRight size={18} />
                  </div>
                </div>
                <div className={`p-6 flex flex-col flex-grow ${idx === 0 ? 'md:p-10 justify-center' : ''}`}>
                  <div className="flex justify-between items-start mb-6">
                    <Badge variant={course.badgeVariant}>{course.badge}</Badge>
                    <div className="w-10 h-10 rounded-full bg-z-violet/10 flex items-center justify-center text-z-violet shrink-0 ml-4">
                      {course.group === "Enterprise Training" ? <ShieldCheck size={20} /> : <BookOpen size={20} />}
                    </div>
                  </div>
                  
                  <span className="font-sans font-bold text-[11px] uppercase tracking-widest text-z-muted mb-2 block">
                    {course.group}
                  </span>
                  
                  <h3 className={`font-display font-bold text-z-ink mb-3 line-clamp-2 ${idx === 0 ? 'text-2xl md:text-4xl' : 'text-xl md:text-2xl'}`}>
                    {course.title}
                  </h3>
                  
                  <p className="text-z-ink-2 font-sans mb-8 flex-grow">
                    {course.description}
                  </p>

                  <div className="flex flex-col gap-3 text-sm font-sans text-z-muted mb-6 pt-4 border-t border-z-line">
                    <div className="flex items-start gap-2">
                      <Users size={16} className="shrink-0 mt-0.5" />
                      <span className="leading-snug">{course.audience}</span>
                    </div>
                    {course.duration && (
                      <div className="flex items-center gap-2">
                        <Clock size={16} className="shrink-0" />
                        <span>{course.duration}</span>
                      </div>
                    )}
                  </div>

                  <Link to={course.title.includes("ESOL") ? "/courses/esol-international" : course.title.includes("Digital Product Passport") ? "/courses/digital-product-passport" : course.title.includes("Ethical") ? "/courses/ethical-responsible-ai" : "#"} className="w-full mt-auto block">
                    <Button variant="ghost" className="w-full flex justify-between items-center group/btn py-3">
                      <span className="font-sans font-bold text-z-magenta group-hover/btn:text-z-magenta-dark transition-colors">View Details</span>
                      <ArrowRight size={18} className="text-z-magenta group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
