import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { 
  ArrowLeft, ChevronDown, CheckCircle, ShieldAlert, TrendingDown, 
  TrendingUp, Scale, Lock, BarChart, Settings, Award, Factory, Users, PlayCircle,
  Database, CalendarCheck
} from 'lucide-react';
import { useState } from 'react';

const curriculum = [
  {
    day: '01',
    label: 'Day One',
    theme: "The Buyer's Legal Playbook",
    tagline: 'Decode the law before it decodes you',
    icon: <Scale className="w-6 h-6" />,
    accent: 'magenta' as const,
    points: [
      'Why your buyer is demanding this — the pressure behind the emails',
      'CSDDD, LkSG and ESPR decoded in plain, commercial terms',
      'The subcontractor liability trap (and how to step around it)',
      "Live drill: calculating a brand's real legal liability",
      'The "PO-clause tactic" — final payment contingent on suppliers delivering DPP data',
    ],
  },
  {
    day: '02',
    label: 'Day Two',
    theme: 'The Data & The Eco-Score',
    tagline: 'Turn factory data into a Grade-A product',
    icon: <BarChart className="w-6 h-6" />,
    accent: 'teal' as const,
    points: [
      'The PEFCR method — and why durability lowers your score',
      'Live eco-score demo: taking a t-shirt from Grade D to Grade A on your real data',
      "LCA bootcamp — calculating a garment's footprint by hand before trusting software",
    ],
  },
  {
    day: '03',
    label: 'Day Three',
    theme: 'The Tech Bridge & the Magnus Session',
    tagline: 'Connect, comply, and get certified',
    icon: <Database className="w-6 h-6" />,
    accent: 'violet' as const,
    points: [
      'Choosing platforms (TrusTrace, AWARE™, Carbonfact) without vendor lock-in',
      'API-linking your ERP (PrismERP, WFX, Sheba) to global portals',
      'Live sandbox + customs scan: "clear customs in Rotterdam, 2028"',
      '3–4 hour live masterclass with Magnus Hedenmark — plus certification',
    ],
  },
];

const curriculumAccents = {
  magenta: {
    text: 'text-z-magenta',
    bg: 'bg-z-magenta',
    soft: 'bg-z-magenta/10',
    borderHover: 'hover:border-z-magenta/40',
    shadow: 'shadow-z-magenta/20',
    ghost: 'text-z-magenta/[0.07]',
  },
  teal: {
    text: 'text-z-teal',
    bg: 'bg-z-teal',
    soft: 'bg-z-teal/10',
    borderHover: 'hover:border-z-teal/40',
    shadow: 'shadow-z-teal/20',
    ghost: 'text-z-teal/[0.07]',
  },
  violet: {
    text: 'text-z-violet',
    bg: 'bg-z-violet',
    soft: 'bg-z-violet/10',
    borderHover: 'hover:border-z-violet/40',
    shadow: 'shadow-z-violet/20',
    ghost: 'text-z-violet/[0.07]',
  },
};

const faqs = [
  { q: "Who is this for?", a: "Manufacturers and exporters — especially RMG — and their compliance, sustainability, export and IT teams." },
  { q: "When does the DPP become mandatory for textiles?", a: "A textile delegated act is expected around 2027, with a realistic compliance window around 2028–2029. Preparing now is the point." },
  { q: "Do we need to be technical?", a: "No. The masterclass starts from the law and business case, then builds the data and technical skills hands-on." },
  { q: "What if our upstream suppliers won't share data?", a: "Day 1 covers the \"PO-clause tactic\" for pushing data requirements up your supply chain." },
  { q: "What certificate do participants receive?", a: "The Hedenmark DPP Certification — a verifiable digital credential — plus the Implementation Workbook." },
  { q: "Can you deliver at our factory?", a: "Yes — the programme is designed to run on-site with your own data, or at a cohort venue." },
  { q: "How many people per cohort, and what does it cost?", a: "Cohorts are private and sized to your team; format and pricing are confirmed on request." },
];

export const DppCoursePage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const navigate = useNavigate();

  return (
    <main className="pt-20">
      {/* 1. Hero Banner */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-40 px-6 overflow-hidden bg-white">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-z-bg to-white" />
          <div className="absolute top-20 -left-40 w-[600px] h-[600px] bg-z-violet/5 rounded-full blur-[120px] mix-blend-multiply animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute top-40 -right-40 w-[600px] h-[600px] bg-z-magenta/5 rounded-full blur-[120px] mix-blend-multiply animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_10%,transparent_100%)]" />
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-4 mb-10 relative z-20">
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
              <span className="text-z-ink font-bold">DPP Masterclass</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-z-bg border border-z-line/50 mb-8 font-sans text-[13px] font-bold tracking-widest uppercase text-z-violet">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-z-violet opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-z-violet"></span>
                  </span>
                  Executive Masterclass · Enterprise
                </div>
                
                <h1 className="text-5xl md:text-6xl lg:text-[72px] leading-[1.05] font-display font-bold text-z-ink mb-8 tracking-tight text-balance">
                  The 2027 Trade Wall is coming. Be the factory Europe <span className="relative whitespace-nowrap">
                    <span className="relative z-10 text-white px-4 py-1">can't afford</span>
                    <span className="absolute inset-0 bg-z-magenta rounded-lg -rotate-2 scale-105 z-0 transition-transform hover:rotate-0 duration-300"></span>
                  </span> to drop.
                </h1>
                
                <p className="text-xl md:text-2xl text-z-ink-2 mb-10 max-w-2xl font-sans leading-relaxed text-balance">
                  A 3-day masterclass that turns Europe's Digital Product Passport from your biggest threat into your strongest sales pitch — led by European circular-economy authority Magnus Hedenmark.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <Button variant="conversion" className="w-full sm:w-auto h-14 px-8 text-lg rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgba(229,25,127,0.3)] transition-shadow" onClick={() => document.getElementById('inquiry-form')?.scrollIntoView({ behavior: 'smooth' })}>
                    Request Corporate Training
                  </Button>
                  <Button variant="secondary" className="w-full sm:w-auto h-14 px-8 text-lg rounded-full" onClick={() => document.getElementById('inquiry-form')?.scrollIntoView({ behavior: 'smooth' })}>
                    Book a consultation
                  </Button>
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-5 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="relative z-10"
              >
                <div className="relative aspect-[4/5] max-w-[400px] mx-auto lg:mx-0 lg:ml-auto rounded-3xl overflow-hidden shadow-2xl border border-white/50 bg-z-bg">
                  <img 
                    src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200" 
                    alt="Factory data compliance" 
                    className="absolute inset-0 w-full h-full object-cover opacity-90 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-z-ink/80 via-transparent to-transparent" />
                  
                  {/* Floating Elements overlay on image */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="backdrop-blur-md bg-white/10 border border-white/20 p-4 rounded-2xl flex items-center gap-4 text-white">
                      <div className="w-12 h-12 rounded-full bg-z-violet flex items-center justify-center shrink-0">
                        <ShieldAlert className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-display font-bold text-lg leading-tight">ESPR Compliant</div>
                        <div className="font-sans text-sm text-white/70">EU Regulations Ready</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative floating badges */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="absolute -left-12 top-20 backdrop-blur-xl bg-white/90 border border-z-line/50 p-4 rounded-2xl shadow-xl hidden md:flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-full bg-z-gold/10 flex items-center justify-center text-z-gold">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-z-ink">Certified</div>
                    <div className="font-sans text-xs text-z-muted">Hedenmark DPP</div>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="absolute -right-8 bottom-32 backdrop-blur-xl bg-white/90 border border-z-line/50 p-4 rounded-2xl shadow-xl hidden md:flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-full bg-z-teal/10 flex items-center justify-center text-z-teal">
                    <Factory className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-z-ink">On-site Delivery</div>
                    <div className="font-sans text-xs text-z-muted">At your facility</div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Course Overview */}
      <section className="py-20 bg-z-violet/10 border-b border-z-line">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-2xl md:text-3xl font-display text-z-ink leading-relaxed mb-6 text-balance">
            The EU's Digital Product Passport (DPP) will soon require every product entering Europe — textiles first — to carry a verifiable digital record of what it's made of, where it came from, and its footprint.
          </p>
          <p className="text-lg text-z-ink-2 font-sans text-balance max-w-3xl mx-auto">
            Around half of Bangladesh's RMG exports go to the EU. This hands-on, factory-floor masterclass takes your team from "audit fatigue" to "DPP-ready" in three days — and certifies them to European standards.
          </p>
        </div>
      </section>

      {/* 3 & 4. Why it matters & ESPR compliance overview */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-z-violet/5 rounded-full blur-[100px] -z-10 translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-z-magenta/5 rounded-full blur-[80px] -z-10 -translate-x-1/3 translate-y-1/3" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <div>
              <div className="mb-12">
                <span className="inline-block px-3 py-1 bg-z-magenta/10 text-z-magenta font-sans text-[13px] font-bold tracking-widest uppercase rounded-full mb-4">
                  The Context
                </span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-z-ink tracking-tight">
                  Why Digital Product Passport matters
                </h2>
              </div>
              
              <div className="space-y-6">
                {[
                  { title: "The old model is being outlawed.", desc: "\"Buy → Use → Dump\" is ending; regulators now want every product tracked from raw material to recycling — and they are writing it into law." },
                  { title: "Half your market is rewriting its rules.", desc: "Around 50% of Bangladesh's RMG exports (roughly $19.7B of $39.35B in FY2024–25) go to the EU — at the exact moment the LDC tariff cushion begins to phase out (Nov 2026)." },
                  { title: "The real risk isn't a ban — it's quiet marginalisation.", desc: "Buyers facing their own legal exposure will simply move volume to suppliers who can hand over clean digital data (Vietnam, Turkey, India). Factories that can't are slowly squeezed out." },
                  { title: "Your data becomes the brand's best marketing.", desc: "When shoppers can verify origin, fairness, durability and recyclability in seconds, transparency becomes the product — and verified goods win the shelf." }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="group flex gap-6 p-6 rounded-[24px] bg-white border border-z-line/50 hover:border-z-magenta/30 hover:shadow-lg hover:shadow-z-magenta/5 transition-all duration-300 relative overflow-hidden"
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-z-magenta/20 group-hover:bg-z-magenta transition-colors duration-300" />
                    <div className="w-12 h-12 rounded-full bg-z-magenta/10 flex items-center justify-center shrink-0 text-z-magenta font-display font-bold text-lg">
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-bold text-z-ink mb-2">{item.title}</h3>
                      <p className="text-z-ink-2 font-sans leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-12">
                <span className="inline-block px-3 py-1 bg-z-violet/10 text-z-violet font-sans text-[13px] font-bold tracking-widest uppercase rounded-full mb-4">
                  The Regulation
                </span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-z-ink tracking-tight">
                  EU ESPR compliance overview
                </h2>
              </div>
              
              <div className="grid gap-6 relative">
                <div className="absolute left-8 top-10 bottom-10 w-0.5 bg-gradient-to-b from-z-violet/50 via-z-violet/20 to-transparent hidden md:block" />
                
                {[
                  { icon: <Scale className="w-5 h-5" />, title: "ESPR is now law.", desc: "The Ecodesign for Sustainable Products Regulation became EU law in July 2024; the Digital Product Passport is its enforcement tool, and textiles are a top-priority group." },
                  { icon: <CalendarCheck className="w-5 h-5" />, title: "The textile timeline.", desc: "A textile-specific delegated act is expected around 2027, with a realistic mandatory compliance window around 2028–2029. The EU battery passport is the first mandatory DPP (Feb 2027)." },
                  { icon: <ShieldAlert className="w-5 h-5" />, title: "Liability flows down to you.", desc: "Under the EU's CSDDD and Germany's LkSG, brands face fines (up to 3% of global turnover) and legal liability for failures anywhere in their supply chain — including your factory and your subcontractors." },
                  { icon: <Database className="w-5 h-5" />, title: "It's a whole data spine.", desc: "A DPP is built from a framework of up to ~125 data attributes across 9 domains — identity, materials, substances, supply-chain operators, footprint, durability, repair, end-of-life and compliance — delivered via QR/NFC and increasingly secured on tamper-evident (blockchain) ledgers." }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="flex gap-6 md:pl-24 relative"
                  >
                    <div className="absolute left-0 top-0 w-16 h-16 rounded-2xl bg-z-violet text-white flex items-center justify-center shrink-0 shadow-lg shadow-z-violet/20 hidden md:flex z-10">
                      {item.icon}
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-z-violet text-white flex items-center justify-center shrink-0 shadow-lg shadow-z-violet/20 md:hidden mb-4">
                      {item.icon}
                    </div>
                    <div className="bg-z-bg p-6 rounded-[24px] border border-z-line/50 hover:border-z-violet/30 transition-colors w-full">
                      <h3 className="text-xl font-display font-bold text-z-ink mb-2">{item.title}</h3>
                      <p className="text-z-ink-2 font-sans leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 & 6. Business Benefits & Learning Outcomes */}
      <section className="py-24 bg-white border-y border-z-line">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="bg-z-bg shadow-none border-none">
              <h3 className="text-2xl font-display font-bold text-z-ink mb-8 flex items-center gap-3">
                <TrendingUp className="text-z-teal w-6 h-6" />
                Business benefits
              </h3>
              <ul className="space-y-4">
                {[
                  "Longer contracts and premium orders from buyers who need data-ready suppliers.",
                  "Pricing power that comes from verified, audit-ready data.",
                  "Become the \"safe harbour\" brands trust — and protect the EU order base your business depends on.",
                  "Readiness that extends beyond garments: footwear, leather, electronics, batteries, pharma, agri-food, furniture, toys, tyres, steel, construction and cosmetics all face the same wave."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="text-z-teal shrink-0 mt-1" size={18} />
                    <span className="text-z-ink-2 font-sans">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="bg-z-bg shadow-none border-none">
              <h3 className="text-2xl font-display font-bold text-z-ink mb-8 flex items-center gap-3">
                <Settings className="text-z-gold w-6 h-6" />
                Learning outcomes
              </h3>
              <ul className="space-y-4">
                {[
                  "Decode CSDDD, LkSG and ESPR in plain, commercial terms.",
                  "Calculate a product's eco-score / life-cycle assessment (LCA) from real factory data.",
                  "Connect factory ERP data to EU portals and build a compliant DPP.",
                  "Use the \"PO-clause tactic\" to push data requirements up your own supply chain."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="text-z-gold shrink-0 mt-1" size={18} />
                    <span className="text-z-ink-2 font-sans">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* 7 & 8. Course Curriculum & Delivery Format */}
      <section className="py-24 bg-z-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            
            <div className="lg:col-span-2">
              <span className="inline-block px-3 py-1 bg-z-violet/10 text-z-violet font-sans text-[13px] font-bold tracking-widest uppercase rounded-full mb-4">
                The Journey
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-z-ink mb-4">
                Course curriculum
              </h2>
              <p className="text-z-ink-2 font-sans mb-12 max-w-xl">
                Three days. Three battles. From decoding the law, to mastering your data, to going live on the tech that keeps you in the EU market.
              </p>

              <div className="relative">
                {/* Timeline spine */}
                <div className="absolute left-7 md:left-9 top-4 bottom-4 w-px bg-gradient-to-b from-z-magenta via-z-teal to-z-violet opacity-30 hidden sm:block" />

                <div className="space-y-8">
                  {curriculum.map((item, idx) => {
                    const a = curriculumAccents[item.accent];
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.6, delay: idx * 0.15, ease: 'easeOut' }}
                        className="relative sm:pl-24 md:pl-28"
                      >
                        {/* Timeline node */}
                        <div className={`absolute left-0 top-6 w-14 h-14 md:w-[72px] md:h-[72px] rounded-2xl ${a.bg} text-white hidden sm:flex flex-col items-center justify-center shadow-lg ${a.shadow} rotate-3 hover:rotate-0 transition-transform duration-300 z-10`}>
                          <span className="font-sans text-[9px] font-bold uppercase tracking-widest opacity-70 leading-none">Day</span>
                          <span className="font-display font-bold text-2xl md:text-3xl leading-none">{item.day}</span>
                        </div>

                        {/* Card */}
                        <div className={`group relative bg-white rounded-[28px] border border-z-line/60 ${a.borderHover} p-7 md:p-9 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}>
                          {/* Ghost day number */}
                          <span className={`absolute -top-6 -right-2 font-display font-bold text-[140px] leading-none ${a.ghost} select-none pointer-events-none`}>
                            {item.day}
                          </span>

                          <div className="relative">
                            <div className="flex flex-wrap items-center gap-3 mb-4">
                              {/* Mobile day chip */}
                              <span className={`sm:hidden inline-flex items-center gap-2 px-3 py-1 rounded-full ${a.bg} text-white font-sans text-xs font-bold uppercase tracking-widest`}>
                                Day {item.day}
                              </span>
                              <span className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${a.soft} ${a.text}`}>
                                {item.icon}
                              </span>
                              <span className={`font-sans text-xs font-bold uppercase tracking-widest ${a.text}`}>
                                {item.tagline}
                              </span>
                            </div>

                            <h3 className="text-2xl md:text-3xl font-display font-bold text-z-ink mb-6">
                              {item.theme}
                            </h3>

                            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                              {item.points.map((point, i) => (
                                <li key={i} className="flex items-start gap-3">
                                  <span className={`mt-[7px] w-2 h-2 rounded-full ${a.bg} shrink-0`} />
                                  <span className="text-z-ink-2 font-sans text-[15px] leading-relaxed">{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Finish line */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="relative sm:pl-24 md:pl-28 mt-8"
                >
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-14 h-14 md:w-[72px] md:h-[72px] rounded-full bg-z-gold/15 border-2 border-dashed border-z-gold/50 hidden sm:flex items-center justify-center z-10">
                    <Award className="w-6 h-6 text-z-gold" />
                  </div>
                  <div className="flex items-center gap-4 bg-gradient-to-r from-z-gold/10 to-transparent rounded-[28px] border border-z-gold/20 p-6 md:p-7">
                    <Award className="w-6 h-6 text-z-gold sm:hidden shrink-0" />
                    <p className="font-sans text-z-ink">
                      <strong className="font-display font-bold">You leave certified.</strong>{' '}
                      <span className="text-z-ink-2">The Hedenmark DPP Certification + Implementation Workbook, in hand by end of Day 3.</span>
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="lg:col-span-1 space-y-12">
              <div>
                <h3 className="text-2xl font-display font-bold text-z-ink mb-6 flex items-center gap-3">
                  <Factory className="text-z-violet w-6 h-6" />
                  Delivery format
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-z-violet shrink-0" />
                    <span className="text-z-ink-2 font-sans">Three days, hands-on and in-person — at your factory or a cohort venue.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-z-violet shrink-0" />
                    <span className="text-z-ink-2 font-sans">Days 1–2 are led by Bangladesh-based expert instructors, in local context and language, working with your own factory data.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-z-violet shrink-0" />
                    <span className="text-z-ink-2 font-sans">Day 3 is a live 3–4 hour masterclass with Magnus Hedenmark, a European circular-economy authority — including the certification.</span>
                  </li>
                </ul>
                <p className="mt-6 text-sm italic text-z-muted">[Cohort dates, venue/format and package pricing to be confirmed.]</p>
              </div>

              <div>
                <h3 className="text-2xl font-display font-bold text-z-ink mb-6 flex items-center gap-3">
                  <Users className="text-z-magenta w-6 h-6" />
                  Target audience
                </h3>
                <ul className="space-y-3">
                  {[
                    "RMG and manufacturing owners and senior leaders.",
                    "Export, merchandising and buyer-facing teams.",
                    "Compliance, sustainability and ESG teams.",
                    "Production, quality and IT / ERP teams responsible for data.",
                    "Leaders across footwear, leather, electronics, batteries, pharma, agri-food and other export sectors preparing for ESPR."
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-2 w-1.5 h-1.5 rounded-full bg-z-magenta shrink-0" />
                      <span className="text-z-ink-2 font-sans text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 11 & 12. Instructor & Certification */}
      <section className="py-24 bg-white border-y border-z-line">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Instructor */}
            <div>
              <div className="bg-z-bg rounded-3xl p-8 border border-z-line relative overflow-hidden h-full">
                <div className="absolute top-0 right-0 w-32 h-32 bg-z-gold/10 blur-[40px] rounded-full pointer-events-none" />
                <Badge variant="enterprise" className="mb-6 bg-z-gold/20 border-z-gold/30 text-z-ink font-bold">LEAD AUTHORITY — MAGNUS HEDENMARK</Badge>
                
                <h3 className="text-3xl font-display font-bold text-z-ink mb-2">Magnus Hedenmark</h3>
                <p className="text-z-ink-2 font-sans font-medium mb-8">Ecotoxicologist · Sustainability strategist · European circular-economy authority</p>
                
                <div className="space-y-4 mb-8 text-sm font-sans text-z-ink-2">
                  <p className="font-bold text-z-ink">Credentials:</p>
                  <ul className="space-y-3 list-disc pl-5">
                    <li>Designed the sustainable procurement and chemical-phase-out rules for Scandic Hotels across a vast supply network.</li>
                    <li>Founder of the consultancy re:profit AB, advising multinationals, sports federations and public bodies on circular supply chains.</li>
                    <li>Chairman of Ingenjörer för Miljön (Swedish Engineers for the Environment) and the Nordic Bioplastics Association.</li>
                    <li>Specialist in the 90%+ of environmental impact hidden deep in vendor networks — exactly where DPP compliance lives.</li>
                  </ul>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-z-line shadow-sm">
                  <h4 className="font-bold font-sans text-z-ink mb-2">Why it matters</h4>
                  <p className="text-sm font-sans text-z-ink-2">
                    When a recognised European environmental authority certifies your team, brands read it as one thing: robust, verified and low-risk — independent, Western validation that paper audits can't buy.
                  </p>
                </div>
              </div>
            </div>

            {/* Certification */}
            <div>
              <h2 className="text-3xl font-display font-bold text-z-ink mb-8 flex items-center gap-3">
                <Award className="text-z-violet w-8 h-8" />
                Certification
              </h2>
              <ul className="space-y-6 mb-12">
                <li className="flex gap-4">
                  <div className="mt-1 flex-shrink-0 text-z-violet">
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <strong className="text-z-ink font-sans font-bold block mb-1">The Hedenmark DPP Certification.</strong> 
                    <span className="text-z-ink-2 font-sans">A verifiable digital credential bearing Magnus Hedenmark's signature, proving your team meets EU reporting standards.</span>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="mt-1 flex-shrink-0 text-z-violet">
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <strong className="text-z-ink font-sans font-bold block mb-1">The Implementation Workbook.</strong> 
                    <span className="text-z-ink-2 font-sans">Ready-to-use PO clauses, supplier-data scripts, an API cheat-sheet and a subcontractor SOP.</span>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="mt-1 flex-shrink-0 text-z-violet">
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <strong className="text-z-ink font-sans font-bold block mb-1">The Buyer Signal.</strong> 
                    <span className="text-z-ink-2 font-sans">Your certified status can be shared with leading global brands as proof you're DPP-ready.</span>
                  </div>
                </li>
              </ul>
              
              <div className="bg-z-violet/5 p-6 rounded-2xl border border-z-violet/20">
                <h3 className="font-display font-bold text-z-ink mb-3">Corporate training model</h3>
                <p className="text-z-ink-2 font-sans text-sm">
                  Delivered as private, per-factory or per-team cohorts, tailored to your product categories and your buyers. Format (on-site vs venue), cohort size and pricing are confirmed on request.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 13. FAQ */}
      <section className="py-24 bg-z-bg">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-z-ink mb-12 text-center">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-z-line rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button 
                  className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                >
                  <span className="font-sans font-bold text-z-ink text-lg pr-4">{faq.q}</span>
                  <ChevronDown 
                    className={`shrink-0 text-z-muted transition-transform duration-300 ${openFaq === idx ? 'rotate-180' : ''}`} 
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
                      <div className="px-6 pb-6 text-z-ink-2 font-sans leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Corporate Inquiry Form & CTA */}
      <section className="py-24 bg-z-bg relative overflow-hidden border-t border-z-line">
        <div className="absolute inset-0 bg-gradient-to-r from-z-violet/5 to-z-magenta/5 z-0" />
        <div className="max-w-6xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <span className="font-sans font-bold text-sm uppercase tracking-widest text-z-magenta mb-4 block">
              Corporate Inquiry
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-z-ink mb-6 text-balance">
              Prepare your factory before the wall goes up.
            </h2>
            <p className="text-xl text-z-ink-2 font-sans mb-10 text-balance">
              Tell us about your team and your buyers, and we'll design a private DPP cohort for you.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <Button variant="conversion">Request Corporate Training</Button>
              <Button variant="secondary">Book a consultation</Button>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xl border border-z-line">
            <h3 className="text-2xl font-display font-bold text-z-ink mb-6">Inquiry Form</h3>
            <form className="space-y-4 font-sans">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-z-ink">Name *</label>
                  <input type="text" className="w-full border border-z-line rounded-xl px-4 py-3 focus:outline-none focus:border-z-violet focus:ring-1 focus:ring-z-violet" required />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-z-ink">Work Email *</label>
                  <input type="email" className="w-full border border-z-line rounded-xl px-4 py-3 focus:outline-none focus:border-z-violet focus:ring-1 focus:ring-z-violet" required />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-z-ink">Company *</label>
                  <input type="text" className="w-full border border-z-line rounded-xl px-4 py-3 focus:outline-none focus:border-z-violet focus:ring-1 focus:ring-z-violet" required />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-z-ink">Role *</label>
                  <input type="text" className="w-full border border-z-line rounded-xl px-4 py-3 focus:outline-none focus:border-z-violet focus:ring-1 focus:ring-z-violet" required />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-bold text-z-ink">Product Categories / Buyers</label>
                <input type="text" placeholder="e.g. Denim / H&M, Zara" className="w-full border border-z-line rounded-xl px-4 py-3 focus:outline-none focus:border-z-violet focus:ring-1 focus:ring-z-violet" />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-bold text-z-ink">Message</label>
                <textarea rows={3} className="w-full border border-z-line rounded-xl px-4 py-3 focus:outline-none focus:border-z-violet focus:ring-1 focus:ring-z-violet resize-none"></textarea>
              </div>

              <div className="flex items-start gap-3 pt-2">
                <input type="checkbox" id="consent" className="mt-1" required />
                <label htmlFor="consent" className="text-xs text-z-ink-2">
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
