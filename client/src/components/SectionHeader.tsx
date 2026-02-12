import { motion } from "framer-motion";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  number?: string;
}

export function SectionHeader({ title, subtitle, number }: SectionHeaderProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-12"
    >
      <div className="flex items-center gap-4 mb-4">
        {number && <span className="font-mono text-primary text-xl md:text-2xl">{number}.</span>}
        <h2 className="text-3xl md:text-4xl font-bold font-display text-white relative">
          {title}
          <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-primary/50 rounded-full"></span>
        </h2>
        <div className="h-[1px] bg-slate-700 flex-grow max-w-[200px] ml-4"></div>
      </div>
      {subtitle && <p className="text-slate-400 max-w-2xl">{subtitle}</p>}
    </motion.div>
  );
}
