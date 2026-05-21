import { motion } from "motion/react";

export default function MissionVision() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background with parallax effect simulation */}
      <div 
        className="absolute inset-0 bg-cover bg-fixed bg-center opacity-30"
        style={{ backgroundImage: "url('/src/assets/images/mission_background_1779177634337.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-primary via-transparent to-brand-primary" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-12 rounded-3xl border border-white/10"
        >
          <h3 className="text-3xl font-display font-bold mb-6">Our Mission</h3>
          <p className="text-white/70 leading-relaxed text-lg font-light">
            Our mission is to deliver superior-quality dyes with consistent performance, 
            while continuously improving through innovation and responsible manufacturing.
          </p>
          <p className="mt-4 text-white/70 leading-relaxed text-lg font-light">
            At Cyano Chem, we aim to create long-term value for our customers by combining 
            quality, sustainability, and reliability in everything we do.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="glass p-12 rounded-3xl border border-white/10 bg-accent-dye/5"
        >
          <h3 className="text-3xl font-display font-bold mb-6">Our Vision</h3>
          <p className="text-white/70 leading-relaxed text-lg font-light">
            Our vision is to become a globally recognized leader in the dyes and chemicals industry, 
            driven by excellence in quality, innovation, and responsible manufacturing.
          </p>
          <p className="mt-4 text-white/70 leading-relaxed text-lg font-light">
            At Cyano Chem, we strive to expand into new markets and applications while maintaining the 
            trust and reliability that define our brand.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
