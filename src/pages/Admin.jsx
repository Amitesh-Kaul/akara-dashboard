import { useState, useEffect } from "react"
import { supabase } from "../lib/supabase"

const M = { fontFamily: "'Space Mono', monospace" }
const S = { fontFamily: "'Cormorant Garamond', serif" }
const I = { fontFamily: "'Inter', sans-serif" }

const TABS = ["Projects", "Clients", "Revenue"]

export default function Admin({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState("Projects")
  const [projects, setProjects] = useState([])
  const [clients, setClients] = useState([])
  const [revenue, setRevenue] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)

  // Project form state
  const [form, setForm] = useState({
    title: "", client: "", service: "UI Design",
    value: "", status: "In Progress", location: ""
  })

  // Client form state
  const [clientForm, setClientForm] = useState({
    name: "", country: "", flag: "", total_value: ""
  })

  // Revenue form state
  const [revenueForm, setRevenueForm] = useState({
    month: "", year: new Date().getFullYear(), amount: ""
  })

  useEffect(() => { fetchAll() }, [])

  const fetchAll = async () => {
    setLoading(true)
    const [p, c, r] = await Promise.all([
      supabase.from("projects").select("*").order("created_at", { ascending: false }),
      supabase.from("clients").select("*").order("created_at", { ascending: false }),
      supabase.from("revenue").select("*").order("created_at", { ascending: false }),
    ])
    if (p.data) setProjects(p.data)
    if (c.data) setClients(c.data)
    if (r.data) setRevenue(r.data)
    setLoading(false)
  }

  const addProject = async (e) => {
    e.preventDefault()
    const { error } = await supabase.from("projects").insert([{ ...form, value: parseFloat(form.value) }])
    if (!error) { fetchAll(); setShowForm(false); setForm({ title: "", client: "", service: "UI Design", value: "", status: "In Progress", location: "" }) }
  }

  const addClient = async (e) => {
    e.preventDefault()
    const { error } = await supabase.from("clients").insert([{ ...clientForm, total_value: parseFloat(clientForm.total_value) }])
    if (!error) { fetchAll(); setShowForm(false); setClientForm({ name: "", country: "", flag: "", total_value: "" }) }
  }

  const addRevenue = async (e) => {
    e.preventDefault()
    const { error } = await supabase.from("revenue").insert([{ ...revenueForm, amount: parseFloat(revenueForm.amount), year: parseInt(revenueForm.year) }])
    if (!error) { fetchAll(); setShowForm(false); setRevenueForm({ month: "", year: new Date().getFullYear(), amount: "" }) }
  }

  const deleteItem = async (table, id) => {
    await supabase.from(table).delete().eq("id", id)
    fetchAll()
  }

  const statusColor = (s) => {
    if (s === "Completed") return "text-green-400 bg-green-400/10"
    if (s === "In Progress") return "text-yellow-400 bg-yellow-400/10"
    return "text-blue-400 bg-blue-400/10"
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white" style={I}>

      {/* Header */}
      <header className="border-b border-white/5 bg-[#0f0f0f] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <svg width="24" height="24" viewBox="0 0 48 48" fill="none">
            <polygon points="24,4 44,40 4,40" fill="none" stroke="#C9A84C" strokeWidth="2.5" strokeLinejoin="round"/>
            <circle cx="24" cy="24" r="3" fill="#C9A84C"/>
          </svg>
          <span className="text-[#C9A84C] text-sm" style={M}>AKARA ADMIN</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-white/30 text-xs" style={M}>{user?.email}</span>
          <button onClick={onLogout}
            className="text-xs border border-white/10 px-4 py-2 text-white/40 hover:border-red-400/30 hover:text-red-400 transition-all" style={M}>
            LOGOUT
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* Page title */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-[#C9A84C] text-xs tracking-[3px] uppercase mb-1" style={M}>Admin Panel</p>
            <h1 className="text-4xl font-light" style={S}>Manage Content</h1>
          </div>
          <button onClick={() => setShowForm(!showForm)}
            className="px-6 py-3 bg-[#C9A84C] text-black text-xs font-medium hover:bg-[#b8973d] transition-all" style={M}>
            {showForm ? "CANCEL" : `+ ADD ${activeTab.slice(0, -1).toUpperCase()}`}
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b border-white/5">
          {TABS.map(tab => (
            <button key={tab} onClick={() => { setActiveTab(tab); setShowForm(false) }}
              className={`px-6 py-3 text-xs transition-all ${activeTab === tab ? "text-[#C9A84C] border-b-2 border-[#C9A84C]" : "text-white/30 hover:text-white/60"}`}
              style={M}>{tab}</button>
          ))}
        </div>

        {/* Add Form */}
        {showForm && activeTab === "Projects" && (
          <form onSubmit={addProject} className="border border-[#C9A84C]/20 bg-[#0f0f0f] p-6 mb-6 grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="text-white/30 text-xs block mb-2" style={M}>PROJECT TITLE</label>
              <input value={form.title} onChange={e => setForm({...form, title: e.target.value})}
                className="w-full bg-white/3 border border-white/10 px-3 py-2 text-white text-sm outline-none focus:border-[#C9A84C]/50" style={I} required placeholder="e.g. SaaS Dashboard"/>
            </div>
            <div>
              <label className="text-white/30 text-xs block mb-2" style={M}>CLIENT NAME</label>
              <input value={form.client} onChange={e => setForm({...form, client: e.target.value})}
                className="w-full bg-white/3 border border-white/10 px-3 py-2 text-white text-sm outline-none focus:border-[#C9A84C]/50" style={I} required placeholder="e.g. TechFlow Inc."/>
            </div>
            <div>
              <label className="text-white/30 text-xs block mb-2" style={M}>SERVICE</label>
              <select value={form.service} onChange={e => setForm({...form, service: e.target.value})}
                className="w-full bg-[#1a1a1a] border border-white/10 px-3 py-2 text-white text-sm outline-none focus:border-[#C9A84C]/50" style={I}>
                <option>UI Design</option>
                <option>Web Development</option>
                <option>QA Testing</option>
              </select>
            </div>
            <div>
              <label className="text-white/30 text-xs block mb-2" style={M}>VALUE ($)</label>
              <input value={form.value} onChange={e => setForm({...form, value: e.target.value})}
                className="w-full bg-white/3 border border-white/10 px-3 py-2 text-white text-sm outline-none focus:border-[#C9A84C]/50" style={I} required type="number" placeholder="e.g. 2400"/>
            </div>
            <div>
              <label className="text-white/30 text-xs block mb-2" style={M}>STATUS</label>
              <select value={form.status} onChange={e => setForm({...form, status: e.target.value})}
                className="w-full bg-[#1a1a1a] border border-white/10 px-3 py-2 text-white text-sm outline-none focus:border-[#C9A84C]/50" style={I}>
                <option>In Progress</option>
                <option>Completed</option>
                <option>Review</option>
              </select>
            </div>
            <div>
              <label className="text-white/30 text-xs block mb-2" style={M}>LOCATION</label>
              <input value={form.location} onChange={e => setForm({...form, location: e.target.value})}
                className="w-full bg-white/3 border border-white/10 px-3 py-2 text-white text-sm outline-none focus:border-[#C9A84C]/50" style={I} required placeholder="e.g. 🇺🇸 US"/>
            </div>
            <div className="col-span-2 md:col-span-3">
              <button type="submit" className="px-8 py-3 bg-[#C9A84C] text-black text-xs font-medium hover:bg-[#b8973d] transition-all" style={M}>
                SAVE PROJECT →
              </button>
            </div>
          </form>
        )}

        {showForm && activeTab === "Clients" && (
          <form onSubmit={addClient} className="border border-[#C9A84C]/20 bg-[#0f0f0f] p-6 mb-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="text-white/30 text-xs block mb-2" style={M}>CLIENT NAME</label>
              <input value={clientForm.name} onChange={e => setClientForm({...clientForm, name: e.target.value})}
                className="w-full bg-white/3 border border-white/10 px-3 py-2 text-white text-sm outline-none focus:border-[#C9A84C]/50" style={I} required placeholder="e.g. Bright Labs"/>
            </div>
            <div>
              <label className="text-white/30 text-xs block mb-2" style={M}>COUNTRY</label>
              <input value={clientForm.country} onChange={e => setClientForm({...clientForm, country: e.target.value})}
                className="w-full bg-white/3 border border-white/10 px-3 py-2 text-white text-sm outline-none focus:border-[#C9A84C]/50" style={I} required placeholder="e.g. United Kingdom"/>
            </div>
            <div>
              <label className="text-white/30 text-xs block mb-2" style={M}>FLAG EMOJI</label>
              <input value={clientForm.flag} onChange={e => setClientForm({...clientForm, flag: e.target.value})}
                className="w-full bg-white/3 border border-white/10 px-3 py-2 text-white text-sm outline-none focus:border-[#C9A84C]/50" style={I} required placeholder="e.g. 🇬🇧"/>
            </div>
            <div>
              <label className="text-white/30 text-xs block mb-2" style={M}>TOTAL VALUE ($)</label>
              <input value={clientForm.total_value} onChange={e => setClientForm({...clientForm, total_value: e.target.value})}
                className="w-full bg-white/3 border border-white/10 px-3 py-2 text-white text-sm outline-none focus:border-[#C9A84C]/50" style={I} required type="number" placeholder="e.g. 4800"/>
            </div>
            <div className="col-span-2 md:col-span-4">
              <button type="submit" className="px-8 py-3 bg-[#C9A84C] text-black text-xs font-medium hover:bg-[#b8973d] transition-all" style={M}>
                SAVE CLIENT →
              </button>
            </div>
          </form>
        )}

        {showForm && activeTab === "Revenue" && (
          <form onSubmit={addRevenue} className="border border-[#C9A84C]/20 bg-[#0f0f0f] p-6 mb-6 grid grid-cols-3 gap-4">
            <div>
              <label className="text-white/30 text-xs block mb-2" style={M}>MONTH</label>
              <input value={revenueForm.month} onChange={e => setRevenueForm({...revenueForm, month: e.target.value})}
                className="w-full bg-white/3 border border-white/10 px-3 py-2 text-white text-sm outline-none focus:border-[#C9A84C]/50" style={I} required placeholder="e.g. January"/>
            </div>
            <div>
              <label className="text-white/30 text-xs block mb-2" style={M}>YEAR</label>
              <input value={revenueForm.year} onChange={e => setRevenueForm({...revenueForm, year: e.target.value})}
                className="w-full bg-white/3 border border-white/10 px-3 py-2 text-white text-sm outline-none focus:border-[#C9A84C]/50" style={I} required type="number" placeholder="e.g. 2024"/>
            </div>
            <div>
              <label className="text-white/30 text-xs block mb-2" style={M}>AMOUNT ($)</label>
              <input value={revenueForm.amount} onChange={e => setRevenueForm({...revenueForm, amount: e.target.value})}
                className="w-full bg-white/3 border border-white/10 px-3 py-2 text-white text-sm outline-none focus:border-[#C9A84C]/50" style={I} required type="number" placeholder="e.g. 4200"/>
            </div>
            <div className="col-span-3">
              <button type="submit" className="px-8 py-3 bg-[#C9A84C] text-black text-xs font-medium hover:bg-[#b8973d] transition-all" style={M}>
                SAVE REVENUE →
              </button>
            </div>
          </form>
        )}

        {/* Content */}
        {loading ? (
          <div className="text-center py-20 text-white/30" style={M}>LOADING...</div>
        ) : (
          <>
            {/* Projects Table */}
            {activeTab === "Projects" && (
              <div className="border border-white/5 bg-[#0f0f0f]">
                {projects.length === 0 ? (
                  <div className="text-center py-16 text-white/20" style={M}>No projects yet. Add your first one above.</div>
                ) : (
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/5">
                        {["Title", "Client", "Service", "Value", "Location", "Status", ""].map(h => (
                          <th key={h} className="text-left px-5 py-3 text-white/20 text-xs font-normal" style={M}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {projects.map(p => (
                        <tr key={p.id} className="border-b border-white/5 hover:bg-white/2">
                          <td className="px-5 py-4 text-sm text-white/70" style={I}>{p.title}</td>
                          <td className="px-5 py-4 text-sm text-white/50" style={I}>{p.client}</td>
                          <td className="px-5 py-4 text-sm text-white/40" style={M}>{p.service}</td>
                          <td className="px-5 py-4 text-sm text-[#C9A84C]" style={M}>${p.value.toLocaleString()}</td>
                          <td className="px-5 py-4 text-sm text-white/40" style={I}>{p.location}</td>
                          <td className="px-5 py-4">
                            <span className={`text-xs px-3 py-1 rounded-full ${statusColor(p.status)}`} style={M}>{p.status}</span>
                          </td>
                          <td className="px-5 py-4">
                            <button onClick={() => deleteItem("projects", p.id)}
                              className="text-xs text-red-400/50 hover:text-red-400 transition-colors" style={M}>DELETE</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {/* Clients Table */}
            {activeTab === "Clients" && (
              <div className="border border-white/5 bg-[#0f0f0f]">
                {clients.length === 0 ? (
                  <div className="text-center py-16 text-white/20" style={M}>No clients yet. Add your first one above.</div>
                ) : (
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/5">
                        {["Client", "Country", "Total Value", ""].map(h => (
                          <th key={h} className="text-left px-5 py-3 text-white/20 text-xs font-normal" style={M}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {clients.map(c => (
                        <tr key={c.id} className="border-b border-white/5 hover:bg-white/2">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <span className="text-xl">{c.flag}</span>
                              <span className="text-sm text-white/70" style={I}>{c.name}</span>
                            </div>
                          </td>
                          <td className="px-5 py-4 text-sm text-white/40" style={I}>{c.country}</td>
                          <td className="px-5 py-4 text-sm text-[#C9A84C]" style={M}>${c.total_value.toLocaleString()}</td>
                          <td className="px-5 py-4">
                            <button onClick={() => deleteItem("clients", c.id)}
                              className="text-xs text-red-400/50 hover:text-red-400 transition-colors" style={M}>DELETE</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {/* Revenue Table */}
            {activeTab === "Revenue" && (
              <div className="border border-white/5 bg-[#0f0f0f]">
                {revenue.length === 0 ? (
                  <div className="text-center py-16 text-white/20" style={M}>No revenue entries yet. Add your first one above.</div>
                ) : (
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/5">
                        {["Month", "Year", "Amount", ""].map(h => (
                          <th key={h} className="text-left px-5 py-3 text-white/20 text-xs font-normal" style={M}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {revenue.map(r => (
                        <tr key={r.id} className="border-b border-white/5 hover:bg-white/2">
                          <td className="px-5 py-4 text-sm text-white/70" style={I}>{r.month}</td>
                          <td className="px-5 py-4 text-sm text-white/40" style={M}>{r.year}</td>
                          <td className="px-5 py-4 text-sm text-[#C9A84C]" style={M}>${r.amount.toLocaleString()}</td>
                          <td className="px-5 py-4">
                            <button onClick={() => deleteItem("revenue", r.id)}
                              className="text-xs text-red-400/50 hover:text-red-400 transition-colors" style={M}>DELETE</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}