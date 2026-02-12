import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const skillCategories = [
  {
    name: "Languages",
    items: ["Python", "SQL", "C++", "JavaScript", "TypeScript", "Bash"]
  },
  {
    name: "Libraries & Frameworks",
    items: ["Pandas", "NumPy", "scikit-learn", "TensorFlow", "PyTorch", "OpenCV", "React", "Node.js"]
  },
  {
    name: "Tools & Platforms",
    items: ["GCP", "Docker", "Kubernetes", "Git", "Power BI", "Tableau", "Jupyter"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative z-10 container mx-auto px-6">
      <SectionHeader title="Technical Arsenal" number="03" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {skillCategories.map((category, catIdx) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: catIdx * 0.1 }}
            className="bg-[#112240] rounded-xl p-8 border border-white/5 hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 shadow-lg"
          >
            <h3 className="text-xl font-bold text-white mb-6 font-display border-b border-white/10 pb-4">
              {category.name}
            </h3>
            <div className="flex flex-wrap gap-3">
              {category.items.map((skill, idx) => (
                <div
                  key={skill}
                  className="flex items-center gap-2 group"
                >
                  <span className="text-primary/70 group-hover:text-primary">▹</span>
                  <span className="text-slate-400 group-hover:text-white transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
