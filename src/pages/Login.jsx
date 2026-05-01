import { useState } from "react"
import { supabase } from "../lib/supabase"

const M = { fontFamily: "'Space Mono', monospace" }
const S = { fontFamily: "'Cormorant Garamond', serif" }
const I = { fontFamily: "'Inter', sans-serif" }

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      onLogin(data.user)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6" style={I}>
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-12">
          <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
            <polygon points="24,4 44,40 4,40" fill="none" stroke="#C9A84C" strokeWidth="2.5" strokeLinejoin="round"/>
            <circle cx="24" cy="24" r="3" fill="#C9A84C"/>
          </svg>
          <span className="text-[#C9A84C] text-xl" style={M}>AKARA</span>
        </div>

        {/* Card */}
        <div className="border border-white/10 bg-[#0f0f0f] p-8">
          <p className="text-[#C9A84C] text-xs tracking-[3px] uppercase mb-2" style={M}>Admin Access</p>
          <h1 className="text-3xl font-light mb-8 text-white" style={S}>Welcome back.</h1>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="text-white/30 text-xs block mb-2" style={M}>EMAIL</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/3 border border-white/10 px-4 py-3 text-white text-sm outline-none focus:border-[#C9A84C]/50 transition-colors placeholder-white/20"
                placeholder="you@example.com"
                style={I}
                required
              />
            </div>
            <div>
              <label className="text-white/30 text-xs block mb-2" style={M}>PASSWORD</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/3 border border-white/10 px-4 py-3 text-white text-sm outline-none focus:border-[#C9A84C]/50 transition-colors placeholder-white/20"
                placeholder="••••••••"
                style={I}
                required
              />
            </div>

            {error && (
              <p className="text-red-400 text-xs border border-red-400/20 bg-red-400/5 px-4 py-3" style={M}>
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C9A84C] text-black py-3 text-sm font-medium hover:bg-[#b8973d] transition-all duration-200 disabled:opacity-50"
              style={M}>
              {loading ? "SIGNING IN..." : "SIGN IN →"}
            </button>
          </form>
        </div>

        <p className="text-center text-white/20 text-xs mt-6" style={M}>
          Akara Technologies Admin Panel
        </p>
      </div>
    </div>
  )
}