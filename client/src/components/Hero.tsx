import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

export function Hero() {
  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-20 relative z-10 container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <span className="font-mono text-primary text-lg mb-4 block">Hi, my name is</span>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 font-display tracking-tight">
          Govind Pillai.
        </h1>
        <h2 className="text-4xl md:text-6xl font-bold text-slate-400 mb-6 font-display">
          I build intelligent <span className="text-gradient">AI solutions.</span>
        </h2>
        
        <div className="text-xl md:text-2xl text-slate-400 mb-8 max-w-2xl h-8">
          <Typewriter
            words={['Data Scientist', 'ML Engineer', 'AI Enthusiast', 'Problem Solver']}
            loop={0}
            cursor
            cursorStyle='_'
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1000}
          />
        </div>

        <p className="text-slate-400 max-w-xl mb-10 text-lg leading-relaxed">
          Specializing in building exceptional machine learning models and data-driven applications. 
          Currently focused on creating scalable AI-driven solutions that solve real-world problems.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <button 
            onClick={() => handleScroll('projects')}
            className="px-8 py-4 bg-transparent border border-primary text-primary hover:bg-primary/10 font-mono rounded transition-all duration-300"
          >
            Check out my work!
          </button>
          
          <div className="flex items-center gap-6 sm:ml-6">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary hover:-translate-y-1 transition-all">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary hover:-translate-y-1 transition-all">
              <Linkedin size={24} />
            </a>
            <a href="mailto:pillaigovind02@gmail.com" className="text-slate-400 hover:text-primary hover:-translate-y-1 transition-all">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block"
      >
        <ArrowDown className="text-primary opacity-50" size={32} />
      </motion.div>
    </section>
  );
}
