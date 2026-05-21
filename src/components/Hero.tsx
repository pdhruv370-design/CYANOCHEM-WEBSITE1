import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] hover:scale-110"
        style={{ backgroundImage: "url('/src/assets/images/hero_background_1779177582636.png')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90" />
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-3xl"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full border border-white/20 bg-white/5 text-xs font-medium tracking-[0.2em] uppercase mb-8"
          >
            ESTABLISHED 1991
          </motion.span>
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.1] mb-8"
          >
            Industrial Dyes <br />
            <span className="text-gradient">Engineered for Performance</span>
          </motion.h1>
          <motion.p 
            className="text-lg md:text-xl text-white/70 font-light leading-relaxed mb-12 max-w-2xl"
          >
            Premium-quality Direct, Reactive, and Acid Dyes manufactured with precision, 
            reliability, and decades of expertise.
          </motion.p>

          <div className="flex flex-wrap gap-6">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#products"
              className="px-10 py-5 bg-white text-black font-semibold rounded-full hover:bg-white/90 transition-colors shadow-lg"
            >
              Explore Products
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-10 py-5 glass text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
            >
              Contact Us
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Floating Particles Simulation (Subtle) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-[0.3em] font-light text-white/40 uppercase">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="text-white/40" size={20} />
        </motion.div>
      </div>
    </section>
  );
}
