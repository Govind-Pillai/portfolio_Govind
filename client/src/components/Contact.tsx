import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMessageSchema, type InsertMessage } from "@shared/schema";
import { useContactForm } from "@/hooks/use-contact";
import { SectionHeader } from "./SectionHeader";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import confetti from "canvas-confetti";

export function Contact() {
  const { mutate, isPending } = useContactForm();
  
  const form = useForm<InsertMessage>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (data: InsertMessage) => {
    mutate(data, {
      onSuccess: () => {
        form.reset();
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#64ffda', '#b39ddb', '#ffffff']
        });
      }
    });
  };

  return (
    <section id="contact" className="py-24 relative z-10 container mx-auto px-6 mb-20">
      <SectionHeader title="Get In Touch" number="05" />

      <div className="grid lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-slate-400 text-lg leading-relaxed mb-8">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4 text-slate-300 hover:text-primary transition-colors">
              <Mail className="w-6 h-6 text-primary" />
              <a href="mailto:pillaigovind02@gmail.com" className="text-lg">pillaigovind02@gmail.com</a>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <Phone className="w-6 h-6 text-primary" />
              <span className="text-lg">+91 7506120883</span>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <MapPin className="w-6 h-6 text-primary" />
              <span className="text-lg">Mumbai, India</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-[#112240] p-8 rounded-xl border border-white/5 shadow-2xl"
        >
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Name</label>
                <input
                  {...form.register("name")}
                  className="w-full bg-[#0a192f] border border-slate-700 rounded-lg p-3 text-slate-200 focus:outline-none focus:border-primary transition-colors"
                  placeholder="John Doe"
                />
                {form.formState.errors.name && (
                  <p className="text-red-400 text-xs">{form.formState.errors.name.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Email</label>
                <input
                  {...form.register("email")}
                  className="w-full bg-[#0a192f] border border-slate-700 rounded-lg p-3 text-slate-200 focus:outline-none focus:border-primary transition-colors"
                  placeholder="john@example.com"
                />
                {form.formState.errors.email && (
                  <p className="text-red-400 text-xs">{form.formState.errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Message</label>
              <textarea
                {...form.register("message")}
                rows={4}
                className="w-full bg-[#0a192f] border border-slate-700 rounded-lg p-3 text-slate-200 focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder="Hello, I'd like to discuss a project..."
              />
              {form.formState.errors.message && (
                <p className="text-red-400 text-xs">{form.formState.errors.message.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full py-4 bg-primary/10 border border-primary text-primary hover:bg-primary/20 rounded-lg font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? (
                "Sending..."
              ) : (
                <>
                  Send Message <Send size={18} />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
