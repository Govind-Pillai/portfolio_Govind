import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { Network, BarChart, Cloud, Brain, Code, Terminal } from "lucide-react";

const skills = [
  { icon: Brain, label: "Machine Learning" },
  { icon: Network, label: "Deep Learning" },
  { icon: BarChart, label: "Data Analytics" },
  { icon: Cloud, label: "Cloud Computing" },
  { icon: Code, label: "Python Expert" },
  { icon: Terminal, label: "DevOps" },
];

export function About() {
  return (
    <section id="about" className="py-24 relative z-10 container mx-auto px-6">
      <SectionHeader title="About Me" number="01" />

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-slate-400 space-y-6 text-lg leading-relaxed"
        >
          <p>
            Hello! My name is Govind and I enjoy creating things that live on the internet, specifically those powered by <span className="text-primary">Artificial Intelligence</span>.
          </p>
          <p>
            I recently graduated with a B.Tech in <span className="text-primary">Electronics & Computer Engineering</span> in 2024. My journey started with a curiosity about how machines learn, which led me to dive deep into Python, SQL, and Machine Learning algorithms.
          </p>
          <p>
            Currently, I'm working as a <span className="text-primary">Project Management Trainee</span>, where I apply my technical skills to oversee and optimize complex projects. I have extensive experience in building ML models, performing Exploratory Data Analysis (EDA), and working with NLP and Computer Vision.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="grid grid-cols-2 gap-4">
            {skills.map((skill, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05, borderColor: "rgba(100, 255, 218, 0.5)" }}
                className="glass-card p-6 rounded-lg border border-white/5 flex flex-col items-center justify-center gap-3 text-center"
              >
                <skill.icon className="text-primary w-10 h-10 mb-2" />
                <span className="text-slate-300 font-mono text-sm">{skill.label}</span>
              </motion.div>
            ))}
          </div>
          
          {/* Decorative background element */}
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 blur-3xl rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
}
