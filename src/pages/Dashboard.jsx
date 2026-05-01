import { useState } from "react";

const S = { fontFamily: "'Cormorant Garamond', serif" };
const M = { fontFamily: "'Space Mono', monospace" };
const I = { fontFamily: "'Inter', sans-serif" };

const revenueData = [
  { month: "Jan", revenue: 4200, projects: 3 },
  { month: "Feb", revenue: 5800, projects: 4 },
  { month: "Mar", revenue: 4900, projects: 3 },
  { month: "Apr", revenue: 7200, projects: 6 },
  { month: "May", revenue: 6100, projects: 5 },
  { month: "Jun", revenue: 8900, projects: 7 },
  { month: "Jul", revenue: 7600, projects: 6 },
  { month: "Aug", revenue: 11200, projects: 9 },
  { month: "Sep", revenue: 9800, projects: 8 },
  { month: "Oct", revenue: 13400, projects: 11 },
  { month: "Nov", revenue: 12100, projects: 10 },
  { month: "Dec", revenue: 15800, projects: 13 },
];

const recentProjects = [
  { client: "TechFlow Inc.", service: "UI Design", value: "$2,400", status: "Completed", location: "🇺🇸 US" },
  { client: "Bright Labs", service: "Web Development", value: "$4,800", status: "In Progress", location: "🇬🇧 UK" },
  { client: "Nova Systems", service: "QA Testing", value: "$1,600", status: "Completed", location: "🇩🇪 EU" },
  { client: "Apex Digital", service: "UI Design", value: "$3,200", status: "Review", location: "🇺🇸 US" },
  { client: "Orion Media", service: "Web Development", value: "$5,600", status: "In Progress", location: "🇦🇺 AU" },
];

const STATS = [
  { label: "Total Revenue", value: "$107,200", change: "+24%", up: true },
  { label: "Active Projects", value: "8", change: "+3", up: true },
  { label: "Happy Clients", value: "34", change: "+6", up: true },
  { label: "Avg Project Value", value: "$3,840", change: "+12%", up: true },
];

const NAV = [
  { icon: "▣", label: "Dashboard" },
  { icon: "◈", label: "Projects" },
  { icon: "◉", label: "Clients" },
  { icon: "◎", label: "Revenue" },
  { icon: "◫", label: "Reports" },
  { icon: "⊙", label: "Settings" },
];

const statusColor = (status) => {
  if (status === "Completed") return "text-green-400 bg-green-400/10";
  if (status === "In Progress") return "text-yellow-400 bg-yellow-400/10";
  return "text-blue-400 bg-blue-400/10";
};

function AreaChart({ data }) {
  const W = 500, H = 160, pad = 30;
  const max = Math.max(...data.map(d => d.revenue));
  const points = data.map((d, i) => ({
    x: pad + (i / (data.length - 1)) * (W - pad * 2),
    y: pad + (1 - d.revenue / max) * (H - pad * 2),
  }));
  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const areaPath = `${linePath} L${points[points.length - 1].x},${H - pad} L${points[0].x},${H - pad} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-40">
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.4"/>
          <stop offset="100%" stopColor="#C9A84C" stopOpacity="0"/>
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75, 1].map(v => (
        <line key={v} x1={pad} y1={pad + (1 - v) * (H - pad * 2)}
          x2={W - pad} y2={pad + (1 - v) * (H - pad * 2)}
          stroke="#ffffff08" strokeWidth="1"/>
      ))}
      <path d={areaPath} fill="url(#areaGrad)"/>
      <path d={linePath} fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinejoin="round"/>
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3" fill="#C9A84C"/>
      ))}
      {data.map((d, i) => (
        <text key={i}
          x={pad + (i / (data.length - 1)) * (W - pad * 2)}
          y={H - 6} textAnchor="middle" fill="#ffffff30" fontSize="8">
          {d.month}
        </text>
      ))}
    </svg>
  );
}

function BarChart({ data }) {
  const W = 220, H = 160, pad = 20;
  const max = Math.max(...data.map(d => d.projects));
  const barW = (W - pad * 2) / data.length - 4;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-40">
      {data.map((d, i) => {
        const barH = ((d.projects / max) * (H - pad * 2));
        const x = pad + i * ((W - pad * 2) / data.length) + 2;
        const y = H - pad - barH;
        return (
          <g key={i}>
            <rect x={x} y={y} width={barW} height={barH}
              fill="#C9A84C" opacity="0.7" rx="2"/>
            <text x={x + barW / 2} y={H - 6}
              textAnchor="middle" fill="#ffffff30" fontSize="7">
              {d.month}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function Dashboard() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [hoveredProject, setHoveredProject] = useState(null);

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-white overflow-hidden" style={I}>

      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-56" : "w-16"} transition-all duration-300 bg-[#0f0f0f] border-r border-white/5 flex flex-col shrink-0`}>
        <div className="p-4 border-b border-white/5 flex items-center gap-3">
          <svg width="24" height="24" viewBox="0 0 48 48" fill="none" className="shrink-0">
            <polygon points="24,4 44,40 4,40" fill="none" stroke="#C9A84C" strokeWidth="2.5" strokeLinejoin="round"/>
            <circle cx="24" cy="24" r="3" fill="#C9A84C"/>
          </svg>
          {sidebarOpen && <span className="text-[#C9A84C] text-sm" style={M}>AKARA</span>}
        </div>
        <nav className="flex-1 p-3 flex flex-col gap-1">
          {NAV.map((item) => (
            <button key={item.label} onClick={() => setActiveNav(item.label)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-left w-full
                ${activeNav === item.label
                  ? "bg-[#C9A84C]/10 text-[#C9A84C] border border-[#C9A84C]/20"
                  : "text-white/40 hover:text-white/70 hover:bg-white/5"}`}>
              <span className="text-base shrink-0">{item.icon}</span>
              {sidebarOpen && <span className="text-xs" style={M}>{item.label}</span>}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-white/5">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-7 h-7 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C] text-xs shrink-0" style={M}>A</div>
            {sidebarOpen && (
              <div>
                <p className="text-xs text-white/70" style={M}>Amitesh</p>
                <p className="text-xs text-white/30" style={M}>Admin</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <header className="sticky top-0 z-10 bg-[#0a0a0a]/90 backdrop-blur-sm border-b border-white/5 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-white/40 hover:text-white/70 transition-colors text-lg">☰</button>
            <div>
              <h1 className="text-xl font-light" style={S}>Dashboard</h1>
              <p className="text-white/30 text-xs" style={M}>Welcome back, Amitesh</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="border border-white/10 bg-white/3 px-4 py-2 flex items-center gap-2">
              <span className="text-white/30 text-xs">🔍</span>
              <input placeholder="Search..." className="bg-transparent text-xs text-white/50 outline-none w-32 placeholder-white/20" style={M}/>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C] text-xs" style={M}>A</div>
          </div>
        </header>

        <div className="p-6 space-y-6">

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="bg-[#0f0f0f] border border-white/5 p-5 hover:border-[#C9A84C]/20 transition-all duration-300 group">
                <p className="text-white/30 text-xs mb-3" style={M}>{stat.label}</p>
                <p className="text-2xl font-light text-white mb-2 group-hover:text-[#C9A84C] transition-colors" style={S}>{stat.value}</p>
                <span className="text-xs px-2 py-0.5 rounded-full text-green-400 bg-green-400/10" style={M}>↑ {stat.change}</span>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-[#0f0f0f] border border-white/5 p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-white/30 text-xs mb-1" style={M}>Revenue Overview</p>
                  <h2 className="text-xl font-light" style={S}>$107,200 this year</h2>
                </div>
                <span className="text-xs text-green-400 bg-green-400/10 px-3 py-1" style={M}>↑ 24%</span>
              </div>
              <AreaChart data={revenueData}/>
            </div>
            <div className="bg-[#0f0f0f] border border-white/5 p-5">
              <p className="text-white/30 text-xs mb-1" style={M}>Projects per Month</p>
              <h2 className="text-xl font-light mb-4" style={S}>85 total</h2>
              <BarChart data={revenueData}/>
            </div>
          </div>

          {/* Table */}
          <div className="bg-[#0f0f0f] border border-white/5">
            <div className="p-5 border-b border-white/5 flex items-center justify-between">
              <div>
                <p className="text-white/30 text-xs mb-1" style={M}>Recent Activity</p>
                <h2 className="text-xl font-light" style={S}>Latest Projects</h2>
              </div>
              <button className="text-xs text-[#C9A84C] border border-[#C9A84C]/30 px-4 py-2 hover:bg-[#C9A84C]/10 transition-all" style={M}>
                View All →
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    {["Client", "Service", "Value", "Location", "Status"].map((h) => (
                      <th key={h} className="text-left px-5 py-3 text-white/20 text-xs font-normal" style={M}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recentProjects.map((project, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/2 transition-colors group"
                      onMouseEnter={() => setHoveredProject(i)}
                      onMouseLeave={() => setHoveredProject(null)}>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center text-[#C9A84C] text-xs" style={M}>
                            {project.client[0]}
                          </div>
                          <span className="text-sm text-white/70 group-hover:text-white transition-colors" style={I}>{project.client}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-white/40" style={M}>{project.service}</td>
                      <td className="px-5 py-4 text-sm text-[#C9A84C]" style={M}>{project.value}</td>
                      <td className="px-5 py-4 text-sm text-white/40" style={I}>{project.location}</td>
                      <td className="px-5 py-4">
                        <span className={`text-xs px-3 py-1 rounded-full ${statusColor(project.status)}`} style={M}>{project.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="bg-[#0f0f0f] border border-white/5 p-5">
              <p className="text-white/30 text-xs mb-1" style={M}>Revenue by Service</p>
              <h2 className="text-xl font-light mb-5" style={S}>Breakdown</h2>
              {[
                { label: "Web Development", pct: 48, value: "$51,456" },
                { label: "UI Design", pct: 35, value: "$37,520" },
                { label: "QA Testing", pct: 17, value: "$18,224" },
              ].map((item) => (
                <div key={item.label} className="mb-4">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs text-white/50" style={M}>{item.label}</span>
                    <span className="text-xs text-[#C9A84C]" style={M}>{item.value}</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-[#C9A84C] rounded-full" style={{ width: `${item.pct}%` }}/>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#0f0f0f] border border-white/5 p-5">
              <p className="text-white/30 text-xs mb-1" style={M}>Top Clients</p>
              <h2 className="text-xl font-light mb-5" style={S}>By Revenue</h2>
              {[
                { name: "Bright Labs", value: "$4,800", flag: "🇬🇧" },
                { name: "Orion Media", value: "$5,600", flag: "🇦🇺" },
                { name: "Apex Digital", value: "$3,200", flag: "🇺🇸" },
                { name: "TechFlow Inc.", value: "$2,400", flag: "🇺🇸" },
              ].map((client, i) => (
                <div key={i} className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
                  <div className="flex items-center gap-3">
                    <span className="text-base">{client.flag}</span>
                    <span className="text-sm text-white/60" style={I}>{client.name}</span>
                  </div>
                  <span className="text-sm text-[#C9A84C]" style={M}>{client.value}</span>
                </div>
              ))}
            </div>

            <div className="bg-[#0f0f0f] border border-white/5 p-5">
              <p className="text-white/30 text-xs mb-1" style={M}>Quick Actions</p>
              <h2 className="text-xl font-light mb-5" style={S}>Shortcuts</h2>
              <div className="space-y-3">
                {[
                  { icon: "＋", label: "New Project", desc: "Start a new client project" },
                  { icon: "◈", label: "Add Client", desc: "Onboard a new client" },
                  { icon: "↗", label: "Send Invoice", desc: "Generate and send invoice" },
                  { icon: "◎", label: "View Reports", desc: "Monthly performance report" },
                ].map((action) => (
                  <button key={action.label}
                    className="w-full flex items-center gap-3 p-3 border border-white/5 hover:border-[#C9A84C]/30 hover:bg-[#C9A84C]/5 transition-all duration-200 text-left group">
                    <span className="text-[#C9A84C] text-lg w-6 text-center">{action.icon}</span>
                    <div>
                      <p className="text-xs text-white/70 group-hover:text-white transition-colors" style={M}>{action.label}</p>
                      <p className="text-xs text-white/25" style={I}>{action.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}