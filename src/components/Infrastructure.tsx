import { motion } from "motion/react";
import { Factory, FlaskConical, Cpu, ShieldCheck } from "lucide-react";

const FEATURES = [
  {
    icon: Factory,
    title: "Production Capacity",
    desc: "200 MT Monthly across advanced machinery."
  },
  {
    icon: FlaskConical,
    title: "In-house Laboratory",
    desc: "Spectro testing for rigorous quality standards."
  },
  {
    icon: Cpu,
    title: "Modern Machinery",
    desc: "Streamlined processes for consistent batch output."
  },
  {
    icon: ShieldCheck,
    title: "Expert Oversight",
    desc: "Managed by 15+ experienced industry professionals."
  }
];

export default function Infrastructure() {
  return (
    <section id="infrastructure" className="py-24 bg-brand-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center flex-row-reverse">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src="/src/assets/images/infra_lab_premium_1779353015206.png" 
                alt="Cyano Chem Precision Laboratory" 
                className="w-full aspect-video object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <span className="text-accent-dye font-display font-medium tracking-[0.3em] uppercase block mb-4">CAPABILITIES</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Manufacturing & Infrastructure</h2>
            <p className="text-white/70 leading-relaxed mb-12 text-lg font-light">
              At Cyano Chem, our manufacturing strength is backed by advanced machinery and streamlined processes, enabling a production capacity of 200 MT per month.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {FEATURES.map((f, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1 p-2 rounded-lg bg-accent-dye/10 text-accent-dye h-fit">
                    <f.icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{f.title}</h4>
                    <p className="text-sm text-white/50">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
