import { useState, useEffect } from "react"
import { supabase } from "./lib/supabase"
import Login from "./pages/Login"
import Admin from "./pages/Admin"
import Dashboard from "./pages/Dashboard"

export default function App() {
  const [user, setUser] = useState(null)
  const [view, setView] = useState("dashboard")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setUser(null)
    setView("dashboard")
  }

  if (loading) return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
      <div className="text-[#C9A84C] text-xs" style={{fontFamily: "'Space Mono', monospace"}}>LOADING...</div>
    </div>
  )

  return (
    <div>
      {/* Admin toggle button */}
      <div className="fixed bottom-6 right-6 z-50">
        {user ? (
          <div className="flex gap-2">
            <button onClick={() => setView(view === "admin" ? "dashboard" : "admin")}
              className="bg-[#C9A84C] text-black text-xs px-4 py-2 hover:bg-[#b8973d] transition-all"
              style={{fontFamily: "'Space Mono', monospace"}}>
              {view === "admin" ? "VIEW DASHBOARD" : "ADMIN PANEL"}
            </button>
          </div>
        ) : (
          <button onClick={() => setView("login")}
            className="bg-[#C9A84C]/10 border border-[#C9A84C]/30 text-[#C9A84C] text-xs px-4 py-2 hover:bg-[#C9A84C]/20 transition-all"
            style={{fontFamily: "'Space Mono', monospace"}}>
            ADMIN LOGIN
          </button>
        )}
      </div>

      {view === "login" && !user && <Login onLogin={(u) => { setUser(u); setView("admin") }}/>}
      {view === "admin" && user && <Admin user={user} onLogout={handleLogout}/>}
      {view === "dashboard" && <Dashboard />}
    </div>
  )
}