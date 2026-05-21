import { motion } from "motion/react";
import { Facebook, Twitter, Linkedin, Instagram, ExternalLink } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-primary pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Logo & About */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 glass flex items-center justify-center rounded-lg border border-white/20">
                <span className="text-sm font-bold font-display">C</span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold font-display tracking-widest uppercase">CYANO CHEM</span>
                <span className="text-[8px] tracking-widest font-light text-white/40 leading-none">Manufacturer of Dyes and Chemicals</span>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              World-class premium industrial chemical manufacturing specializing in high-performance dyes since 1991.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-8">Navigation</h4>
            <ul className="space-y-4">
              {["Home", "About", "Infrastructure", "Applications", "Contact"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-sm text-white/40 hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold mb-8">Products</h4>
            <ul className="space-y-4">
              {["Direct Dyes", "Reactive Dyes", "Acid Dyes", "Custom Formulations"].map((link) => (
                <li key={link}>
                  <a href="#products" className="text-sm text-white/40 hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Small */}
          <div>
            <h4 className="font-bold mb-8">Reach Us</h4>
            <ul className="space-y-4 text-sm text-white/40">
              <li className="flex gap-3">
                <span className="text-white font-medium">Kalol:</span>
                G.I.D.C Estate, Gandhinagar
              </li>
              <li className="flex gap-3">
                <span className="text-white font-medium">Email:</span>
                pdhruv370@gmail.com
              </li>
              <li className="flex gap-3">
                <span className="text-white font-medium">Web:</span>
                <a href="#" className="flex items-center gap-1 hover:text-white">www.cyanochem.com <ExternalLink size={12}/></a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6">
          <p className="text-xs text-white/20 tracking-wider">
            © {currentYear} CYANO CHEM. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[10px] text-white/20 uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Exports</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
