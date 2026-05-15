import { motion } from "motion/react";
import { Check } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 relative">
            <div className="absolute -inset-4 bg-brand-purple/20 blur-3xl rounded-full" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative glass-card rounded-3xl p-4 md:p-8"
            >
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
                alt="Students studying together with Telxi" 
                className="w-full h-auto rounded-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 lg:block hidden">
                <div className="glass-card p-6 rounded-2xl max-w-[200px]">
                  <div className="flex items-center gap-2 mb-2 text-green-400">
                    <Check className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">Verified Results</span>
                  </div>
                  <div className="text-2xl font-bold font-display">40% Faster</div>
                  <p className="text-[10px] text-white/50 leading-tight">Mastery of course materials reported by our users.</p>
                </div>
              </div>
            </motion.div>
          </div>
          
          <div className="flex-1 space-y-8">
            <motion.div
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">Empowering the Next Generation of Success</h2>
              <p className="text-lg text-white/60 leading-relaxed font-sans mb-8">
                Telxi was born out of a simple idea: learning shouldn't be a chore. We believe that with the right tools, every student can achieve their full potential. Our mission is to bridge the gap between effort and results through technology.
              </p>
              
              <div className="space-y-4">
                <FeatureItem title="Intuitive Experience" description="Clean interface designed specifically for cognitive focus." />
                <FeatureItem title="Data-Driven Insights" description="We analyze patterns to provide you with the most efficient paths." />
                <FeatureItem title="Global Community" description="Study with millions of students from across the globe." />
              </div>
              
              <button className="mt-10 px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-brand-purple hover:text-white transition-all">
                Learn More About Our Mission
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureItem({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex gap-4">
      <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-brand-purple/20 flex items-center justify-center">
        <div className="w-2 h-2 bg-brand-purple rounded-full" />
      </div>
      <div>
        <h4 className="text-white font-bold">{title}</h4>
        <p className="text-sm text-white/50">{description}</p>
      </div>
    </div>
  );
}
