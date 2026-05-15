import { Twitter, Instagram, Github, Youtube, Mail } from "lucide-react";
import type { ReactNode } from "react";

export default function Footer() {
  return (
    <footer className="pt-24 pb-12 border-t border-white/10 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-purple rounded-lg flex items-center justify-center">
                <span className="text-white font-bold font-display text-sm">T</span>
              </div>
              <span className="text-xl font-bold font-display tracking-tight">Telxi</span>
            </div>
            <p className="text-white/40 max-w-sm mb-8 leading-relaxed">
              We're building the future of classroom technology, making education more accessible, engaging, and effective for everyone.
            </p>
            <div className="flex gap-4">
              <SocialIcon Icon={Twitter} />
              <SocialIcon Icon={Instagram} />
              <SocialIcon Icon={Github} />
              <SocialIcon Icon={Youtube} />
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 font-display">Product</h4>
            <ul className="space-y-4">
              <FooterLink>Features</FooterLink>
              <FooterLink>Pricing</FooterLink>
              <FooterLink>Testimonials</FooterLink>
              <FooterLink>Download</FooterLink>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 font-display">Company</h4>
            <ul className="space-y-4">
              <FooterLink>About Us</FooterLink>
              <FooterLink>Careers</FooterLink>
              <FooterLink>Blog</FooterLink>
              <FooterLink>Contact</FooterLink>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-white/30 text-sm">
            © {new Date().getFullYear()} Telxi Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-2 text-white/40 hover:text-brand-purple transition-colors cursor-pointer">
            <Mail className="w-4 h-4" />
            <span className="text-sm font-medium">contact@telxi.app</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ Icon }: { Icon: any }) {
  return (
    <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-brand-purple hover:bg-brand-purple/10 transition-all">
      <Icon className="w-5 h-5" />
    </a>
  );
}

function FooterLink({ children }: { children: ReactNode }) {
  return (
    <li>
      <a href="#" className="text-white/40 hover:text-brand-purple transition-colors text-sm font-medium">
        {children}
      </a>
    </li>
  );
}
