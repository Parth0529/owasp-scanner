// src/pages/StartScan.tsx
import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FiSend, FiRefreshCw, FiCpu } from "react-icons/fi";

export default function StartScan() {
  const [target, setTarget] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

  const startScan = async () => {
    setError(null);
    setResult(null);

    if (!target || !/^https?:\/\//.test(target)) {
      setError("Please enter a valid URL starting with http:// or https://");
      return;
    }

    setLoading(true);
    try {
      const resp = await axios.post(
        `${API_BASE}/scans/start`,
        { target },
        {
          headers: { "Content-Type": "application/json" },
          timeout: 30000,
        }
      );

      setResult(resp.data);
    } catch (err: any) {
      if (err.response) {
        setError(`Server error: ${err.response.status} ${err.response.statusText}`);
      } else {
        setError("Could not connect to backend.");
      }
    } finally {
      setLoading(false);
    }
  };

  const resetScan = () => {
    setTarget("");
    setResult(null);
    setError(null);
  };

  return (
    <div className="space-y-8">

      {/* PAGE TITLE */}
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-[#00eaff] drop-shadow-[0_0_8px_#00eaff]"
      >
        Start Security Scan
      </motion.h1>

      {/* INPUT PANEL */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="panel cyber-border p-6 space-y-4"
      >
        <label className="text-sm text-gray-300">Target URL</label>

        <div className="flex gap-3">
          <input
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="https://example.com"
            className="input flex-1"
          />

          {/* START BUTTON */}
          <button
            onClick={startScan}
            disabled={loading}
            className={`btn btn-primary flex items-center gap-2 ${
              loading ? "opacity-60 cursor-not-allowed" : ""
            }`}
          >
            <FiSend className="w-5 h-5" />
            {loading ? "Scanning…" : "Start"}
          </button>

          {/* RESET BUTTON */}
          <button
            onClick={resetScan}
            className="btn btn-outline flex items-center gap-2"
          >
            <FiRefreshCw className="w-5 h-5" /> Reset
          </button>
        </div>

        {error && (
          <div className="text-red-300 mt-2 neon-glow">
            <strong>Error:</strong> {error}
          </div>
        )}
      </motion.div>

      {/* SCANNING ANIMATION */}
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="panel cyber-border p-6 flex flex-col items-center gap-4"
        >
          <FiCpu className="w-10 h-10 text-[#00eaff] animate-pulse drop-shadow-[0_0_10px_#00eaff]" />

          <motion.div
            className="w-full h-2 rounded bg-[#00eaff]/20 overflow-hidden"
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{
                repeat: Infinity,
                duration: 1.2,
                ease: "linear",
              }}
              className="h-full w-1/3 bg-[#00eaff] shadow-[0_0_15px_#00eaff]"
            />
          </motion.div>

          <p className="text-gray-300 text-sm tracking-wide">
            Running OWASP vulnerability checks…
          </p>
        </motion.div>
      )}

      {/* FINAL RESULT */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="panel cyber-border p-6"
        >
          <h2 className="text-xl font-bold text-[#00eaff] drop-shadow-[0_0_8px_#00eaff] mb-3">
            Scan Result
          </h2>

          {/* Pretty JSON Terminal Output */}
          <pre className="bg-black/40 p-4 rounded-lg text-[13px] leading-relaxed overflow-auto border border-[#00eaff]/20 shadow-[0_0_15px_#00eaff]/30">
{JSON.stringify(result, null, 2)}
          </pre>
        </motion.div>
      )}
    </div>
  );
}
