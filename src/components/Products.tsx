import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { DIRECT_DYES, REACTIVE_DYES, ACID_DYES } from "@/src/constants";
import { ChevronRight, ArrowRight } from "lucide-react";
import { cn } from "@/src/lib/utils";

type Category = "direct" | "reactive" | "acid";

export default function Products() {
  const [activeTab, setActiveTab] = useState<Category>("direct");

  const categories = [
    { id: "direct", name: "Direct Dyes", color: "from-orange-500" },
    { id: "reactive", name: "Reactive Dyes", color: "from-purple-500" },
    { id: "acid", name: "Acid Dyes", color: "from-blue-500" },
  ];

  const getData = () => {
    if (activeTab === "direct") return DIRECT_DYES;
    if (activeTab === "reactive") return REACTIVE_DYES;
    return ACID_DYES;
  };

  const currentData = getData();

  const getContent = () => {
    switch (activeTab) {
      case "direct":
        return {
          title: "Direct Dyes – Consistent Shades with Reliable Performance",
          desc: "Manufactured for efficient dyeing of cotton, viscose, yarn, and loose fibers. Known for smooth application and dependability.",
          apps: ["Cotton Processing", "Yarn Dyeing", "Paper & Packaging", "Leather Formulations"]
        };
      case "reactive":
        return {
          title: "Reactive Dyes – Superior Fiber Bonding for Lasting Color",
          desc: "Formulated to create strong chemical bonds with cellulose fibers, ensuring exceptional wash and light fastness.",
          apps: ["Cotton Dyeing", "Cellulose Printing", "Knitwear", "Exhaust Dyeing"]
        };
      case "acid":
        return {
          title: "Acid Dyes – Vibrant Solutions for Wool, Nylon & Silk",
          desc: "High-performance dyes designed to deliver rich, brilliant shades with excellent penetration for protein-based fibers.",
          apps: ["Wool Fabrics", "Nylon Textiles", "Silk Garments", "Premium Leather"]
        };
    }
  };

  const info = getContent();

  return (
    <section id="products" className="py-24 bg-brand-primary min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center mb-16">
        <span className="text-accent-dye font-display font-medium tracking-[0.3em] uppercase block mb-4">OUR COLLECTION</span>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-12">Expertly Engineered Dyes</h2>
        
        <div className="flex justify-center gap-4 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id as Category)}
              className={cn(
                "px-8 py-3 rounded-full border transition-all duration-300 text-sm font-semibold",
                activeTab === cat.id 
                  ? "bg-white text-black border-white shadow-xl shadow-white/10" 
                  : "bg-white/5 text-white/50 border-white/10 hover:border-white/30"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12"
          >
            {/* Sidebar Info */}
            <div className="lg:col-span-5 space-y-8">
              <h3 className="text-3xl font-display font-bold leading-tight">{info.title}</h3>
              <p className="text-white/60 text-lg leading-relaxed font-light">{info.desc}</p>
              
              <div className="pt-4">
                <h4 className="text-xs uppercase tracking-widest text-accent-dye font-bold mb-6">Key Applications</h4>
                <div className="grid grid-cols-2 gap-4">
                  {info.apps.map((app, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-white/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent-dye" />
                      {app}
                    </div>
                  ))}
                </div>
              </div>


            </div>

            {/* Product List Grid */}
            <div className="lg:col-span-7">
              <div className="glass rounded-3xl overflow-hidden border border-white/5">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/5">
                      <th className="px-8 py-6 text-xs uppercase tracking-widest font-bold text-white/40">Product Name</th>
                      <th className="px-8 py-6 text-xs uppercase tracking-widest font-bold text-white/40">Color Index / Code</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {currentData.map((item, i) => (
                      <motion.tr 
                        key={i} 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.05 }}
                        className="hover:bg-white/5 transition-colors group"
                      >
                        <td className="px-8 py-5 text-sm font-medium">{item.name}</td>
                        <td className="px-8 py-5 text-sm text-white/40 font-mono">{item.code || "---"}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
