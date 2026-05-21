import { motion } from "motion/react";
import { Settings, Palette, ShieldCheck, FlaskConical, Layers, Users } from "lucide-react";
import { WHY_CHOOSE_US } from "@/src/constants";

const ICON_MAP = {
  Settings,
  Palette,
  ShieldCheck,
  FlaskConical,
  Layers,
  Users,
};

const IMAGE_MAP = [
  "/src/assets/images/why_consistency_precise_pigment_1779181403728.png",
  "/src/assets/images/why_shades_color_spectrum_1779181421135.png",
  "/src/assets/images/why_durability_macro_texture_1779181445208.png",
  "/src/assets/images/why_qc_microscope_detail_1779181459241.png",
  "/src/assets/images/why_flexibility_mixed_media_1779181475585.png",
  "/src/assets/images/why_tech_expertise_chem_setup_1779181492544.png",
];

export default function WhyChoose() {
  return (
    <section className="py-24 bg-brand-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <span className="text-accent-dye font-display font-medium tracking-[0.3em] uppercase block mb-4">THE CYANO ADVANTAGE</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold">Why Industries Choose Our Dyes</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = ICON_MAP[item.icon as keyof typeof ICON_MAP];
            const img = IMAGE_MAP[index % IMAGE_MAP.length];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative h-full rounded-[2.5rem] border border-white/5 bg-brand-primary overflow-hidden transition-all shadow-xl"
              >
                <div className="absolute inset-0 opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-700 bg-cover bg-center"
                     style={{ backgroundImage: `url('${img}')` }} />
                
                <div className="absolute inset-0 bg-gradient-to-br from-brand-primary via-brand-primary/90 to-transparent" />
                
                <div className="relative z-10 p-12">
                  <div className="w-16 h-16 rounded-2xl bg-accent-dye text-white flex items-center justify-center mb-8 shadow-glow-strong border border-white/20">
                    <Icon size={32} />
                  </div>
                  <h4 className="text-2xl font-bold mb-4 tracking-tight drop-shadow-md">{item.title}</h4>
                  <p className="text-white/70 text-sm leading-relaxed font-light drop-shadow-sm">{item.description}</p>
                </div>

                <div className="absolute top-4 right-4 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                  <Icon size={80} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
