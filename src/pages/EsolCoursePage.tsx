import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { CheckCircle, Download, BookOpen, Clock, Users, ShieldCheck, ChevronDown, Award, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

const curriculum = [
  { level: 'Entry 1', cefr: 'A1', glh: '70', indicative: '~5 weeks', focus: 'Everyday basics: greetings, simple questions, short personal writing.' },
  { level: 'Entry 2', cefr: 'A2', glh: '80', indicative: '~6 weeks', focus: 'Common phrases, short texts, simple letters and social exchanges.' },
  { level: 'Entry 3', cefr: 'B1', glh: '180', indicative: '~12 weeks', focus: 'Independent use: main points of clear speech, work-related texts, connected writing.' },
  { level: 'Level 1', cefr: 'B2', glh: '180', indicative: '~12 weeks', focus: 'Extended speech and articles; clear, detailed writing; fluent interaction.' },
  { level: 'Level 2', cefr: 'C1', glh: '250', indicative: '~17 weeks', focus: 'Complex texts, flexible academic/professional language, well-structured writing.' },
  { level: 'Level 3', cefr: 'C2', glh: '280', indicative: '~19 weeks', focus: 'Mastery: near-native comprehension; precise, fluent, nuanced expression.' },
  { level: 'Young Learners', cefr: 'A1–A2', glh: '70 / 80', indicative: '~5–6 weeks', focus: 'The same four-skills model with age-appropriate content for children.' },
];

const faqs = [
  { q: "Which level should I start at?", a: "We help you choose the right entry level based on your current English; you can start anywhere on the ladder." },
  { q: "Is this recognised abroad?", a: "Yes — VTCT is a UK-regulated awarding organisation and its ESOL certificates are internationally recognised." },
  { q: "How are classes delivered?", a: "Blended: a mix of in-person and online sessions." },
  { q: "How long does it take?", a: "It depends on your level — see the ladder above (roughly 5–19 weeks per level at ~15 hrs/week)." },
  { q: "Is there a course for children?", a: "Yes — a dedicated Young Learners strand at A1–A2." },
  { q: "What English level do I need for a visa or university?", a: "Requirements vary; B2 commonly meets university and employer thresholds. Check your destination's specific requirement." },
];

export const EsolCoursePage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const navigate = useNavigate();

  return (
    <main className="pt-20">
      {/* 1. Breadcrumb + Hero banner */}
      <section className="bg-z-bg py-16 lg:py-24 border-b border-z-line relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-z-violet/5 blur-[100px] pointer-events-none rounded-full" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex items-center gap-4 mb-8">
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
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="font-sans font-bold text-sm uppercase tracking-widest text-z-violet mb-4 block">
                VTCT (ITEC) • CEFR A1–C2
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-z-ink mb-6 text-balance leading-tight">
                Speak English the world understands.
              </h1>
              <p className="text-lg md:text-xl text-z-ink-2 font-sans mb-10 text-balance leading-relaxed">
                An internationally recognised ESOL qualification — from your first words to full mastery — awarded through VTCT (ITEC) and assessed across all four skills.
              </p>
              
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="conversion">Enroll Now</Button>
                <Button variant="secondary" className="gap-2">
                  <Download size={18} />
                  Download syllabus
                </Button>
              </div>
            </div>
            
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] border border-z-line shadow-xl">
              <div className="absolute inset-0 bg-z-violet mix-blend-color opacity-20 z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=1200" 
                alt="Students studying English" 
                className="w-full h-full object-cover grayscale"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Course overview */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Badge variant="certified" className="mb-6">Awarded by VTCT (ITEC)</Badge>
          <p className="text-2xl md:text-3xl font-display text-z-ink leading-relaxed mb-10 text-balance">
            ESOL International is a CEFR-aligned English proficiency qualification delivered by Zenith and awarded through VTCT (ITEC), a UK-regulated awarding organisation. 
          </p>
          <p className="text-lg text-z-ink-2 font-sans mb-10 text-balance">
            It ladders from Entry 1 (A1) to Level 3 (C2), with a dedicated Young Learners strand for children. Every certificate assesses Listening, Reading, Writing and Speaking — so your certificate reflects real, usable English that employers, universities and visa authorities trust.
          </p>
          <Button variant="primary">Enroll Now</Button>
        </div>
      </section>

      <div className="border-t border-z-line" />

      {/* 3 & 4. Who should join & Learning outcomes */}
      <section className="py-24 bg-z-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <div className="w-12 h-12 bg-z-violet/10 text-z-violet rounded-xl flex items-center justify-center mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-2xl font-display font-bold text-z-ink mb-6">Who should join</h3>
              <ul className="space-y-4">
                {[
                  "Students strengthening their English alongside or after study.",
                  "Jobseekers and working professionals raising their earning power.",
                  "Overseas-employment and migration aspirants who need recognised English.",
                  "University applicants who need a recognised CEFR level (commonly B2+).",
                  "Young learners (dedicated A1–A2 strand with age-appropriate content)."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="text-z-teal shrink-0 mt-1" size={20} />
                    <span className="text-z-ink-2 font-sans font-medium text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <div className="w-12 h-12 bg-z-magenta/10 text-z-magenta rounded-xl flex items-center justify-center mb-6">
                <BookOpen size={24} />
              </div>
              <h3 className="text-2xl font-display font-bold text-z-ink mb-6">Learning outcomes</h3>
              <ul className="space-y-4">
                {[
                  "Understand and communicate in English at your target CEFR level across all four skills.",
                  "Meet common university, employer and visa English thresholds (typically B2 and above).",
                  "Build the confidence to study, work and live in an English-speaking environment."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="text-z-magenta shrink-0 mt-1" size={20} />
                    <span className="text-z-ink-2 font-sans font-medium text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5 & 6. Number of classes, duration & curriculum */}
      <section className="py-24 bg-white border-y border-z-line">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-z-ink mb-4">
              Number of classes, duration & curriculum
            </h2>
            <p className="text-lg text-z-ink-2 font-sans">
              Present as a single ladder. Guided-learning hours (GLH) are from the awarding-body handbooks; indicative weeks assume ~15 hrs/week of blended study.
            </p>
          </div>

          <div className="overflow-x-auto pb-4">
            <table className="w-full text-left font-sans min-w-[800px] border-collapse">
              <thead>
                <tr className="bg-z-violet text-white">
                  <th className="p-4 font-bold rounded-tl-xl w-32">Level</th>
                  <th className="p-4 font-bold w-24">CEFR</th>
                  <th className="p-4 font-bold w-24">GLH</th>
                  <th className="p-4 font-bold w-32">Indicative</th>
                  <th className="p-4 font-bold rounded-tr-xl">Focus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-z-line">
                {curriculum.map((row, idx) => (
                  <tr key={idx} className="hover:bg-z-bg transition-colors">
                    <td className="p-4 font-semibold text-z-ink">{row.level}</td>
                    <td className="p-4 font-medium text-z-muted">{row.cefr}</td>
                    <td className="p-4 text-z-ink-2">{row.glh}</td>
                    <td className="p-4 text-z-ink-2">{row.indicative}</td>
                    <td className="p-4 text-z-ink-2 leading-relaxed">{row.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7 & 8. Assessment & Certification */}
      <section className="py-24 bg-z-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="bg-white border-z-line shadow-sm">
              <div className="w-12 h-12 bg-z-magenta/10 text-z-magenta rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-2xl font-display font-bold text-z-ink mb-4">Assessment process</h3>
              <p className="text-lg text-z-ink-2 font-sans leading-relaxed">
                All four skills must be passed. Listening, Reading and Writing are assessed by written exam. Speaking is a face-to-face practical, internally assessed and externally quality-assured by VTCT Skills — so your result is benchmarked to an international standard.
              </p>
            </Card>

            <Card className="bg-white border-z-line shadow-sm">
              <div className="w-12 h-12 bg-z-gold/10 text-z-gold rounded-xl flex items-center justify-center mb-6">
                <Award size={24} />
              </div>
              <h3 className="text-2xl font-display font-bold text-z-ink mb-4">Certification</h3>
              <p className="text-lg text-z-ink-2 font-sans leading-relaxed">
                On successful completion, learners receive an internationally recognised VTCT (ITEC) ESOL International certificate at their CEFR level — a recognised proof of English that supports study, work and migration.
              </p>
            </Card>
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
              
              {/* Instructor placeholders */}
              <div className="grid grid-cols-2 gap-4">
                {[1, 2].map((i) => (
                  <div key={i} className="flex flex-col items-center text-center p-4 rounded-2xl bg-z-bg">
                    <div className="w-20 h-20 rounded-full bg-z-line mb-4 overflow-hidden grayscale opacity-70">
                      <img src={`https://i.pravatar.cc/150?img=${i + 10}`} alt="Instructor" />
                    </div>
                    <span className="font-sans font-bold text-z-ink">Lead Instructor</span>
                    <span className="text-sm font-sans text-z-muted">CELTA Certified</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-display font-bold text-z-ink mb-8">Student benefits</h2>
              <ul className="space-y-5 mb-10">
                {[
                  "An internationally recognised proof of English, benchmarked to CEFR.",
                  "Supports university applications and visa requirements (commonly B2+).",
                  "All four skills assessed — a certificate that reflects real ability.",
                  "Blended learning, taught in your language where helpful.",
                  "A ladder you can climb one level at a time.",
                  "A foundation that supports Zenith's other courses and overseas pathways."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 p-4 rounded-xl bg-z-bg/50 border border-z-line/50">
                    <CheckCircle className="text-z-violet shrink-0" size={24} />
                    <span className="text-z-ink font-sans font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="conversion" className="w-full md:w-auto">Enroll Now</Button>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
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

      {/* 12. Enrollment CTA band */}
      <section className="relative py-24 overflow-hidden border-t border-z-line">
        <div className="absolute inset-0 bg-gradient-to-r from-z-violet/10 to-z-magenta/10 z-0" />
        
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-z-ink mb-4 text-balance">
            Ready to get certified in English?
          </h2>
          <p className="text-xl font-sans text-z-ink-2 mb-10">
            Enroll today, or download the full syllabus to see every level.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="conversion" className="px-8 py-4">Enroll Now</Button>
            <Button variant="secondary" className="px-8 py-4 bg-white">Download syllabus</Button>
          </div>
        </div>
      </section>
    </main>
  );
};
