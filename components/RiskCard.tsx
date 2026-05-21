type RiskLevel = "high" | "medium" | "low";

interface RiskCardProps {
  name: string;
  location: string;
  flood: number;
  heat: number;
  drought: number;
  overall: RiskLevel;
}

const riskColors: Record<RiskLevel, string> = {
  high: "bg-red-100 text-red-700 border-red-200",
  medium: "bg-amber-100 text-amber-700 border-amber-200",
  low: "bg-green-100 text-green-700 border-green-200",
};

const scoreBarColor = (score: number) => {
  if (score >= 70) return "bg-red-500";
  if (score >= 45) return "bg-amber-400";
  return "bg-green-500";
};

export default function RiskCard({ name, location, flood, heat, drought, overall }: RiskCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-gray-900">{name}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{location}</p>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${riskColors[overall]}`}>
          {overall}
        </span>
      </div>

      <div className="space-y-3">
        {[
          { label: "Flood", score: flood },
          { label: "Heat", score: heat },
          { label: "Drought", score: drought },
        ].map(({ label, score }) => (
          <div key={label}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">{label}</span>
              <span className="font-medium text-gray-900">{score}</span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${scoreBarColor(score)}`}
                style={{ width: `${score}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
