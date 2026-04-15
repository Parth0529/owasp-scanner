// src/components/LoadingOverlay.tsx
import { motion } from "framer-motion";

export default function LoadingOverlay({ text = "Loading…" }: { text?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md"
      aria-hidden="true"
    >
      <div className="w-full h-full absolute inset-0 bg-gradient-to-br from-black/70 via-transparent to-black/70"></div>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative z-10 max-w-2xl w-[92%] mx-auto text-center"
      >
        <div className="panel p-8 cyber-border flex flex-col items-center gap-4">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400/60 to-purple-600/60 flex items-center justify-center shadow-xl">
            <svg className="w-14 h-14 animate-spin-slow" viewBox="0 0 24 24" fill="none">
              <defs />
              <path d="M12 2v4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.9"/>
              <path d="M12 18v4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
              <path d="M4.2 4.2l2.8 2.8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.8"/>
              <path d="M17 17l2.8 2.8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
            </svg>
          </div>

          <div>
            <h3 className="text-2xl font-bold tracking-tight">Scanning target</h3>
            <p className="text-sm text-gray-300 mt-1">{text}</p>
          </div>

          <div className="w-full mt-2">
            <div className="h-2 rounded-full bg-white/6 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-400 to-purple-600"
                initial={{ x: "-100%" }}
                animate={{ x: "120%" }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </div>
        </div>

        <div className="text-xs text-gray-400 mt-4">
          This overlay is purely visual — backend scan can run in background while the UI shows progress.
        </div>
      </motion.div>
    </motion.div>
  );
}
