import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Computer Science Student",
    content: "Telxi completely transformed how I prepare for my coding finals. The AI tutor explained concepts I'd been struggling with for months in just minutes.",
    avatar: "https://i.pravatar.cc/150?u=sarah",
  },
  {
    name: "Marcus Chen",
    role: "Medical School Student",
    content: "The visualization tools for complex anatomical structures are a game changer. I've never felt more confident going into an exam.",
    avatar: "https://i.pravatar.cc/150?u=marcus",
  },
  {
    name: "Elena Rodriguez",
    role: "Pre-Law Major",
    content: "I love the personalized study plans. They keep me on track even during the busiest weeks of the semester. Highly recommended!",
    avatar: "https://i.pravatar.cc/150?u=elena",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-brand-purple/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Quote className="w-12 h-12 text-brand-purple/20 mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">What Students Say</h2>
          <p className="text-white/50">Trusted by over 50,000 students worldwide.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-2xl relative"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-purple text-brand-purple" />
                ))}
              </div>
              <p className="text-white/70 italic mb-8 leading-relaxed font-sans">
                "{t.content}"
              </p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-brand-purple/30" referrerPolicy="no-referrer" />
                <div>
                  <div className="font-bold text-white">{t.name}</div>
                  <div className="text-xs text-white/50 uppercase tracking-widest">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
