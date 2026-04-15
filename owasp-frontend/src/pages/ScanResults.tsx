// src/pages/ScanResults.tsx
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";

export default function ScanResults() {
  const { state } = useLocation();

  if (!state || !state.result) {
    return (
      <div className="panel p-6 text-center">
        <h2 className="text-xl font-semibold mb-2">No Scan Data</h2>
        <p className="text-gray-400">Run a scan first from the Start Scan page.</p>
      </div>
    );
  }

  const { target, result, vulnerabilities } = state.result;

  const severityColors: any = {
    Critical: "text-red-400 bg-red-500/20 border-red-600/30",
    High: "text-orange-400 bg-orange-500/20 border-orange-600/30",
    Medium: "text-yellow-300 bg-yellow-500/20 border-yellow-600/30",
    Low: "text-cyan-300 bg-cyan-500/20 border-cyan-600/30",
  };

  const severities = ["All", "Critical", "High", "Medium", "Low"];

  return (
    <div className="space-y-10">

      {/* ==========================
          TARGET + STATUS PANEL
      =========================== */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="panel p-6 cyber-border"
      >
        <h2 className="text-2xl font-bold mb-3 tracking-wide">Scan Result</h2>

        <div className="space-y-2">
          <div className="text-gray-300">
            <strong>Scan Target:</strong> {target}
          </div>

          <div className="text-gray-300">
            <strong>HTTP Status:</strong>{" "}
            <span className="text-neon font-semibold">{result.status}</span>
          </div>
        </div>
      </motion.div>


      {/* ==========================
          SEVERITY FILTER BUTTONS
      =========================== */}
      <FilterPanel vulnerabilities={vulnerabilities} severityColors={severityColors} />
    </div>
  );
}



/* =============================================================
   FILTER PANEL COMPONENT — Option C (Hacker Dashboard)
============================================================= */
const FilterPanel = ({ vulnerabilities, severityColors }: any) => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? vulnerabilities
      : vulnerabilities.filter((v: any) => v.severity === activeFilter);

  const severities = ["All", "Critical", "High", "Medium", "Low"];

  return (
    <div className="space-y-6">
      
      {/* FILTER BUTTONS */}
      <div className="flex gap-3 flex-wrap">
        {severities.map((sev) => (
          <button
            key={sev}
            onClick={() => setActiveFilter(sev)}
            className={`
              px-4 py-2 rounded-lg border backdrop-blur-md
              ${activeFilter === sev
                ? "bg-neon/20 border-neon text-neon shadow-lg"
                : "border-white/10 text-gray-300 hover:bg-white/5"}
            `}
          >
            {sev}
          </button>
        ))}
      </div>

      {/* VULNERABILITY LIST DISPLAY */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-4"
      >
        {filtered.length === 0 && (
          <div className="text-gray-400 text-sm">No vulnerabilities found.</div>
        )}

        {filtered.map((v: any, i: number) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`
              panel p-5 border-l-4
              ${severityColors[v.severity]}
            `}
          >
            <h3 className="text-lg font-bold tracking-wide">{v.name}</h3>
            <div className="text-sm opacity-80 mt-1">{v.description}</div>

            <div className="mt-3 inline-block px-3 py-1 text-xs border rounded-full bg-white/5">
              Severity: <strong>{v.severity}</strong>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
