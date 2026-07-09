import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import {
  ArrowLeft, CheckCircle, Monitor, Building2, Wifi, Users,
  PlayCircle, BookOpen, Award, Sparkles, ArrowRight, ShieldCheck
} from 'lucide-react';
import { useState } from 'react';

type Mode = 'online' | 'offline';

const plans: Record<Mode, {
  title: string;
  price: number;
  tag: string;
  tagline: string;
  icon: React.ReactNode;
  accent: 'violet' | 'magenta';
  features: string[];
}> = {
  online: {
    title: 'Online',
    price: 12000,
    tag: 'Best Value',
    tagline: 'Learn from anywhere in Bangladesh — or the world.',
    icon: <Monitor className="w-6 h-6" />,
    accent: 'violet',
    features: [
      'Live interactive classes with expert instructors',
      'Full recordings of every session — never miss a class',
      'Digital course materials and workbooks',
      'Online assessments and progress tracking',
      'Dedicated support via chat and email',
      'Same internationally recognised certificate',
    ],
  },
  offline: {
    title: 'Offline',
    price: 23000,
    tag: 'Most Immersive',
    tagline: 'Face-to-face learning at our campus, with hands-on practice.',
    icon: <Building2 className="w-6 h-6" />,
    accent: 'magenta',
    features: [
      'In-person classes at the Zenith campus',
      'Direct, one-on-one time with instructors',
      'Printed course materials and workbooks',
      'Hands-on practice sessions and group work',
      'Peer networking with your cohort',
      'Same internationally recognised certificate',
    ],
  },
};

const accents = {
  violet: {
    text: 'text-z-violet',
    bg: 'bg-z-violet',
    soft: 'bg-z-violet/10',
    ring: 'border-z-violet',
    shadow: 'shadow-z-violet/20',
  },
  magenta: {
    text: 'text-z-magenta',
    bg: 'bg-z-magenta',
    soft: 'bg-z-magenta/10',
    ring: 'border-z-magenta',
    shadow: 'shadow-z-magenta/20',
  },
};

const formatBdt = (n: number) => `৳${n.toLocaleString('en-IN')}`;

const steps = [
  { icon: <BookOpen className="w-5 h-5" />, title: 'Submit your enrollment', desc: 'Pick online or offline and send us your details below.' },
  { icon: <PlayCircle className="w-5 h-5" />, title: 'We confirm your seat', desc: 'Our admissions team calls you within 24 hours with payment and batch details.' },
  { icon: <Award className="w-5 h-5" />, title: 'Start learning', desc: 'Join your cohort and work towards your international certification.' },
];

export const EnrollPage = () => {
  const [mode, setMode] = useState<Mode>('online');
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();
  const plan = plans[mode];
  const a = accents[plan.accent];

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative pt-16 pb-12 md:pt-24 md:pb-16 px-6 overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-full h-[400px] bg-gradient-to-b from-z-bg to-white" />
          <div className="absolute top-20 -left-40 w-[500px] h-[500px] bg-z-violet/5 rounded-full blur-[120px]" />
          <div className="absolute top-20 -right-40 w-[500px] h-[500px] bg-z-magenta/5 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="flex items-center gap-4 mb-10">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white border border-z-line text-z-ink hover:text-z-violet hover:border-z-violet transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-z-violet"
              aria-label="Go back"
            >
              <ArrowLeft size={18} />
            </button>
            <div className="flex items-center gap-2 text-sm font-sans font-medium text-z-muted bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-z-line/50">
              <Link to="/" className="hover:text-z-violet transition-colors">Home</Link>
              <span>/</span>
              <span className="text-z-ink font-bold">Enroll</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-z-bg border border-z-line/50 mb-6 font-sans text-[13px] font-bold tracking-widest uppercase text-z-violet">
              <Sparkles className="w-4 h-4" />
              Admissions Open
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-z-ink mb-6 tracking-tight text-balance">
              Choose how you want to learn.
            </h1>
            <p className="text-lg md:text-xl text-z-ink-2 font-sans max-w-2xl mx-auto text-balance">
              Same instructors, same curriculum, same internationally recognised certificate — pick the format that fits your life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Plan selection */}
      <section className="pb-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {(Object.keys(plans) as Mode[]).map((key, idx) => {
              const p = plans[key];
              const pa = accents[p.accent];
              const selected = mode === key;
              return (
                <motion.button
                  key={key}
                  type="button"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 + idx * 0.1 }}
                  onClick={() => setMode(key)}
                  className={`relative text-left bg-white rounded-[28px] border-2 p-8 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-z-violet ${
                    selected
                      ? `${pa.ring} shadow-xl ${pa.shadow} -translate-y-1`
                      : 'border-z-line/60 hover:border-z-line hover:shadow-lg'
                  }`}
                >
                  {/* Tag */}
                  <span className={`absolute -top-3.5 left-8 px-3 py-1 rounded-full text-xs font-sans font-bold uppercase tracking-widest text-white ${pa.bg}`}>
                    {p.tag}
                  </span>

                  {/* Selected check */}
                  <span
                    className={`absolute top-6 right-6 w-7 h-7 rounded-full flex items-center justify-center border-2 transition-all duration-200 ${
                      selected ? `${pa.bg} ${pa.ring} text-white` : 'border-z-line text-transparent'
                    }`}
                  >
                    <CheckCircle size={16} />
                  </span>

                  <div className={`w-14 h-14 rounded-2xl ${pa.soft} ${pa.text} flex items-center justify-center mb-6`}>
                    {p.icon}
                  </div>

                  <h2 className="text-2xl font-display font-bold text-z-ink mb-1">{p.title}</h2>
                  <p className="text-z-muted font-sans text-sm mb-6">{p.tagline}</p>

                  <div className="flex items-end gap-2 mb-8">
                    <span className={`font-display font-bold text-5xl ${pa.text}`}>{formatBdt(p.price)}</span>
                    <span className="font-sans text-z-muted text-sm mb-1.5">/ full course</span>
                  </div>

                  <ul className="space-y-3">
                    {p.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className={`${pa.text} shrink-0 mt-0.5`} size={17} />
                        <span className="text-z-ink-2 font-sans text-[15px] leading-relaxed">{f}</span>
                      </li>
                    ))}
                  </ul>
                </motion.button>
              );
            })}
          </div>

          {/* Comparison hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-10 text-sm font-sans text-z-muted"
          >
            <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-z-teal" /> Internationally recognised certificate in both formats</span>
            <span className="flex items-center gap-2"><Wifi size={16} className="text-z-violet" /> Online: join from anywhere</span>
            <span className="flex items-center gap-2"><Users size={16} className="text-z-magenta" /> Offline: on-campus cohort</span>
          </motion.div>
        </div>
      </section>

      {/* Form + summary */}
      <section className="py-20 px-6 bg-z-bg border-t border-z-line">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-3 bg-white rounded-3xl p-8 shadow-xl border border-z-line">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-16"
                >
                  <div className="w-20 h-20 rounded-full bg-z-teal/10 text-z-teal flex items-center justify-center mb-6">
                    <CheckCircle size={40} />
                  </div>
                  <h3 className="text-3xl font-display font-bold text-z-ink mb-3">Enrollment received!</h3>
                  <p className="text-z-ink-2 font-sans max-w-sm mb-8">
                    Thank you for choosing the <strong>{plan.title}</strong> programme ({formatBdt(plan.price)}). Our admissions team will call you within 24 hours to confirm your seat.
                  </p>
                  <Button variant="secondary" onClick={() => setSubmitted(false)}>Submit another enrollment</Button>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h3 className="text-2xl font-display font-bold text-z-ink mb-1">Enrollment form</h3>
                  <p className="text-z-muted font-sans text-sm mb-8">Fields marked * are required.</p>
                  <form
                    className="space-y-4 font-sans"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-sm font-bold text-z-ink">Full Name *</label>
                        <input type="text" className="w-full border border-z-line rounded-xl px-4 py-3 focus:outline-none focus:border-z-violet focus:ring-1 focus:ring-z-violet" required />
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm font-bold text-z-ink">Phone *</label>
                        <input type="tel" placeholder="01XXXXXXXXX" className="w-full border border-z-line rounded-xl px-4 py-3 focus:outline-none focus:border-z-violet focus:ring-1 focus:ring-z-violet" required />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-sm font-bold text-z-ink">Email *</label>
                      <input type="email" className="w-full border border-z-line rounded-xl px-4 py-3 focus:outline-none focus:border-z-violet focus:ring-1 focus:ring-z-violet" required />
                    </div>

                    <div className="space-y-1">
                      <label className="text-sm font-bold text-z-ink">Course *</label>
                      <select className="w-full border border-z-line rounded-xl px-4 py-3 bg-white focus:outline-none focus:border-z-violet focus:ring-1 focus:ring-z-violet" required defaultValue="">
                        <option value="" disabled>Select a course</option>
                        <option value="esol">ESOL International (English)</option>
                        <option value="dpp">Digital Product Passport Masterclass</option>
                        <option value="ai">Ethical & Responsible AI</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-sm font-bold text-z-ink">Message (optional)</label>
                      <textarea rows={3} placeholder="Anything we should know?" className="w-full border border-z-line rounded-xl px-4 py-3 focus:outline-none focus:border-z-violet focus:ring-1 focus:ring-z-violet resize-none" />
                    </div>

                    <div className="flex items-start gap-3 pt-2">
                      <input type="checkbox" id="enroll-consent" className="mt-1" required />
                      <label htmlFor="enroll-consent" className="text-xs text-z-ink-2">
                        I agree to be contacted about this enrollment and understand my data will be processed according to the Privacy Policy.
                      </label>
                    </div>

                    <Button variant="conversion" className="w-full mt-6 py-4 text-lg">
                      Confirm {plan.title} Enrollment — {formatBdt(plan.price)}
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Summary + steps */}
          <div className="lg:col-span-2 space-y-8">
            {/* Order summary */}
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-8 border border-z-line shadow-sm"
            >
              <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-z-muted mb-6">Your selection</h4>
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-2xl ${a.soft} ${a.text} flex items-center justify-center shrink-0`}>
                  {plan.icon}
                </div>
                <div>
                  <div className="font-display font-bold text-xl text-z-ink">{plan.title} Programme</div>
                  <div className={`font-sans text-xs font-bold uppercase tracking-widest ${a.text}`}>{plan.tag}</div>
                </div>
              </div>
              <div className="border-t border-dashed border-z-line pt-5 space-y-3 font-sans text-sm">
                <div className="flex justify-between text-z-ink-2">
                  <span>Course fee</span>
                  <span>{formatBdt(plan.price)}</span>
                </div>
                <div className="flex justify-between text-z-ink-2">
                  <span>Registration</span>
                  <span className="text-z-teal font-bold">Free</span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-z-line">
                  <span className="font-bold text-z-ink">Total</span>
                  <span className={`font-display font-bold text-2xl ${a.text}`}>{formatBdt(plan.price)}</span>
                </div>
              </div>
            </motion.div>

            {/* What happens next */}
            <div className="bg-white rounded-3xl p-8 border border-z-line shadow-sm">
              <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-z-muted mb-6">What happens next</h4>
              <div className="space-y-6">
                {steps.map((s, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-z-violet/10 text-z-violet flex items-center justify-center shrink-0">
                      {s.icon}
                    </div>
                    <div>
                      <div className="font-sans font-bold text-z-ink text-sm mb-0.5">{s.title}</div>
                      <div className="font-sans text-z-ink-2 text-sm leading-relaxed">{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
