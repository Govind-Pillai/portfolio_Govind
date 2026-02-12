import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { MLPipeline } from "@/components/MLPipeline";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ParticleBackground } from "@/components/ParticleBackground";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-[#0a192f] min-h-screen text-slate-300 overflow-x-hidden selection:bg-primary/30 selection:text-white">
      <ParticleBackground />
      <Navigation />
      
      <main className="flex flex-col gap-0 md:gap-12">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <MLPipeline />
        <Contact />
      </main>

      <Footer />
      
      {/* Social Sidebar (Desktop Only) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="fixed left-6 bottom-0 hidden lg:block z-50 w-10"
      >
        <div className="flex flex-col items-center gap-6 after:block after:w-[1px] after:h-24 after:bg-slate-400 after:mx-auto">
          {/* Icons handled in Hero mostly, but this is a nice side touch */}
        </div>
      </motion.div>

      {/* Email Sidebar (Desktop Only) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="fixed right-6 bottom-0 hidden lg:block z-50 w-10"
      >
        <div className="flex flex-col items-center gap-6 after:block after:w-[1px] after:h-24 after:bg-slate-400 after:mx-auto">
          <a 
            href="mailto:pillaigovind02@gmail.com" 
            className="text-slate-400 hover:text-primary hover:-translate-y-1 transition-all font-mono text-xs tracking-widest vertical-rl"
            style={{ writingMode: 'vertical-rl' }}
          >
            pillaigovind02@gmail.com
          </a>
        </div>
      </motion.div>
    </div>
  );
}
