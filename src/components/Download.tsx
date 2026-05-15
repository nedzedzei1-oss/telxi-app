import { motion } from "motion/react";
import { Apple, Smartphone } from "lucide-react";

export default function Download() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-brand-purple/10 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-card rounded-[40px] p-8 md:p-20 text-center relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-purple/20 blur-[80px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-brand-purple/20 blur-[80px] rounded-full pointer-events-none" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-bold font-display mb-8 tracking-tight">Ready to Master <br /><span className="gradient-text">Your Education?</span></h2>
            <p className="text-lg text-white/60 mb-12 font-sans">
              Download Telxi today and join thousands of students who are already learning smarter, not harder. Available on all your devices.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="w-full sm:w-auto px-10 py-5 bg-white text-black hover:bg-brand-purple hover:text-white transition-all rounded-2xl flex items-center justify-center gap-4 group">
                <Apple className="w-8 h-8" />
                <div className="text-left">
                  <div className="text-[10px] uppercase font-black opacity-50 leading-none">Download on the</div>
                  <div className="text-xl font-bold leading-none mt-1">App Store</div>
                </div>
              </button>
              
              <button className="w-full sm:w-auto px-10 py-5 bg-white text-black hover:bg-brand-purple hover:text-white transition-all rounded-2xl flex items-center justify-center gap-4 group">
                <Smartphone className="w-8 h-8" />
                <div className="text-left">
                  <div className="text-[10px] uppercase font-black opacity-50 leading-none">Get it on</div>
                  <div className="text-xl font-bold leading-none mt-1">Google Play</div>
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
