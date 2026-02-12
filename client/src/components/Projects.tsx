import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "IPL Data Analysis",
    description: "Comprehensive Exploratory Data Analysis (EDA) across 16 seasons of IPL cricket matches. Performed complex feature engineering to derive insights on 'chasing vs defending' bias and team performance metrics.",
    tags: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    links: { github: "#", external: "#" },
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80" // Cricket/Stadium vibe
  },
  {
    title: "Food Image Analysis & Recipe Generator",
    description: "An AI-powered application that detects food items from images using EfficientNet-B1 (85% accuracy) and generates recipes using a T5 NLP model. Bridges Computer Vision and Natural Language Processing.",
    tags: ["TensorFlow", "EfficientNet", "NLP", "React"],
    links: { github: "#", external: "#" },
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80" // Food vibe
  },
  {
    title: "Northwind Sales Dashboard",
    description: "Interactive Power BI dashboard for the Northwind database. Identified a 40% higher sales trend in Q4 through DAX calculations and visual analytics, helping stakeholders make data-driven inventory decisions.",
    tags: ["Power BI", "DAX", "SQL", "Data Viz"],
    links: { github: "#", external: "#" },
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80" // Dashboard/Data vibe
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative z-10 container mx-auto px-6">
      <SectionHeader title="Featured Projects" number="02" />

      <div className="space-y-24">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}
          >
            {/* Image Side */}
            <div className="w-full md:w-3/5 relative group cursor-pointer">
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-all duration-300 z-10 rounded-lg"></div>
              {/* Image with overlay */}
              <div className="relative rounded-lg overflow-hidden border border-white/10 shadow-xl group-hover:scale-[1.02] transition-transform duration-300">
                {/* HTML Comment describing image for replacement safety */}
                {/* Project screenshot placeholder */}
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-[300px] md:h-[360px] object-cover filter grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
            </div>

            {/* Content Side */}
            <div className={`w-full md:w-2/5 flex flex-col ${index % 2 === 0 ? 'md:items-end md:text-right' : 'md:items-start md:text-left'} z-20`}>
              <p className="font-mono text-primary text-sm mb-2">Featured Project</p>
              <h3 className="text-2xl font-bold text-white mb-4 hover:text-primary transition-colors cursor-pointer">{project.title}</h3>
              
              <div className={`bg-[#112240] p-6 rounded-lg shadow-xl text-slate-400 text-sm leading-relaxed mb-4 hover:shadow-2xl transition-all ${index % 2 === 0 ? 'md:-ml-16' : 'md:-mr-16'}`}>
                {project.description}
              </div>

              <div className={`flex flex-wrap gap-4 text-xs font-mono text-slate-400 mb-8 ${index % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                {project.tags.map(tag => (
                  <span key={tag} className="hover:text-primary transition-colors cursor-default">{tag}</span>
                ))}
              </div>

              <div className="flex gap-4 text-slate-300">
                <a href={project.links.github} className="hover:text-primary transition-colors"><Github size={20} /></a>
                <a href={project.links.external} className="hover:text-primary transition-colors"><ExternalLink size={20} /></a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
