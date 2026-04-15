import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { FiTrendingUp, FiAlertTriangle, FiClock } from "react-icons/fi";

/**
 * Dashboard.tsx (premium + defensive)
 * - Restores charts (Recharts AreaChart)
 * - Safe handling for undefined / 422 responses
 * - Loading + error states
 */

/* ---------- Types ---------- */
type ActivityPoint = {
  date: string;
  scans: number;
};

type VulnerabilityItem = {
  name: string;
  severity: "Critical" | "High" | "Medium" | "Low" | string;
  description?: string;
};

type StatsResponse = {
  severity?: {
    Critical?: number;
    High?: number;
    Medium?: number;
    Low?: number;
    [k: string]: number | undefined;
  };
  activity?: ActivityPoint[];
  [k: string]: any;
};

type LatestResp = VulnerabilityItem[];

/* ---------- axios instance ---------- */
const API_BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";
const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

/* ---------- Helper: aggregateActivity ---------- */
function aggregateActivity(points: ActivityPoint[]) {
  const map = new Map<string, number>();
  for (const p of points || []) {
    const d = p.date || "unknown";
    map.set(d, (map.get(d) || 0) + (p.scans || 1));
  }
  const arr = Array.from(map.entries()).map(([date, scans]) => ({ date, scans }));
  return arr.slice(-14); // last 14 points
}

/* ---------- Dashboard Component ---------- */
export default function Dashboard(): JSX.Element {
  const [loading, setLoading] = useState<boolean>(true);
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [latest, setLatest] = useState<LatestResp>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const [sResp, lResp] = await Promise.all([
          api.get<StatsResponse>("/scans/stats"),
          api.get<LatestResp>("/scans/latest?limit=6"),
        ]);

        if (cancelled) return;

        setStats(sResp?.data ?? {});
        setLatest(Array.isArray(lResp?.data) ? lResp.data : []);
      } catch (err: any) {
        console.error("Dashboard fetch error:", err);
        // Prefer useful server info when available
        if (err?.response?.data) {
          console.warn("Server response:", err.response.status, err.response.data);
          setError(JSON.stringify(err.response.data));
        } else {
          setError(err?.message ?? "Unknown error");
        }
        // keep UI safe
        if (!cancelled) {
          setStats({});
          setLatest([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    const interval = setInterval(load, 25000); // refresh every 25s
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  // Defensive reads from stats
  const severity = stats?.severity ?? {};
  const critical = Number(severity?.Critical ?? 0);
  const high = Number(severity?.High ?? 0);
  const medium = Number(severity?.Medium ?? 0);
  const low = Number(severity?.Low ?? 0);

  const totalScans = critical + high + medium + low;
  const highRisk = critical + high;
  const activityRaw = stats?.activity ?? [];
  const chartData = aggregateActivity(activityRaw);

  const lastScanLabel = latest.length > 0 ? latest[0].name ?? `#${latest[0].name}` : "No scans";

  return (
    <div className="space-y-10">
      {/* TOP METRIC CARDS */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {/* Total Scans */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="panel p-6 hero hover-lift relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-600/10 blur-2xl rounded-full"></div>

          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-300">Total Scans</div>
              <div className="text-4xl font-extrabold mt-2 tracking-tight">
                {loading ? "…" : totalScans}
              </div>
            </div>

            <div className="p-3 rounded-lg bg-white/10">
              <FiTrendingUp className="w-6 h-6 text-purple-300" />
            </div>
          </div>

          <div className="text-xs text-gray-400 mt-4">Last 30 days</div>
        </motion.div>

        {/* High Risk Issues */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="panel p-6 hover-lift relative overflow-hidden"
        >
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-red-600/10 blur-xl rounded-full"></div>

          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-300">High Risk Issues</div>
              <div className="text-4xl font-extrabold mt-2 tracking-tight text-red-400">
                {loading ? "…" : highRisk}
              </div>
            </div>

            <div className="p-3 rounded-lg bg-white/10">
              <FiAlertTriangle className="w-6 h-6 text-red-400" />
            </div>
          </div>

          <div className="text-xs text-gray-400 mt-4">Needs Immediate Attention</div>
        </motion.div>

        {/* Last Scan */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="panel p-6 hover-lift relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-24 h-24 bg-cyan-600/10 blur-xl rounded-full"></div>

          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-300">Last Scan</div>
              <div className="text-xl font-semibold mt-2">{loading ? "…" : lastScanLabel}</div>
            </div>

            <div className="p-3 rounded-lg bg-white/10">
              <FiClock className="w-6 h-6 text-cyan-300" />
            </div>
          </div>

          <div className="text-xs text-gray-400 mt-4">example.com</div>
        </motion.div>
      </motion.div>

      {/* LOWER GRID — Vulnerabilities + Chart */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.06 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Latest Vulnerabilities */}
        <div className="panel p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="font-semibold text-lg">Latest Vulnerabilities</div>
            <div className="text-xs text-gray-400">Severity</div>
          </div>

          {loading ? (
            <div className="space-y-3">
              <div className="h-12 rounded skeleton" />
              <div className="h-12 rounded skeleton" />
              <div className="h-12 rounded skeleton" />
            </div>
          ) : error ? (
            <div className="text-red-300 break-words">{error}</div>
          ) : latest.length === 0 ? (
            <div className="text-gray-400">No vulnerabilities found yet.</div>
          ) : (
            <div className="space-y-4">
              {latest.map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.015, x: 4 }}
                  className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 transition"
                >
                  <div>
                    <div className="font-medium">{item.name}</div>
                    <div className="text-xs text-gray-400">{item.description}</div>
                  </div>
                  <div
                    className={`badge ${
                      item.severity === "High" || item.severity === "Critical"
                        ? "badge-danger"
                        : item.severity === "Medium"
                        ? "badge-warning"
                        : "badge-success"
                    }`}
                  >
                    {item.severity}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Scan Activity Chart */}
        <div className="panel p-6 relative overflow-hidden">
          <div className="font-semibold mb-4 text-lg">Scan Activity</div>

          <div className="h-52 rounded-lg p-3">
            {loading ? (
              <div className="h-full w-full flex items-center justify-center text-gray-400">
                Loading chart…
              </div>
            ) : chartData && chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.9} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid strokeDasharray="3 3" opacity={0.06} />
                  <XAxis dataKey="date" tick={{ fill: "#9aa3b2" }} />
                  <YAxis tick={{ fill: "#9aa3b2" }} allowDecimals={false} />
                  <Tooltip contentStyle={{ background: "#0b1220", border: "none" }} />
                  <Area
                    type="monotone"
                    dataKey="scans"
                    stroke="#7c3aed"
                    strokeWidth={2}
                    fill="url(#colorScans)"
                    activeDot={{ r: 5 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full flex items-center justify-center text-gray-400">
                No activity yet.
              </div>
            )}
          </div>

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-16 bg-purple-600/10 blur-2xl"></div>
        </div>
      </motion.div>
    </div>
  );
}
