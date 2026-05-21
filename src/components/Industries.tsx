import { motion } from "motion/react";
import { APPLICATIONS } from "@/src/constants";
import { Shirt, BookOpen, Layers, Package, Zap } from "lucide-react";

const ICON_MAP: Record<string, any> = {
  "app-textile": Shirt,
  "app-paper": BookOpen,
  "app-leather": Layers,
  "app-packaging": Package,
  "app-specialty": Zap,
};

const IMAGE_MAP: Record<string, string> = {
  "app-textile": "/src/assets/images/app_textile_dye_application_1779181510500.png",
  "app-paper": "/src/assets/images/app_paper_dyeing_visual_retry_1779181529705.png",
  "app-leather": "/src/assets/images/app_leather_texture_premium_1779181354306.png",
  "app-packaging": "/src/assets/images/app_packaging_print_color_1779181370520.png",
  "app-specialty": "/src/assets/images/app_specialty_ink_splash_1779181387659.png",
};

export default function Industries() {
  return (
    <section id="applications" className="py-24 bg-brand-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <span className="text-accent-dye font-display font-medium tracking-[0.3em] uppercase block mb-4">VERSATILITY</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold">Applications & Industries</h2>
          </div>
          <p className="text-white/50 max-w-sm text-right hidden md:block">
            Providing high-performance coloring solutions across diverse industrial sectors globally.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {APPLICATIONS.map((app, index) => {
            const Icon = ICON_MAP[app.id];
            const img = IMAGE_MAP[app.id];
            return (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative flex flex-col h-full rounded-3xl border border-white/5 bg-brand-secondary overflow-hidden shadow-2xl"
              >
                <div className="h-48 relative overflow-hidden">
                  <img 
                    src={img} 
                    alt={app.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-secondary via-transparent to-transparent" />
                </div>
                
                <div className="p-8 pt-4 flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-2xl border border-white/10 flex items-center justify-center mb-6 bg-white/5 shadow-lg -mt-10 relative z-10">
                    <Icon size={20} className="text-white/80" />
                  </div>
                  <h4 className="font-bold mb-3 tracking-tight">{app.title}</h4>
                  <p className="text-[11px] text-white/40 leading-relaxed">{app.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
