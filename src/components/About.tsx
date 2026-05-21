import { motion } from "motion/react";
import { STATS } from "@/src/constants";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-brand-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent-dye font-display font-medium tracking-[0.3em] uppercase block mb-4">OUR LEGACY</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">About Cyano Chem</h2>
            <div className="space-y-6 text-white/70 leading-relaxed text-lg font-light">
              <p>
                At Cyano Chem, established in 1991, we set out with one mission — delivering unmatched quality and consistency.
              </p>
              <p>
                Today, led by three generations, we continue to uphold the same commitment that built our foundation. 
                Our approach has always been practical and honest — ensuring that our clients receive the right product, 
                at the right price, without compromise.
              </p>
              <p>
                With decades of experience, we have earned the trust of our clients by focusing on what truly 
                matters — reliability, consistency, and long-term partnerships.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              {STATS.map((stat) => (
                <div key={stat.id}>
                  <div className="text-3xl md:text-4xl font-display font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-xs text-white/40 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative group lg:ml-auto"
          >
            <div className="absolute -inset-4 bg-accent-dye opacity-20 blur-3xl group-hover:opacity-40 transition-opacity" />
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src="/src/assets/images/about_premium_no_text_1779352987478.png" 
                alt="Cyano Chem Premium Dye Pigments" 
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
