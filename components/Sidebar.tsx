import Link from "next/link";

const nav = [
  { label: "Dashboard", href: "/dashboard", icon: "▦" },
  { label: "Assets", href: "/assets", icon: "⬡" },
  { label: "Reports", href: "/reports", icon: "⊞" },
  { label: "Settings", href: "/settings", icon: "⚙" },
];

export default function Sidebar() {
  return (
    <aside className="w-60 bg-[#0F2340] text-white flex flex-col min-h-screen">
      <div className="px-6 py-5 border-b border-white/10">
        <span className="text-xl font-bold tracking-tight">Altitude</span>
        <span className="ml-2 text-xs text-sky-400 font-medium">BETA</span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {nav.map(({ label, href, icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <span className="text-base">{icon}</span>
            {label}
          </Link>
        ))}
      </nav>
      <div className="px-4 py-4 border-t border-white/10">
        <p className="text-xs text-white/40">Vesta Digital · 2026</p>
      </div>
    </aside>
  );
}
