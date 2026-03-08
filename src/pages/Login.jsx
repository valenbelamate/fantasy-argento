import { useState } from 'react'
import { supabase } from '../lib/supabase'

const S = {
  page: { minHeight:'100vh', background:'radial-gradient(ellipse at 20% 50%, #0c1a0e 0%, #060910 60%)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'DM Sans', sans-serif" },
  box: { background:'#0f172a', border:'1px solid #1e293b', borderRadius:16, padding:32, width:'100%', maxWidth:400 },
  label: { fontSize:12, color:'#64748b', letterSpacing:2, display:'block', marginBottom:8, textTransform:'uppercase' },
  input: { width:'100%', background:'#1e293b', border:'1px solid #334155', borderRadius:8, padding:'12px 16px', color:'#fff', fontSize:15, marginBottom:16, outline:'none', boxSizing:'border-box', fontFamily:"'DM Sans', sans-serif" },
  btn: { width:'100%', padding:14, background:'#e8c94a', color:'#0a0a0f', border:'none', borderRadius:10, fontSize:17, fontWeight:800, cursor:'pointer', letterSpacing:1, fontFamily:"'Bebas Neue', sans-serif" },
  btnSecondary: { width:'100%', padding:14, background:'transparent', color:'#e8c94a', border:'1px solid #e8c94a', borderRadius:10, fontSize:17, fontWeight:800, cursor:'pointer', letterSpacing:1, marginTop:10, fontFamily:"'Bebas Neue', sans-serif" },
  err: { background:'#ef444422', border:'1px solid #ef4444', color:'#ef4444', borderRadius:8, padding:'10px 14px', fontSize:13, marginBottom:16 },
  ok: { background:'#10b98122', border:'1px solid #10b981', color:'#10b981', borderRadius:8, padding:'10px 14px', fontSize:13, marginBottom:16 },
}

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [mode, setMode] = useState('login') // login | register
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [ok, setOk] = useState('')

  const handleLogin = async () => {
    setLoading(true); setError(''); setOk('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError(error.message)
    setLoading(false)
  }

  const handleRegister = async () => {
    if (!username.trim()) return setError('Ingresá tu nombre de manager')
    setLoading(true); setError(''); setOk('')
    const { data, error } = await supabase.auth.signUp({
      email, password,
      options: { data: { username } }
    })
    if (error) { setError(error.message); setLoading(false); return }
    if (data.user) {
      await supabase.from('profiles').upsert({ id: data.user.id, username })
      setOk('¡Registrado! Revisá tu email para confirmar.')
    }
    setLoading(false)
  }

  return (
    <div style={S.page}>
      <div style={{ textAlign:'center', width:'100%', maxWidth:400, padding:'0 16px' }}>
        <div style={{ fontSize:64, marginBottom:8 }}>🇦🇷</div>
        <h1 style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:52, letterSpacing:4, color:'#e8c94a', margin:'0 0 4px' }}>FANTASY</h1>
        <h2 style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:26, letterSpacing:8, color:'#fff', margin:'0 0 32px', fontWeight:400 }}>ARGENTO</h2>

        <div style={S.box}>
          <div style={{ display:'flex', marginBottom:24, background:'#1e293b', borderRadius:8, padding:4 }}>
            {['login','register'].map(m => (
              <button key={m} onClick={() => { setMode(m); setError(''); setOk('') }} style={{ flex:1, padding:'8px', border:'none', borderRadius:6, cursor:'pointer', fontWeight:800, fontSize:13, fontFamily:"'Bebas Neue', sans-serif", letterSpacing:1, background: mode===m ? '#e8c94a' : 'transparent', color: mode===m ? '#0a0a0f' : '#64748b', transition:'all 0.2s' }}>
                {m === 'login' ? 'INGRESAR' : 'REGISTRARSE'}
              </button>
            ))}
          </div>

          {error && <div style={S.err}>⚠️ {error}</div>}
          {ok && <div style={S.ok}>✅ {ok}</div>}

          {mode === 'register' && (
            <>
              <label style={S.label}>Nombre de Manager</label>
              <input style={S.input} placeholder="Ej: El Tano" value={username} onChange={e => setUsername(e.target.value)} />
            </>
          )}

          <label style={S.label}>Email</label>
          <input style={S.input} type="email" placeholder="tu@email.com" value={email} onChange={e => setEmail(e.target.value)} />

          <label style={S.label}>Contraseña</label>
          <input style={S.input} type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && (mode === 'login' ? handleLogin() : handleRegister())} />

          <button style={S.btn} onClick={mode === 'login' ? handleLogin : handleRegister} disabled={loading}>
            {loading ? 'Cargando...' : mode === 'login' ? 'ENTRAR →' : 'CREAR CUENTA →'}
          </button>
        </div>
      </div>
    </div>
  )
}
