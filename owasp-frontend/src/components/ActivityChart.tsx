// src/components/ActivityChart.tsx
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
} from "recharts";

type ActivityPoint = { date: string; scans: number };

export default function ActivityChart({ data }: { data?: ActivityPoint[] }) {
  const fallback: ActivityPoint[] = [
    { date: "Mon", scans: 2 },
    { date: "Tue", scans: 5 },
    { date: "Wed", scans: 6 },
    { date: "Thu", scans: 4 },
    { date: "Fri", scans: 9 },
    { date: "Sat", scans: 7 },
    { date: "Sun", scans: 10 },
  ];
  const activity = data && data.length ? data : fallback;

  return (
    <div className="panel p-4">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-sm text-gray-300">Scan Activity</div>
          <div className="text-lg font-semibold">Scans over time</div>
        </div>
      </div>

      <div style={{ width: "100%", height: 220 }}>
        <ResponsiveContainer>
          <AreaChart data={activity} margin={{ top: 6, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="grad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.6}/>
                <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" opacity={0.06}/>
            <XAxis dataKey="date" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip />
            <Area type="monotone" dataKey="scans" stroke="#7c3aed" fill="url(#grad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
