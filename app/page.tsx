import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#0F2340] text-white px-6">
      <div className="max-w-2xl text-center space-y-6">
        <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm font-medium text-sky-300">
          Climate Risk Intelligence
        </div>
        <h1 className="text-5xl font-bold tracking-tight">
          Altitude
        </h1>
        <p className="text-xl text-gray-300">
          Evaluate physical climate risks across your real asset portfolio — floods, heat, droughts, and more.
        </p>
        <div className="flex gap-4 justify-center pt-4">
          <Link
            href="/dashboard"
            className="bg-sky-500 hover:bg-sky-400 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Open Dashboard
          </Link>
          <button className="border border-white/30 hover:border-white/60 text-white px-6 py-3 rounded-lg transition-colors">
            Request a Demo
          </button>
        </div>
      </div>
    </main>
  );
}
