import { Github, Linkedin, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-8 bg-[#020c1b] text-center relative z-10">
      <div className="flex justify-center gap-8 mb-4">
        <a href="#" className="text-slate-400 hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
          <Github size={20} />
        </a>
        <a href="#" className="text-slate-400 hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
          <Linkedin size={20} />
        </a>
        <a href="#" className="text-slate-400 hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
          <Twitter size={20} />
        </a>
        <a href="#" className="text-slate-400 hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
          <Instagram size={20} />
        </a>
      </div>
      <p className="font-mono text-xs text-slate-500 hover:text-primary transition-colors cursor-default">
        Designed & Built by Govind Pillai
      </p>
    </footer>
  );
}
