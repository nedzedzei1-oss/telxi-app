import { motion } from "motion/react";
import { Search, Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-brand-purple rounded-lg flex items-center justify-center purple-glow">
              <span className="text-white font-bold font-display">T</span>
            </div>
            <span className="text-xl font-bold font-display tracking-tight hover:text-brand-purple transition-colors cursor-pointer">Telxi</span>
          </motion.div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink href="#features">Features</NavLink>
            <NavLink href="#about">About</NavLink>
            <NavLink href="#testimonials">Reviews</NavLink>
            <button className="px-6 py-2 bg-brand-purple rounded-full text-sm font-medium hover:bg-purple-600 transition-all hover:purple-glow">
              Get Started
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-white">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black border-b border-white/10 px-4 pt-2 pb-6 space-y-2"
        >
          <MobileNavLink href="#features" onClick={() => setIsOpen(false)}>Features</MobileNavLink>
          <MobileNavLink href="#about" onClick={() => setIsOpen(false)}>About</MobileNavLink>
          <MobileNavLink href="#testimonials" onClick={() => setIsOpen(false)}>Reviews</MobileNavLink>
          <button className="w-full mt-4 px-6 py-3 bg-brand-purple rounded-full text-sm font-medium">
            Get Started
          </button>
        </motion.div>
      )}
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a 
      href={href} 
      className="text-sm font-medium text-white/70 hover:text-brand-purple transition-colors"
    >
      {children}
    </a>
  );
}

function MobileNavLink({ href, children, onClick }: { href: string; children: ReactNode; onClick: () => void }) {
  return (
    <a 
      href={href} 
      onClick={onClick}
      className="block px-3 py-4 text-base font-medium text-white hover:text-brand-purple transition-colors"
    >
      {children}
    </a>
  );
}
