import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Button } from './ui/Button';
import { Search, ShieldCheck, Award, BookOpen } from 'lucide-react';

const headlineWords = ["Skills", "the", "world", "recognises."];
const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={sectionRef}
      className="relative mt-20 overflow-hidden flex flex-col items-center justify-between w-full min-h-[700px] lg:min-h-0 lg:aspect-[16/9] py-6 md:py-8 lg:py-10"
    >
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url("https://res.cloudinary.com/dyalnmjj5/image/upload/v1783691775/ChatGPT_Image_Jul_10_2026_07_54_29_PM_ntbbbo.png")',
          y: bgY,
          scale: bgScale,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col items-center text-center w-full h-full flex-1">

        {/* Top Text Section */}
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-sans font-bold text-[10px] md:text-[11px] lg:text-[12px] uppercase tracking-widest text-[#E33575] mb-2 block">
              Official VTCT Skills Partner in Bangladesh
            </span>
          </motion.div>

          <h1 className="text-3xl md:text-4xl lg:text-[40px] xl:text-[48px] leading-[1.1] font-display font-bold text-gray-900 max-w-3xl text-balance mb-4">
            {headlineWords.map((word, i) => (
              <motion.span
                key={word}
                className="inline-block mr-[0.3em] last:mr-0"
                initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.55, delay: 0.15 + i * 0.08, ease: easeOutExpo }}
              >
                {word}
              </motion.span>
            ))}
            <br className="hidden md:block"/>
            <motion.span
              className="text-[#6D32D1] relative inline-block"
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.6, delay: 0.55, ease: easeOutExpo }}
            >
              Careers Bangladesh deserves.
            </motion.span>
          </h1>

          <motion.p 
            className="text-base md:text-lg lg:text-lg text-gray-700 max-w-2xl mx-auto text-balance mb-6 font-sans leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Zenith International Skills Academy turns capable people into globally certified professionals — through UK-regulated VTCT qualifications delivered locally, in your language, on your schedule.
          </motion.p>

          <motion.div 
            className="flex flex-wrap items-center justify-center gap-3 w-full max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button variant="primary" className="rounded-full h-10 px-6 text-sm lg:h-11 lg:px-8 lg:text-base">Explore Courses</Button>
            <Button variant="secondary" className="rounded-full h-10 px-6 text-sm lg:h-11 lg:px-8 lg:text-base bg-white/80 backdrop-blur-sm hover:bg-white transition-colors">Corporate Training</Button>
            <Button variant="conversion" className="rounded-full h-10 px-6 text-sm lg:h-11 lg:px-8 lg:text-base">Enroll Now</Button>
          </motion.div>
        </div>

        {/* Spacer for the background guy and cards - flexes to fill space without pushing content off-screen */}
        <div className="flex-1 min-h-[150px] lg:min-h-[200px] w-full shrink-0" />

        {/* Bottom Section (Trust strip + Search) */}
        <div className="w-full flex flex-col items-center mt-auto">
          {/* Trust strip in a pill */}
          <motion.div 
            className="flex flex-wrap items-center justify-center gap-3 md:gap-6 lg:gap-8 text-xs lg:text-sm font-sans font-medium text-gray-700 mb-4 bg-white/80 backdrop-blur-md px-4 md:px-6 py-2 md:py-3 rounded-full border border-white/50 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 lg:w-5 lg:h-5 text-teal-600" />
              <span>UK-regulated awarding body</span>
            </div>
            <div className="hidden md:block text-gray-300">|</div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 lg:w-5 lg:h-5 text-gray-600" />
              <span>Internationally recognised certificates</span>
            </div>
            <div className="hidden md:block text-gray-300">|</div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 lg:w-5 lg:h-5 text-gray-600" />
              <span>Blended, practical learning</span>
            </div>
          </motion.div>

          {/* Search Bar */}
          <motion.div 
            className="w-full max-w-3xl relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="relative group flex items-center bg-white/90 backdrop-blur-md rounded-full p-1.5 lg:p-2 shadow-lg border border-white/50">
              <div className="pl-4 lg:pl-6 flex items-center pointer-events-none">
                <Search className="h-5 w-5 lg:h-6 lg:w-6 text-gray-400 group-focus-within:text-[#6D32D1] transition-colors" />
              </div>
              <input
                type="text"
                className="block w-full pl-3 pr-3 py-2 lg:py-3 bg-transparent outline-none transition-all text-base lg:text-lg font-sans placeholder:text-gray-400 text-gray-800"
                placeholder="Search courses, certifications and skills"
              />
              <Button variant="conversion" className="h-10 px-6 lg:h-12 lg:px-8 rounded-full text-sm lg:text-base shrink-0">Search</Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
