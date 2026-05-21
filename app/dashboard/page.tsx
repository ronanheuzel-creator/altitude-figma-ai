import RiskCard from "@/components/RiskCard";
import Sidebar from "@/components/Sidebar";

const assets = [
  { name: "Paris Office Tower", location: "Paris, FR", flood: 72, heat: 85, drought: 40, overall: "high" },
  { name: "Lyon Logistics Hub", location: "Lyon, FR", flood: 45, heat: 60, drought: 55, overall: "medium" },
  { name: "Bordeaux Warehouse", location: "Bordeaux, FR", flood: 88, heat: 70, drought: 65, overall: "high" },
  { name: "Marseille Data Center", location: "Marseille, FR", flood: 30, heat: 92, drought: 80, overall: "high" },
  { name: "Lille Retail Park", location: "Lille, FR", flood: 55, heat: 35, drought: 25, overall: "medium" },
  { name: "Nantes Mixed-Use", location: "Nantes, FR", flood: 68, heat: 42, drought: 30, overall: "medium" },
];

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Portfolio Risk Overview</h1>
          <p className="text-gray-500 mt-1">Physical climate risk scores across your asset portfolio</p>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <p className="text-sm text-gray-500">Total Assets</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">6</p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <p className="text-sm text-gray-500">High Risk</p>
            <p className="text-3xl font-bold text-red-600 mt-1">3</p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <p className="text-sm text-gray-500">Medium Risk</p>
            <p className="text-3xl font-bold text-amber-500 mt-1">3</p>
          </div>
        </div>

        {/* Asset grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {assets.map((asset) => (
            <RiskCard key={asset.name} {...asset} />
          ))}
        </div>
      </main>
    </div>
  );
}
