import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
import Login from './pages/Login'
import Lobby from './pages/Lobby'
import League from './pages/League'

export default function App() {
  const [session, setSession] = useState(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => subscription.unsubscribe()
  }, [])

  if (session === undefined) return (
    <div style={{ minHeight:'100vh', background:'#060910', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div style={{ fontSize:48, animation:'spin 1s linear infinite' }}>⚽</div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )

  return (
    <Routes>
      <Route path="/login" element={!session ? <Login /> : <Navigate to="/" />} />
      <Route path="/" element={session ? <Lobby session={session} /> : <Navigate to="/login" />} />
      <Route path="/liga/:id" element={session ? <League session={session} /> : <Navigate to="/login" />} />
    </Routes>
  )
}
