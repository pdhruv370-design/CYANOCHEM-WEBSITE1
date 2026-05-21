import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <div className="w-20 h-20 glass flex items-center justify-center rounded-2xl border border-white/20 mb-8 overflow-hidden relative">
              <span className="text-3xl font-bold font-display relative z-10">C</span>
              <motion.div 
                animate={{ 
                  y: ["100%", "-100%"],
                  opacity: [0, 1, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute inset-0 bg-accent-dye opacity-20" 
              />
            </div>
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: 200 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-[1px] bg-white/20 relative"
            >
              <motion.div 
                initial={{ left: 0 }}
                animate={{ left: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="absolute top-0 w-12 h-[1px] bg-accent-dye shadow-[0_0_10px_#ff3366]" 
              />
            </motion.div>
            <span className="mt-8 text-[10px] tracking-[0.5em] text-white/40 uppercase font-light">
              Manufacturer of Dyes and Chemicals
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
