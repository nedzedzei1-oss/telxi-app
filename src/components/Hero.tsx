import { motion } from "motion/react";
import { ArrowRight, Download, Laptop, Smartphone } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl aspect-[2/1] bg-brand-purple/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-purple/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-wider text-brand-purple uppercase border border-brand-purple/30 rounded-full bg-brand-purple/5">
              The Future of Learning
            </span>
            <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight leading-[1.1] mb-8">
              Learn Smarter <br />
              <span className="gradient-text">with Telxi</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 mb-10 leading-relaxed font-sans">
              Telxi combines interactive tools and AI-powered insights to help students master complex subjects faster and more effectively.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-8 py-4 bg-brand-purple rounded-full text-base font-semibold flex items-center justify-center gap-2 hover:bg-purple-600 transition-all hover:purple-glow group">
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 rounded-full text-base font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-all backdrop-blur-sm">
                <Download className="w-5 h-5" />
                Download App
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-20 relative mx-auto max-w-5xl"
          >
            <div className="glass-card rounded-2xl p-2 aspect-[16/9] overflow-hidden">
               <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop" 
                alt="Telxi app interface dashboard" 
                className="w-full h-full object-cover rounded-xl opacity-90"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating UI Elements */}
            <div className="absolute -top-10 -left-10 hidden lg:block">
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="glass-card p-4 rounded-xl flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                </div>
                <div>
                  <div className="text-[10px] text-white/50 uppercase font-bold tracking-widest leading-none mb-1">Active Users</div>
                  <div className="text-sm font-bold font-display">12.5k Students</div>
                </div>
              </motion.div>
            </div>
            
            <div className="absolute -bottom-10 -right-10 hidden lg:block">
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="glass-card p-4 rounded-xl flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-brand-purple/20 rounded-full flex items-center justify-center">
                  <Laptop className="w-5 h-5 text-brand-purple" />
                </div>
                <div>
                  <div className="text-[10px] text-white/50 uppercase font-bold tracking-widest leading-none mb-1">New Feature</div>
                  <div className="text-sm font-bold font-display">AI Tutoring</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
