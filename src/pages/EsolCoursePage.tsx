import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { CheckCircle, Download, BookOpen, Clock, Users, ShieldCheck, ChevronDown, Award, ArrowLeft, GraduationCap, TrendingUp } from 'lucide-react';
import { useState } from 'react';

const curriculum = [
  { level: 'Entry 1', cefr: 'A1', glh: '70', indicative: '~5 weeks', focus: 'Everyday basics: greetings, simple questions, short personal writing.', tier: 'teal' as const },
  { level: 'Entry 2', cefr: 'A2', glh: '80', indicative: '~6 weeks', focus: 'Common phrases, short texts, simple letters and social exchanges.', tier: 'teal' as const },
  { level: 'Entry 3', cefr: 'B1', glh: '180', indicative: '~12 weeks', focus: 'Independent use: main points of clear speech, work-related texts, connected writing.', tier: 'violet' as const },
  { level: 'Level 1', cefr: 'B2', glh: '180', indicative: '~12 weeks', focus: 'Extended speech and articles; clear, detailed writing; fluent interaction.', tier: 'violet' as const },
  { level: 'Level 2', cefr: 'C1', glh: '250', indicative: '~17 weeks', focus: 'Complex texts, flexible academic/professional language, well-structured writing.', tier: 'magenta' as const },
  { level: 'Level 3', cefr: 'C2', glh: '280', indicative: '~19 weeks', focus: 'Mastery: near-native comprehension; precise, fluent, nuanced expression.', tier: 'gold' as const, isSeparate: false },
];

const youngLearners = { level: 'Young Learners', cefr: 'A1–A2', glh: '70 / 80', indicative: '~5–6 weeks', focus: 'The same four-skills model with age-appropriate content for children, taught alongside the main ladder as its own strand.', tier: 'teal' as const, isSeparate: true };

const levels = [...curriculum.map(l => ({ ...l, isSeparate: false })), youngLearners];

const tierStyles = {
  teal: {
    text: 'text-z-teal', chip: 'bg-z-teal/10 text-z-teal', bar: 'bg-z-teal',
    solid: 'bg-z-teal', border: 'border-z-teal',
    hover: 'group-hover:bg-z-teal group-hover:text-white group-hover:border-z-teal',
  },
  violet: {
    text: 'text-z-violet', chip: 'bg-z-violet/10 text-z-violet', bar: 'bg-z-violet',
    solid: 'bg-z-violet', border: 'border-z-violet',
    hover: 'group-hover:bg-z-violet group-hover:text-white group-hover:border-z-violet',
  },
  magenta: {
    text: 'text-z-magenta', chip: 'bg-z-magenta/10 text-z-magenta', bar: 'bg-z-magenta',
    solid: 'bg-z-magenta', border: 'border-z-magenta',
    hover: 'group-hover:bg-z-magenta group-hover:text-white group-hover:border-z-magenta',
  },
  gold: {
    text: 'text-z-gold', chip: 'bg-z-gold/10 text-z-gold', bar: 'bg-z-gold',
    solid: 'bg-z-gold', border: 'border-z-gold',
    hover: 'group-hover:bg-z-gold group-hover:text-white group-hover:border-z-gold',
  },
};

const faqs = [
  { q: "Which level should I start at?", a: "We help you choose the right entry level based on your current English; you can start anywhere on the ladder." },
  { q: "Is this recognised abroad?", a: "Yes — VTCT is a UK-regulated awarding organisation and its ESOL certificates are internationally recognised." },
  { q: "How are classes delivered?", a: "Blended: a mix of in-person and online sessions." },
  { q: "How long does it take?", a: "It depends on your level — see the ladder above (roughly 5–19 weeks per level at ~15 hrs/week)." },
  { q: "Is there a course for children?", a: "Yes — a dedicated Young Learners strand at A1–A2." },
  { q: "What English level do I need for a visa or university?", a: "Requirements vary; B2 commonly meets university and employer thresholds. Check your destination's specific requirement." },
];

const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const EsolCoursePage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedLevel, setSelectedLevel] = useState(0);
  const navigate = useNavigate();
  const activeLevel = levels[selectedLevel];
  const activeAccent = tierStyles[activeLevel.tier];
  const mainStepIndex = curriculum.findIndex(l => l.level === activeLevel.level);

  return (
    <main className="pt-20">
      {/* 1. Breadcrumb + Hero banner */}
      <section className="bg-z-bg py-16 lg:py-24 border-b border-z-line relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-z-violet/5 blur-[100px] pointer-events-none rounded-full" />
        <div className="absolute -left-24 bottom-0 w-72 h-72 bg-z-magenta/5 blur-[100px] pointer-events-none rounded-full" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            className="flex items-center gap-4 mb-8"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <button
              onClick={() => navigate(-1)}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white border border-z-line text-z-ink hover:text-z-violet hover:border-z-violet transition-colors focus:outline-none focus:ring-2 focus:ring-z-violet"
              aria-label="Go back"
            >
              <ArrowLeft size={18} />
            </button>
            <div className="flex items-center gap-2 text-sm font-sans font-medium text-z-muted">
              <Link to="/" className="hover:text-z-violet transition-colors">Home</Link>
              <span>/</span>
              <Link to="/#courses" className="hover:text-z-violet transition-colors">Courses</Link>
              <span>/</span>
              <span className="text-z-ink font-bold">ESOL International</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.span
                className="font-sans font-bold text-sm uppercase tracking-widest text-z-violet mb-4 flex items-center gap-2"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
              >
                <GraduationCap size={16} />
                VTCT (ITEC) • CEFR A1–C2
              </motion.span>
              <motion.h1
                className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-z-ink mb-6 text-balance leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Speak English the world understands.
              </motion.h1>
              <motion.p
                className="text-lg md:text-xl text-z-ink-2 font-sans mb-10 text-balance leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18 }}
              >
                An internationally recognised ESOL qualification — from your first words to full mastery — awarded through VTCT (ITEC) and assessed across all four skills.
              </motion.p>

              <motion.div
                className="flex flex-wrap items-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.26 }}
              >
                <Button variant="conversion">Enroll Now</Button>
                <Button variant="secondary" className="gap-2">
                  <Download size={18} />
                  Download syllabus
                </Button>
              </motion.div>
            </div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: easeOutExpo }}
            >
              <motion.div
                className="relative rounded-[2rem] overflow-hidden aspect-[4/3] border border-z-line shadow-xl"
                whileHover={{ rotate: 0.5, scale: 1.01 }}
                transition={{ duration: 0.4 }}
              >
                <div className="absolute inset-0 bg-z-violet mix-blend-color opacity-10 z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-z-ink/50 via-transparent to-transparent z-10" />
                <img
                  src="https://res.cloudinary.com/dyalnmjj5/image/upload/v1783694521/ChatGPT_Image_Jul_10_2026_08_41_38_PM_sirzth.png"
                  alt="Students studying English"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Floating chips */}
              <motion.div
                className="absolute -top-5 -right-5 bg-white/95 backdrop-blur-md border border-z-line shadow-lg rounded-2xl px-4 py-3 flex items-center gap-2 z-20"
                initial={{ opacity: 0, y: -10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6, type: "spring", stiffness: 200, damping: 14 }}
              >
                <ShieldCheck className="text-z-teal" size={20} />
                <span className="font-sans font-bold text-sm text-z-ink">VTCT (ITEC) Certified</span>
              </motion.div>

              <motion.div
                className="absolute -bottom-5 -left-5 bg-z-ink text-white shadow-lg rounded-2xl px-4 py-3 flex items-center gap-2 z-20"
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.75, type: "spring", stiffness: 200, damping: 14 }}
              >
                <TrendingUp className="text-z-gold" size={20} />
                <span className="font-sans font-bold text-sm">6 CEFR Levels, One Ladder</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Course overview */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span className="text-[16rem] font-display font-bold text-z-violet/[0.03] leading-none">Aa</span>
        </div>
        <motion.div
          className="max-w-4xl mx-auto px-6 text-center relative z-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="certified" className="mb-6">Awarded by VTCT (ITEC)</Badge>

          {/* Ladder preview dots */}
          <div className="flex items-center justify-center gap-1.5 mb-8">
            {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((lvl, i) => (
              <div key={lvl} className="flex items-center">
                <span className={`w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold font-sans ${i === 5 ? 'bg-z-gold text-white' : 'bg-z-violet/10 text-z-violet'}`}>
                  {lvl}
                </span>
                {i < 5 && <span className="w-4 h-px bg-z-line mx-0.5" />}
              </div>
            ))}
          </div>

          <p className="text-2xl md:text-3xl font-display text-z-ink leading-relaxed mb-10 text-balance">
            ESOL International is a CEFR-aligned English proficiency qualification delivered by Zenith and awarded through VTCT (ITEC), a UK-regulated awarding organisation.
          </p>
          <p className="text-lg text-z-ink-2 font-sans mb-10 text-balance">
            It ladders from Entry 1 (A1) to Level 3 (C2), with a dedicated Young Learners strand for children. Every certificate assesses Listening, Reading, Writing and Speaking — so your certificate reflects real, usable English that employers, universities and visa authorities trust.
          </p>
          <Button variant="primary">Enroll Now</Button>
        </motion.div>
      </section>

      <div className="border-t border-z-line" />

      {/* 3 & 4. Who should join & Learning outcomes */}
      <section className="py-24 bg-z-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <motion.div
                className="w-12 h-12 bg-z-violet/10 text-z-violet rounded-xl flex items-center justify-center mb-6"
                initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 220, damping: 14 }}
              >
                <Users size={24} />
              </motion.div>
              <h3 className="text-2xl font-display font-bold text-z-ink mb-6">Who should join</h3>
              <div className="space-y-3">
                {[
                  "Students strengthening their English alongside or after study.",
                  "Jobseekers and working professionals raising their earning power.",
                  "Overseas-employment and migration aspirants who need recognised English.",
                  "University applicants who need a recognised CEFR level (commonly B2+).",
                  "Young learners (dedicated A1–A2 strand with age-appropriate content)."
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="flex items-start gap-3 p-4 rounded-xl bg-white border border-z-line/60 hover:border-z-teal/40 hover:shadow-sm transition-all"
                  >
                    <CheckCircle className="text-z-teal shrink-0 mt-0.5" size={20} />
                    <span className="text-z-ink-2 font-sans font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <motion.div
                className="w-12 h-12 bg-z-magenta/10 text-z-magenta rounded-xl flex items-center justify-center mb-6"
                initial={{ opacity: 0, scale: 0.5, rotate: 20 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 220, damping: 14 }}
              >
                <BookOpen size={24} />
              </motion.div>
              <h3 className="text-2xl font-display font-bold text-z-ink mb-6">Learning outcomes</h3>
              <div className="space-y-3">
                {[
                  "Understand and communicate in English at your target CEFR level across all four skills.",
                  "Meet common university, employer and visa English thresholds (typically B2 and above).",
                  "Build the confidence to study, work and live in an English-speaking environment."
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="flex items-start gap-3 p-4 rounded-xl bg-white border border-z-line/60 hover:border-z-magenta/40 hover:shadow-sm transition-all"
                  >
                    <CheckCircle className="text-z-magenta shrink-0 mt-0.5" size={20} />
                    <span className="text-z-ink-2 font-sans font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 & 6. Number of classes, duration & curriculum — the CEFR level explorer */}
      <section className="py-24 bg-white border-y border-z-line overflow-hidden">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            className="max-w-3xl mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-z-violet/10 text-z-violet font-sans text-[13px] font-bold tracking-widest uppercase rounded-full mb-4">
              <TrendingUp size={14} />
              The Certification Ladder
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-z-ink mb-4">
              Number of classes, duration & curriculum
            </h2>
            <p className="text-lg text-z-ink-2 font-sans">
              Tap a level to explore it. Guided-learning hours (GLH) are from the awarding-body handbooks; indicative weeks assume ~15 hrs/week of blended study.
            </p>
          </motion.div>

          {/* Level selector medallions */}
          <div className="flex flex-wrap items-start justify-center gap-x-5 gap-y-8 md:gap-x-7 mb-12">
            {levels.map((lvl, idx) => {
              const accent = tierStyles[lvl.tier];
              const isActive = idx === selectedLevel;
              return (
                <motion.button
                  key={lvl.level}
                  onClick={() => setSelectedLevel(idx)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  whileTap={{ scale: 0.92 }}
                  className="flex flex-col items-center gap-2 group"
                >
                  <span
                    className={`relative w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center font-display font-bold text-sm md:text-base border-2 transition-all duration-300 ${
                      lvl.isSeparate ? 'border-dashed' : ''
                    } ${
                      isActive
                        ? `${accent.solid} text-white ${accent.border} shadow-lg scale-110`
                        : `bg-white ${accent.text} ${accent.border}/40 ${accent.hover} group-hover:scale-105`
                    }`}
                  >
                    {lvl.cefr}
                  </span>
                  <span className={`text-[11px] md:text-xs font-sans font-bold uppercase tracking-wide text-center leading-tight ${isActive ? 'text-z-ink' : 'text-z-muted'}`}>
                    {lvl.level}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Progress indicator for the main ladder */}
          {!activeLevel.isSeparate && (
            <div className="flex items-center gap-1.5 max-w-md mx-auto mb-6">
              {curriculum.map((_, idx) => (
                <div key={idx} className="flex-1 h-1.5 rounded-full bg-z-line overflow-hidden">
                  <motion.div
                    className={`h-full ${activeAccent.bar}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: idx <= mainStepIndex ? 1 : 0 }}
                    transition={{ duration: 0.4 }}
                    style={{ originX: 0 }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Detail panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedLevel}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: easeOutExpo }}
              className={`rounded-3xl border p-8 md:p-12 ${
                activeLevel.isSeparate ? 'border-dashed border-z-teal/40 bg-z-teal/5' : 'border-z-line bg-z-bg'
              }`}
            >
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className={`px-3 py-1 rounded-full text-xs font-bold font-sans ${activeAccent.chip}`}>
                  {activeLevel.cefr}
                </span>
                <span className="text-xs font-sans font-bold text-z-muted uppercase tracking-wider">
                  {activeLevel.isSeparate ? 'Separate strand' : `Step ${mainStepIndex + 1} of ${curriculum.length}`}
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-z-ink mb-4">{activeLevel.level}</h3>
              <p className="text-lg text-z-ink-2 font-sans leading-relaxed mb-8 max-w-2xl text-balance">
                {activeLevel.focus}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-z-line text-sm font-sans font-medium text-z-ink-2">
                  <Clock size={16} className={activeAccent.text} /> {activeLevel.indicative}
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-z-line text-sm font-sans font-medium text-z-ink-2">
                  {activeLevel.glh} GLH
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 7 & 8. Assessment & Certification */}
      <section className="py-24 bg-z-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >
              <Card className="bg-white border-z-line shadow-sm relative overflow-hidden h-full">
                <span className="absolute -top-4 -right-2 text-8xl font-display font-bold text-z-magenta/[0.05] select-none">01</span>
                <div className="w-12 h-12 bg-z-magenta/10 text-z-magenta rounded-xl flex items-center justify-center mb-6 relative">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="text-2xl font-display font-bold text-z-ink mb-4 relative">Assessment process</h3>
                <p className="text-lg text-z-ink-2 font-sans leading-relaxed relative">
                  All four skills must be passed. Listening, Reading and Writing are assessed by written exam. Speaking is a face-to-face practical, internally assessed and externally quality-assured by VTCT Skills — so your result is benchmarked to an international standard.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.12 }}
            >
              <Card className="bg-white border-z-line shadow-sm relative overflow-hidden h-full">
                <span className="absolute -top-4 -right-2 text-8xl font-display font-bold text-z-gold/[0.06] select-none">02</span>
                <div className="w-12 h-12 bg-z-gold/10 text-z-gold rounded-xl flex items-center justify-center mb-6 relative">
                  <Award size={24} />
                </div>
                <h3 className="text-2xl font-display font-bold text-z-ink mb-4 relative">Certification</h3>
                <p className="text-lg text-z-ink-2 font-sans leading-relaxed relative">
                  On successful completion, learners receive an internationally recognised VTCT (ITEC) ESOL International certificate at their CEFR level — a recognised proof of English that supports study, work and migration.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 9 & 10. Instructor & Student benefits */}
      <section className="py-24 bg-white border-y border-z-line">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-display font-bold text-z-ink mb-6">Instructor information</h2>
              <p className="text-lg text-z-ink-2 font-sans leading-relaxed mb-8">
                Zenith's ESOL classes are led by experienced, certified English instructors who teach in a blended format and prepare learners for every skill assessed.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[1, 2].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="flex flex-col items-center text-center p-5 rounded-2xl bg-z-bg hover:shadow-md transition-shadow"
                  >
                    <div className="w-20 h-20 rounded-full mb-4 overflow-hidden ring-4 ring-white shadow-md">
                      <img src={`https://i.pravatar.cc/150?img=${i + 10}`} alt="Instructor" className="w-full h-full object-cover" />
                    </div>
                    <span className="font-sans font-bold text-z-ink">Lead Instructor</span>
                    <span className="text-sm font-sans text-z-muted">CELTA Certified</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-display font-bold text-z-ink mb-8">Student benefits</h2>
              <div className="space-y-4 mb-10">
                {[
                  "An internationally recognised proof of English, benchmarked to CEFR.",
                  "Supports university applications and visa requirements (commonly B2+).",
                  "All four skills assessed — a certificate that reflects real ability.",
                  "Blended learning, taught in your language where helpful.",
                  "A ladder you can climb one level at a time.",
                  "A foundation that supports Zenith's other courses and overseas pathways."
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-z-bg/50 border border-z-line/50 hover:border-z-violet/30 transition-colors"
                  >
                    <CheckCircle className="text-z-violet shrink-0" size={24} />
                    <span className="text-z-ink font-sans font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
              <Button variant="conversion" className="w-full md:w-auto">Enroll Now</Button>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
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

      {/* 12. Enrollment CTA band */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto relative rounded-[40px] overflow-hidden">
          <div className="absolute inset-0 bg-z-ink z-0" />
          <div className="absolute inset-0 bg-gradient-to-br from-z-violet/60 to-z-magenta/40 z-0 mix-blend-overlay" />
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-z-magenta/40 rounded-full blur-[100px] z-0 animate-pulse" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-z-gold/30 rounded-full blur-[100px] z-0 animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] z-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]" />

          <motion.div
            className="relative z-10 py-20 md:py-28 px-6 text-center flex flex-col items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-8 text-white font-sans text-sm font-medium">
              <GraduationCap size={16} className="text-z-gold" />
              A1 to C2 — one ladder, one certificate
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 text-balance max-w-2xl">
              Ready to get certified in English?
            </h2>
            <p className="text-xl font-sans text-white/70 mb-10">
              Enroll today, or download the full syllabus to see every level.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button variant="conversion" className="bg-white text-z-ink hover:bg-z-bg px-8 py-4 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
                Enroll Now
              </Button>
              <Button variant="secondary" className="border-white/20 text-white hover:bg-white/10 hover:text-white hover:border-white/40 backdrop-blur-sm px-8 py-4">
                Download syllabus
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};
