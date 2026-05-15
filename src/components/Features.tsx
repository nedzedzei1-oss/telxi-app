import { motion } from "motion/react";
import { Brain, Calendar, Target, Zap } from "lucide-react";

const features = [
  {
    title: "Interactive Learning",
    description: "Engage with dynamic content that adapts to your learning style and pace.",
    icon: Brain,
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    title: "Personalized Study Plans",
    description: "AI-driven roadmaps designed to help you focus on what matters most for your exams.",
    icon: Calendar,
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    title: "Progress Tracking",
    description: "Visualize your growth and identify areas for improvement with detailed analytics.",
    icon: Target,
    color: "bg-green-500/10 text-green-500",
  },
  {
    title: "AI-Powered Assistance",
    description: "Get instant answers and explanations for your toughest academic questions 24/7.",
    icon: Zap,
    color: "bg-amber-500/10 text-amber-500",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">Designed for Excellence</h2>
          <p className="max-w-xl mx-auto text-white/50 font-sans leading-relaxed">
            Everything you need to stay organized, focused, and ahead of the curve in your academic journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-2xl hover:border-brand-purple/50 transition-all hover:bg-white/[0.07] group cursor-default"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${feature.color}`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-display mb-4 group-hover:text-brand-purple transition-colors">
                {feature.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
