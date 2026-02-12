import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { Database, Cpu, BrainCircuit, Lightbulb } from "lucide-react";

const steps = [
  { 
    id: "data",
    icon: Database, 
    label: "Data Ingestion",
    desc: "Collecting raw data from various sources." 
  },
  { 
    id: "process",
    icon: Cpu, 
    label: "Processing",
    desc: "Cleaning, normalization, and feature engineering." 
  },
  { 
    id: "model",
    icon: BrainCircuit, 
    label: "Modeling",
    desc: "Training, validation, and hyperparameter tuning." 
  },
  { 
    id: "insight",
    icon: Lightbulb, 
    label: "Insight",
    desc: "Deploying actionable intelligence." 
  },
];

export function MLPipeline() {
  return (
    <section id="pipeline" className="py-24 relative z-10 container mx-auto px-6">
      <SectionHeader title="My ML Pipeline Workflow" number="04" subtitle="An interactive visualization of how I approach problem solving." />

      <div className="relative mt-20">
        {/* Connecting Line */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-800 -translate-y-1/2 hidden md:block">
           <motion.div 
             className="h-full bg-gradient-to-r from-primary via-secondary to-primary w-full origin-left"
             initial={{ scaleX: 0 }}
             whileInView={{ scaleX: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1.5, ease: "easeInOut" }}
           />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {steps.map((step, idx) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.3 }}
              className="relative group"
            >
              {/* Node Circle */}
              <div className="w-16 h-16 rounded-full bg-[#0a192f] border-2 border-primary flex items-center justify-center mx-auto mb-6 relative z-10 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_rgba(100,255,218,0.3)]">
                <step.icon className="text-primary w-8 h-8" />
              </div>

              {/* Content Card */}
              <div className="glass-card p-6 rounded-lg text-center h-full min-h-[160px] flex flex-col items-center">
                <h4 className="text-white font-bold mb-2">{step.label}</h4>
                <p className="text-slate-400 text-sm">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
