import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import {
  ArrowLeft, ChevronDown, CheckCircle, Brain, ShieldCheck, ShieldAlert,
  Scale, FileText, AlertTriangle, Lock, Eye, ClipboardCheck, Activity, RefreshCw,
  Network, TrendingUp, Target, Users, Building2, Award, Sparkles,
} from 'lucide-react';
import { useState } from 'react';

const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stakes = [
  { icon: <Network className="w-5 h-5" />, title: "AI is already everywhere.", desc: "AI now touches hiring, customers, data and day-to-day decisions — often without anyone formally signing off on it." },
  { icon: <ShieldAlert className="w-5 h-5" />, title: "Mistakes carry real cost.", desc: "Getting it wrong carries real legal, privacy and reputational cost — not a hypothetical one." },
  { icon: <Scale className="w-5 h-5" />, title: "Regulation is arriving fast.", desc: "Regulators worldwide (for example the EU AI Act) are setting binding rules, with real penalties for non-compliance." },
  { icon: <Sparkles className="w-5 h-5" />, title: "Trust is now a requirement.", desc: "Customers and partners increasingly expect responsible-AI assurances before they'll do business with you." },
  { icon: <Target className="w-5 h-5" />, title: "Clarity beats freezing up.", desc: "Teams need clarity to innovate safely — rather than freeze projects entirely or take on hidden risk." },
];

const framework = [
  { icon: <FileText className="w-5 h-5" />, label: "Principles & policy", desc: "Roles and accountability" },
  { icon: <AlertTriangle className="w-5 h-5" />, label: "Risk classification", desc: "Impact assessment" },
  { icon: <Lock className="w-5 h-5" />, label: "Data protection", desc: "Privacy and security" },
  { icon: <Scale className="w-5 h-5" />, label: "Fairness & bias", desc: "Transparency" },
  { icon: <Eye className="w-5 h-5" />, label: "Human oversight", desc: "Clear escalation" },
  { icon: <ClipboardCheck className="w-5 h-5" />, label: "Vendor due diligence", desc: "Model evaluation" },
  { icon: <Activity className="w-5 h-5" />, label: "Monitoring", desc: "Incident response & audit-readiness" },
];

const benefits = [
  "Innovate faster — with guardrails that let teams move.",
  "Reduce legal, privacy and reputational risk.",
  "Build customer and partner trust.",
  "Prepare for regulation before it becomes mandatory.",
  "Align the whole organisation on one responsible-AI standard.",
];

const outcomes = [
  "Articulate responsible-AI principles in your own context.",
  "Identify and classify AI risks across use-cases.",
  "Apply a governance framework to real projects.",
  "Evaluate AI vendors and models before adopting them.",
  "Put human oversight and accountability in place.",
  "Draft an audit-ready AI policy and roadmap.",
];

const foundationTrack = [
  "Foundations of responsible AI.",
  "The regulatory landscape (including the EU AI Act and data-protection overlap).",
  "AI risk and impact assessment.",
  "Fairness, bias and transparency.",
];

const advancedTrack = [
  "Privacy, security and data governance.",
  "Human oversight and accountability.",
  "Procuring and deploying AI responsibly.",
  "Building your AI governance policy and roadmap.",
];

const deliveryPoints = [
  "Private corporate cohorts — on-site or live-online workshops.",
  "Foundation and advanced tracks, tailored to your sector and use-cases.",
  "Short cycles designed to fit busy teams and leadership.",
];

const audience = [
  "Corporate leadership and boards.",
  "AI, data and engineering teams.",
  "HR and people teams.",
  "Compliance and risk teams.",
  "Legal teams.",
  "Digital-transformation teams.",
];

const packages = [
  {
    name: "Executive Briefing",
    tagline: "For leadership",
    desc: "A half-day session for leadership.",
    accent: "violet" as const,
    featured: false,
  },
  {
    name: "Team Workshop",
    tagline: "Most requested",
    desc: "A 1–2 day hands-on programme.",
    accent: "magenta" as const,
    featured: true,
  },
  {
    name: "Organisation-wide Programme",
    tagline: "Full rollout",
    desc: "Rollout plus an AI governance policy build.",
    accent: "gold" as const,
    featured: false,
  },
];

const packageAccents = {
  violet: { text: 'text-z-violet', chip: 'bg-z-violet/10 text-z-violet', bar: 'bg-z-violet', border: 'border-z-violet' },
  magenta: { text: 'text-z-magenta', chip: 'bg-z-magenta/10 text-z-magenta', bar: 'bg-z-magenta', border: 'border-z-magenta' },
  gold: { text: 'text-z-gold', chip: 'bg-z-gold/10 text-z-gold', bar: 'bg-z-gold', border: 'border-z-gold' },
};

const faqs = [
  { q: "Who should attend?", a: "Anyone shaping how AI is used — leadership, AI/data, HR, compliance and transformation teams." },
  { q: "Do participants need a technical background?", a: "No — the programme is practical and role-relevant, with tracks for both leaders and technical teams." },
  { q: "Can it be tailored to our sector?", a: "Yes — content and use-cases are adapted to your industry." },
  { q: "Online or in-person?", a: "Either — private cohorts run on-site or live-online." },
  { q: "Does it cover the EU AI Act?", a: "Yes — the regulatory module covers the EU AI Act and its overlap with data-protection rules." },
  { q: "What certificate is issued?", a: "A Zenith Ethical & Responsible AI certificate of completion." },
];

const scrollToInquiry = () => document.getElementById('inquiry-form')?.scrollIntoView({ behavior: 'smooth' });

export const EthicalAiCoursePage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const navigate = useNavigate();

  return (
    <main className="pt-20">
      {/* 1. Breadcrumb + Hero banner */}
      <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 px-6 overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-z-bg to-white" />
          <div className="absolute top-20 -right-40 w-[600px] h-[600px] bg-z-violet/5 rounded-full blur-[120px] mix-blend-multiply animate-pulse" style={{ animationDuration: '9s' }} />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_10%,transparent_100%)]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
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
              <Link to="/#courses" className="hover:text-z-violet transition-colors">Courses</Link>
              <span>/</span>
              <span className="text-z-ink font-bold">Ethical & Responsible AI</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: easeOutExpo }}
              >
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-z-bg border border-z-line/50 mb-8 font-sans text-[13px] font-bold tracking-widest uppercase text-z-violet">
                  <Brain size={16} />
                  Executive Programme · Enterprise
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-[64px] leading-[1.08] font-display font-bold text-z-ink mb-8 tracking-tight text-balance">
                  Adopt AI with{' '}
                  <span className="relative whitespace-nowrap">
                    <span className="relative z-10">confidence</span>
                    <span className="absolute left-0 right-0 bottom-1 h-4 bg-z-gold/30 -rotate-1 z-0" />
                  </span>
                  {' '}— not risk.
                </h1>

                <p className="text-lg md:text-xl text-z-ink-2 mb-10 max-w-2xl font-sans leading-relaxed text-balance">
                  A practical programme that helps your organisation deploy AI responsibly: govern it, manage its risks, and stay ahead of fast-moving regulation.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <Button variant="conversion" className="w-full sm:w-auto h-14 px-8 text-lg rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgba(229,25,127,0.3)] transition-shadow" onClick={scrollToInquiry}>
                    Request Corporate Training
                  </Button>
                  <Button variant="secondary" className="w-full sm:w-auto h-14 px-8 text-lg rounded-full" onClick={scrollToInquiry}>
                    Book a consultation
                  </Button>
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-5 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.15, ease: easeOutExpo }}
                className="relative z-10 max-w-[420px] mx-auto lg:mx-0 lg:ml-auto"
              >
                {/* Risk compass card */}
                <div className="relative rounded-[2rem] border border-z-line bg-white shadow-2xl p-7 md:p-8 overflow-hidden">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-z-teal opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-z-teal" />
                      </span>
                      <span className="font-sans font-bold text-xs uppercase tracking-widest text-z-muted">Live Risk Assessment</span>
                    </div>
                  </div>

                  <svg viewBox="0 0 200 132" className="w-full">
                    <defs>
                      <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#E5197F" />
                        <stop offset="50%" stopColor="#C77A0E" />
                        <stop offset="100%" stopColor="#0B8270" />
                      </linearGradient>
                    </defs>
                    <path d="M16,108 A84,84 0 0 1 184,108" fill="none" stroke="url(#gaugeGradient)" strokeWidth="14" strokeLinecap="round" />
                    <motion.line
                      x1="100" y1="108" x2="100" y2="38"
                      className="stroke-z-ink"
                      strokeWidth="4"
                      strokeLinecap="round"
                      style={{ transformOrigin: '100px 108px' }}
                      initial={{ rotate: -75 }}
                      whileInView={{ rotate: 72 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.3, ease: easeOutExpo, delay: 0.4 }}
                    />
                    <circle cx="100" cy="108" r="7" className="fill-z-ink" />
                  </svg>

                  <div className="flex justify-between text-[10px] md:text-xs font-sans font-bold uppercase tracking-wider mt-3 px-1">
                    <span className="text-z-magenta">Unmanaged</span>
                    <span className="text-z-gold">Monitored</span>
                    <span className="text-z-teal">Governed</span>
                  </div>

                  <div className="mt-6 pt-6 border-t border-z-line flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-display font-bold text-z-ink">Governed</div>
                      <div className="text-sm font-sans text-z-muted">Your organisation's target state</div>
                    </div>
                    <div className="w-11 h-11 rounded-full bg-z-teal/10 flex items-center justify-center text-z-teal shrink-0">
                      <ShieldCheck size={20} />
                    </div>
                  </div>
                </div>

                {/* Floating chips */}
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.8, duration: 0.5, type: 'spring', stiffness: 200, damping: 14 }}
                  className="absolute -top-5 -right-5 backdrop-blur-xl bg-white/95 border border-z-line/50 px-4 py-3 rounded-2xl shadow-xl hidden md:flex items-center gap-2 z-20"
                >
                  <Scale className="text-z-violet" size={18} />
                  <span className="font-sans font-bold text-sm text-z-ink">EU AI Act Ready</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.95, duration: 0.5, type: 'spring', stiffness: 200, damping: 14 }}
                  className="absolute -bottom-5 -left-5 bg-z-ink text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 z-20"
                >
                  <Award className="text-z-gold" size={18} />
                  <span className="font-sans font-bold text-sm">Certificate of Completion</span>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Course overview */}
      <section className="py-20 bg-z-violet/10 border-b border-z-line">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-2xl md:text-3xl font-display text-z-ink leading-relaxed mb-6 text-balance">
              AI is moving into every function — but without governance it creates legal, ethical, reputational and operational risk.
            </p>
            <p className="text-lg text-z-ink-2 font-sans text-balance max-w-3xl mx-auto mb-8">
              This programme gives your leadership and teams a shared, practical framework for using AI responsibly: clear principles, real controls, and the ability to keep pace with emerging rules.
            </p>
            <Button variant="primary" onClick={scrollToInquiry}>Request Corporate Training</Button>
          </motion.div>
        </div>
      </section>

      {/* 3. Why Responsible AI matters */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-z-magenta/5 rounded-full blur-[100px] -z-10 -translate-x-1/3 -translate-y-1/3" />
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="max-w-2xl mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 py-1 bg-z-magenta/10 text-z-magenta font-sans text-[13px] font-bold tracking-widest uppercase rounded-full mb-4">
              The Stakes
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-z-ink tracking-tight">
              Why Responsible AI matters
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stakes.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className={`p-6 rounded-[24px] bg-white border border-z-line/60 hover:border-z-magenta/30 hover:shadow-lg hover:shadow-z-magenta/5 transition-all duration-300 ${i === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <div className="w-11 h-11 rounded-xl bg-z-magenta/10 text-z-magenta flex items-center justify-center mb-5">
                  {item.icon}
                </div>
                <h3 className="text-lg font-display font-bold text-z-ink mb-2">{item.title}</h3>
                <p className="text-z-ink-2 font-sans text-[15px] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. AI governance — the framework */}
      <section className="py-24 bg-z-bg border-y border-z-line">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="max-w-2xl mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 py-1 bg-z-violet/10 text-z-violet font-sans text-[13px] font-bold tracking-widest uppercase rounded-full mb-4">
              The Framework
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-z-ink tracking-tight mb-4">
              AI governance — what a framework covers
            </h2>
            <p className="text-z-ink-2 font-sans">
              Seven pillars that work together as a continuous cycle — not a one-off checklist.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {framework.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: easeOutExpo }}
                whileHover={{ y: -4 }}
                className={`group relative flex gap-5 p-6 md:p-7 rounded-[24px] bg-white border border-z-line/60 hover:border-z-violet/30 hover:shadow-lg hover:shadow-z-violet/5 transition-all duration-300 overflow-hidden ${idx === framework.length - 1 ? 'md:col-span-2' : ''}`}
              >
                <span className="absolute -right-3 -top-6 font-display font-bold text-[110px] leading-none text-z-violet/[0.06] select-none pointer-events-none">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="w-12 h-12 rounded-xl bg-z-violet text-white flex items-center justify-center shrink-0 relative z-10 shadow-lg shadow-z-violet/20">
                  {item.icon}
                </div>
                <div className="relative z-10">
                  <h3 className="text-lg font-display font-bold text-z-ink mb-1">{item.label}</h3>
                  <p className="text-z-ink-2 font-sans text-[15px] leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex items-center justify-center gap-2 mt-8 text-sm font-sans font-medium text-z-muted"
          >
            <RefreshCw size={15} className="text-z-violet" />
            A continuous cycle — not a one-off checklist.
          </motion.div>
        </div>
      </section>

      {/* 5 & 6. Business benefits & Learning outcomes */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="p-8 md:p-10 rounded-[28px] bg-z-teal/5 border border-z-teal/10"
            >
              <h3 className="text-2xl font-display font-bold text-z-ink mb-8 flex items-center gap-3">
                <TrendingUp className="text-z-teal w-6 h-6" />
                Business benefits
              </h3>
              <ul className="space-y-4">
                {benefits.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="text-z-teal shrink-0 mt-1" size={18} />
                    <span className="text-z-ink-2 font-sans">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-8 md:p-10 rounded-[28px] bg-z-violet/5 border border-z-violet/10"
            >
              <h3 className="text-2xl font-display font-bold text-z-ink mb-8 flex items-center gap-3">
                <Target className="text-z-violet w-6 h-6" />
                Learning outcomes
              </h3>
              <ul className="space-y-4">
                {outcomes.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="text-z-violet shrink-0 mt-1" size={18} />
                    <span className="text-z-ink-2 font-sans">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. Course curriculum — foundation & advanced tracks */}
      <section className="py-24 bg-z-bg border-y border-z-line">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="max-w-2xl mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 py-1 bg-z-violet/10 text-z-violet font-sans text-[13px] font-bold tracking-widest uppercase rounded-full mb-4">
              The Curriculum
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-z-ink tracking-tight">
              Course curriculum
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-[28px] border border-z-line overflow-hidden"
            >
              <div className="h-1.5 bg-z-violet" />
              <div className="p-7 md:p-8">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-z-violet/10 text-z-violet font-sans text-xs font-bold uppercase tracking-widest mb-6">
                  Foundation Track
                </span>
                <div className="space-y-5">
                  {foundationTrack.map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <span className="w-8 h-8 rounded-full bg-z-violet/10 text-z-violet flex items-center justify-center font-display font-bold text-sm shrink-0">
                        {i + 1}
                      </span>
                      <span className="text-z-ink-2 font-sans font-medium pt-1">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-[28px] border border-z-line overflow-hidden"
            >
              <div className="h-1.5 bg-z-magenta" />
              <div className="p-7 md:p-8">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-z-magenta/10 text-z-magenta font-sans text-xs font-bold uppercase tracking-widest mb-6">
                  Advanced Track
                </span>
                <div className="space-y-5">
                  {advancedTrack.map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <span className="w-8 h-8 rounded-full bg-z-magenta/10 text-z-magenta flex items-center justify-center font-display font-bold text-sm shrink-0">
                        {i + 5}
                      </span>
                      <span className="text-z-ink-2 font-sans font-medium pt-1">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
          <p className="text-center text-sm italic text-z-muted mt-8">
            Delivered as foundation-to-advanced tracks in short, executive-friendly cycles.
          </p>
        </div>
      </section>

      {/* 8 & 9. Delivery method & Target audience */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <div className="w-12 h-12 bg-z-violet/10 text-z-violet rounded-xl flex items-center justify-center mb-6">
                <Building2 size={24} />
              </div>
              <h3 className="text-2xl font-display font-bold text-z-ink mb-6">Delivery method</h3>
              <ul className="space-y-4">
                {deliveryPoints.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-z-violet shrink-0" />
                    <span className="text-z-ink-2 font-sans font-medium text-lg">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div>
              <div className="w-12 h-12 bg-z-magenta/10 text-z-magenta rounded-xl flex items-center justify-center mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-2xl font-display font-bold text-z-ink mb-6">Target audience</h3>
              <ul className="space-y-4">
                {audience.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-z-magenta shrink-0" />
                    <span className="text-z-ink-2 font-sans font-medium text-lg">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Corporate training packages */}
      <section className="py-24 bg-z-bg border-y border-z-line">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="max-w-2xl mb-14 text-center mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 py-1 bg-z-gold/10 text-z-gold font-sans text-[13px] font-bold tracking-widest uppercase rounded-full mb-4">
              Corporate Training Packages
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-z-ink tracking-tight">
              Choose the format that fits your team
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {packages.map((pkg, idx) => {
              const accent = packageAccents[pkg.accent];
              return (
                <motion.div
                  key={pkg.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -6 }}
                  className={`relative bg-white rounded-[28px] border p-8 flex flex-col ${
                    pkg.featured ? `${accent.border} border-2 shadow-xl md:-mt-4 md:mb-4` : 'border-z-line shadow-sm'
                  }`}
                >
                  {pkg.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-z-magenta text-white font-sans text-xs font-bold uppercase tracking-wider shadow-md">
                      Most Requested
                    </span>
                  )}
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold font-sans mb-6 w-fit ${accent.chip}`}>
                    {pkg.tagline}
                  </span>
                  <h3 className="text-xl font-display font-bold text-z-ink mb-3">{pkg.name}</h3>
                  <p className="text-z-ink-2 font-sans leading-relaxed mb-8 flex-grow">{pkg.desc}</p>
                  <Button
                    variant={pkg.featured ? 'conversion' : 'secondary'}
                    className="w-full"
                    onClick={scrollToInquiry}
                  >
                    Request this package
                  </Button>
                </motion.div>
              );
            })}
          </div>
          <p className="text-center text-sm italic text-z-muted mt-10">
            Package pricing to be confirmed.
          </p>
        </div>
      </section>

      {/* 11. Certification */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl border-2 border-z-gold/30 bg-gradient-to-br from-z-gold/5 to-white p-8 md:p-10 overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-z-gold/10 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center justify-between mb-8 relative">
                <span className="font-display font-bold text-z-ink text-sm tracking-widest uppercase">Zenith · Certificate</span>
                <Award className="text-z-gold" size={26} />
              </div>
              <div className="text-center py-8 border-y border-dashed border-z-gold/40 mb-6 relative">
                <p className="font-sans text-xs uppercase tracking-widest text-z-muted mb-3">This certifies that</p>
                <p className="font-display text-2xl font-bold text-z-ink mb-3">[ Participant Name ]</p>
                <p className="font-sans text-sm text-z-ink-2">has completed the Ethical & Responsible AI programme</p>
              </div>
              <div className="flex items-center justify-between text-xs font-sans text-z-muted relative">
                <span>Zenith International Skills Academy</span>
                <span className="italic">Instructor to be confirmed</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h2 className="text-3xl font-display font-bold text-z-ink mb-6 flex items-center gap-3">
                <Award className="text-z-gold w-8 h-8" />
                Certification
              </h2>
              <p className="text-lg text-z-ink-2 font-sans leading-relaxed mb-6">
                Participants receive a Zenith Ethical & Responsible AI certificate of completion, with organisation-level acknowledgement of governance readiness.
              </p>
              <div className="bg-z-bg p-6 rounded-2xl border border-z-line">
                <h3 className="font-display font-bold text-z-ink mb-2">Why it matters</h3>
                <p className="text-sm font-sans text-z-ink-2">
                  A shared certificate gives leadership, compliance and delivery teams a common reference point — proof that your organisation has a working responsible-AI standard, not just a policy document on a shelf.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 12. FAQ */}
      <section className="py-24 bg-z-bg">
        <div className="max-w-3xl mx-auto px-6">
          <motion.h2
            className="text-3xl md:text-4xl font-display font-bold text-z-ink mb-12 text-center"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Frequently Asked Questions
          </motion.h2>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`bg-white border rounded-2xl overflow-hidden transition-colors duration-200 ${openFaq === idx ? 'border-z-violet/40' : 'border-z-line'}`}
              >
                <button
                  className="w-full px-6 py-5 text-left flex items-center gap-4 focus:outline-none"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                >
                  <span className={`font-display font-bold text-sm shrink-0 ${openFaq === idx ? 'text-z-violet' : 'text-z-line'}`}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-sans font-bold text-z-ink text-lg flex-1">{faq.q}</span>
                  <ChevronDown
                    className={`shrink-0 text-z-muted transition-transform duration-300 ${openFaq === idx ? 'rotate-180 text-z-violet' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pl-16 text-z-ink-2 font-sans leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Corporate inquiry CTA + form */}
      <section id="inquiry-form" className="py-24 bg-white relative overflow-hidden border-t border-z-line scroll-mt-24">
        <div className="absolute inset-0 bg-gradient-to-r from-z-violet/5 to-z-magenta/5 z-0" />
        <div className="max-w-6xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16">

          <div>
            <span className="font-sans font-bold text-sm uppercase tracking-widest text-z-magenta mb-4 block">
              Corporate Inquiry
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-z-ink mb-6 text-balance">
              Give your teams a responsible-AI standard.
            </h2>
            <p className="text-xl text-z-ink-2 font-sans mb-10 text-balance">
              Tell us your sector and team size, and we'll propose the right programme.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <Button variant="conversion" onClick={scrollToInquiry}>Request Corporate Training</Button>
              <Button variant="secondary" onClick={scrollToInquiry}>Book a consultation</Button>
            </div>
          </div>

          <div className="bg-z-bg rounded-3xl p-8 shadow-xl border border-z-line">
            <h3 className="text-2xl font-display font-bold text-z-ink mb-6">Inquiry Form</h3>
            <form className="space-y-4 font-sans">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-z-ink">Name *</label>
                  <input type="text" className="w-full border border-z-line rounded-xl px-4 py-3 bg-white focus:outline-none focus:border-z-violet focus:ring-1 focus:ring-z-violet" required />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-z-ink">Work Email *</label>
                  <input type="email" className="w-full border border-z-line rounded-xl px-4 py-3 bg-white focus:outline-none focus:border-z-violet focus:ring-1 focus:ring-z-violet" required />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-z-ink">Company *</label>
                  <input type="text" className="w-full border border-z-line rounded-xl px-4 py-3 bg-white focus:outline-none focus:border-z-violet focus:ring-1 focus:ring-z-violet" required />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-z-ink">Role *</label>
                  <input type="text" className="w-full border border-z-line rounded-xl px-4 py-3 bg-white focus:outline-none focus:border-z-violet focus:ring-1 focus:ring-z-violet" required />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-bold text-z-ink">Sector & Team Size</label>
                <input type="text" placeholder="e.g. Financial services, 200 employees" className="w-full border border-z-line rounded-xl px-4 py-3 bg-white focus:outline-none focus:border-z-violet focus:ring-1 focus:ring-z-violet" />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-bold text-z-ink">Message</label>
                <textarea rows={3} className="w-full border border-z-line rounded-xl px-4 py-3 bg-white focus:outline-none focus:border-z-violet focus:ring-1 focus:ring-z-violet resize-none"></textarea>
              </div>

              <div className="flex items-start gap-3 pt-2">
                <input type="checkbox" id="ai-consent" className="mt-1" required />
                <label htmlFor="ai-consent" className="text-xs text-z-ink-2">
                  I agree to receive communications regarding this inquiry and understand my data will be processed according to the Privacy Policy.
                </label>
              </div>

              <Button variant="conversion" className="w-full mt-6 py-4">Submit Inquiry</Button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};
