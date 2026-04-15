// src/components/SeverityPie.tsx
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
} from "recharts";

type PieData = { name: string; value: number; fill?: string }[];

export default function SeverityPie({ data }: { data?: PieData }) {
  const fallback: PieData = [
    { name: "Critical", value: 2, fill: "#fb7185" }, // red
    { name: "High", value: 5, fill: "#fb923c" }, // orange
    { name: "Medium", value: 8, fill: "#fbbf24" }, // yellow
    { name: "Low", value: 12, fill: "#34d399" }, // green
  ];

  const pieData = (data && data.length > 0) ? data : fallback;

  return (
    <div className="panel p-4">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-sm text-gray-300">Vulnerabilities by Severity</div>
          <div className="text-lg font-semibold">Severity Distribution</div>
        </div>
      </div>

      <div style={{ width: "100%", height: 240 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={48}
              outerRadius={82}
              paddingAngle={2}
              label
            >
              {pieData.map((entry, i) => (
                <Cell key={entry.name} fill={entry.fill || ["#fb7185","#fb923c","#fbbf24","#34d399"][i % 4]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
