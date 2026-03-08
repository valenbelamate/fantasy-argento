import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { ALL_PLAYERS } from '../lib/players'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function Lobby({ session }) {
  const navigate = useNavigate()
  const [myLeagues, setMyLeagues] = useState([])
  const [newName, setNewName] = useState('')
  const [joinCode, setJoinCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [tab, setTab] = useState('crear')

  const username = session.user.user_metadata?.username || session.user.email

  useEffect(() => { loadLeagues() }, [])

  const loadLeagues = async () => {
    const { data } = await supabase
      .from('league_members')
      .select('league:leagues(id, name, code, status, manager_count)')
      .eq('user_id', session.user.id)
    if (data) setMyLeagues(data.map(d => d.league).filter(Boolean))
  }

  const createLeague = async () => {
    if (!newName.trim()) return setError('Ingresá un nombre para la liga')
    setLoading(true); setError('')
    const code = Math.random().toString(36).slice(2, 8).toUpperCase()

    const { data: league, error: err } = await supabase
      .from('leagues')
      .insert({ name: newName, code, created_by: session.user.id, status: 'waiting', manager_count: 1 })
      .select().single()

    if (err) { setError(err.message); setLoading(false); return }

    await supabase.from('league_members').insert({
      league_id: league.id, user_id: session.user.id, username, budget: 50, total_points: 0
    })

    setLoading(false)
    navigate(`/liga/${league.id}`)
  }

  const joinLeague = async () => {
    if (!joinCode.trim()) return setError('Ingresá el código de la liga')
    setLoading(true); setError('')

    const { data: league } = await supabase
      .from('leagues')
      .select('*')
      .eq('code', joinCode.toUpperCase())
      .single()

    if (!league) { setError('Código inválido, revisalo'); setLoading(false); return }
    if (league.manager_count >= 12) { setError('La liga está llena (máx 12 managers)'); setLoading(false); return }

    const { data: already } = await supabase
      .from('league_members')
      .select('id')
      .eq('league_id', league.id)
      .eq('user_id', session.user.id)
      .single()

    if (already) { navigate(`/liga/${league.id}`); return }

    await supabase.from('league_members').insert({
      league_id: league.id, user_id: session.user.id, username, budget: 50, total_points: 0
    })
    await supabase.from('leagues').update({ manager_count: league.manager_count + 1 }).eq('id', league.id)

    setLoading(false)
    navigate(`/liga/${league.id}`)
  }

  const startDraft = async (league) => {
    setLoading(true)
    const { data: members } = await supabase
      .from('league_members')
      .select('user_id')
      .eq('league_id', league.id)

    const shuffled = shuffle(ALL_PLAYERS)
    const perManager = Math.floor(shuffled.length / members.length)

    for (let i = 0; i < members.length; i++) {
      const slice = shuffled.slice(i * perManager, (i + 1) * perManager)
      const rows = slice.map(p => ({
        league_id: league.id,
        user_id: members[i].user_id,
        player_id: p.id,
        player_data: p
      }))
      await supabase.from('squads').insert(rows)
    }

    await supabase.from('leagues').update({ status: 'active' }).eq('id', league.id)
    setLoading(false)
    navigate(`/liga/${league.id}`)
  }

  const S = {
    page: { minHeight:'100vh', background:'#060910', color:'#fff', fontFamily:"'DM Sans', sans-serif", padding:'0 0 40px' },
    header: { background:'#0a0f1a', borderBottom:'1px solid #1e293b', padding:'16px 20px', display:'flex', alignItems:'center', justifyContent:'space-between' },
    title: { fontFamily:"'Bebas Neue', sans-serif", fontSize:24, letterSpacing:3, color:'#e8c94a' },
    inner: { maxWidth:600, margin:'0 auto', padding:'24px 16px' },
    card: { background:'#0f172a', border:'1px solid #1e293b', borderRadius:14, padding:24, marginBottom:16 },
    input: { width:'100%', background:'#1e293b', border:'1px solid #334155', borderRadius:8, padding:'12px 16px', color:'#fff', fontSize:15, marginBottom:12, outline:'none', boxSizing:'border-box', fontFamily:"'DM Sans', sans-serif" },
    btn: { width:'100%', padding:14, background:'#e8c94a', color:'#0a0a0f', border:'none', borderRadius:10, fontSize:18, fontWeight:800, cursor:'pointer', fontFamily:"'Bebas Neue', sans-serif", letterSpacing:1 },
    err: { background:'#ef444422', border:'1px solid #ef4444', color:'#ef4444', borderRadius:8, padding:'10px 14px', fontSize:13, marginBottom:12 },
  }

  return (
    <div style={S.page}>
      <div style={S.header}>
        <div>
          <div style={S.title}>🇦🇷 FANTASY ARGENTO</div>
          <div style={{ fontSize:12, color:'#475569' }}>Hola, <b style={{ color:'#e8c94a' }}>{username}</b></div>
        </div>
        <button onClick={() => supabase.auth.signOut()} style={{ background:'#1e293b', color:'#94a3b8', border:'1px solid #334155', borderRadius:8, padding:'8px 14px', cursor:'pointer', fontSize:13, fontWeight:700 }}>
          Salir
        </button>
      </div>

      <div style={S.inner}>
        {/* Mis ligas */}
        {myLeagues.length > 0 && (
          <div style={{ marginBottom:32 }}>
            <div style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:20, letterSpacing:3, color:'#e8c94a', marginBottom:14 }}>MIS LIGAS</div>
            {myLeagues.map(l => (
              <div key={l.id} style={{ ...S.card, display:'flex', alignItems:'center', gap:16 }}>
                <div style={{ fontSize:36 }}>🏆</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:800, fontSize:16 }}>{l.name}</div>
                  <div style={{ fontSize:12, color:'#64748b', marginTop:2 }}>
                    Código: <b style={{ color:'#e8c94a', letterSpacing:2 }}>{l.code}</b> · {l.manager_count} managers · {l.status === 'waiting' ? '⏳ Esperando' : '✅ Activa'}
                  </div>
                </div>
                <div style={{ display:'flex', gap:8 }}>
                  {l.status === 'waiting' && l.created_by === session.user.id && (
                    <button onClick={() => startDraft(l)} disabled={loading} style={{ padding:'8px 14px', background:'#10b981', color:'#fff', border:'none', borderRadius:8, fontWeight:800, cursor:'pointer', fontSize:13 }}>
                      ▶ Iniciar Draft
                    </button>
                  )}
                  <button onClick={() => navigate(`/liga/${l.id}`)} style={{ padding:'8px 14px', background:'#1e293b', color:'#e8c94a', border:'1px solid #334155', borderRadius:8, fontWeight:800, cursor:'pointer', fontSize:13 }}>
                    Entrar →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tabs crear / unirse */}
        <div style={{ display:'flex', background:'#1e293b', borderRadius:10, padding:4, marginBottom:20 }}>
          {[['crear','➕ Crear Liga'],['unirse','🔗 Unirse a Liga']].map(([id, label]) => (
            <button key={id} onClick={() => { setTab(id); setError('') }} style={{ flex:1, padding:'10px', border:'none', borderRadius:8, cursor:'pointer', fontWeight:800, fontSize:14, fontFamily:"'Bebas Neue', sans-serif", letterSpacing:1, background: tab===id ? '#e8c94a' : 'transparent', color: tab===id ? '#0a0a0f' : '#64748b', transition:'all 0.2s' }}>
              {label}
            </button>
          ))}
        </div>

        {error && <div style={S.err}>⚠️ {error}</div>}

        {tab === 'crear' && (
          <div style={S.card}>
            <div style={{ fontWeight:800, fontSize:15, marginBottom:16 }}>Nueva Liga Privada</div>
            <input style={S.input} placeholder="Nombre de la liga (ej: Los Pibes del Barrio)" value={newName} onChange={e => setNewName(e.target.value)} onKeyDown={e => e.key === 'Enter' && createLeague()} />
            <div style={{ fontSize:12, color:'#64748b', marginBottom:16 }}>
              Se generará un código único para invitar a tus amigos. El draft se inicia cuando vos lo decidas.
            </div>
            <button style={S.btn} onClick={createLeague} disabled={loading}>
              {loading ? 'Creando...' : 'CREAR LIGA →'}
            </button>
          </div>
        )}

        {tab === 'unirse' && (
          <div style={S.card}>
            <div style={{ fontWeight:800, fontSize:15, marginBottom:16 }}>Unirte con Código</div>
            <input style={S.input} placeholder="Código de 6 letras (ej: AB12CD)" value={joinCode} onChange={e => setJoinCode(e.target.value)} onKeyDown={e => e.key === 'Enter' && joinLeague()} maxLength={6} style={{ ...S.input, textTransform:'uppercase', letterSpacing:4, fontSize:18, textAlign:'center' }} />
            <div style={{ fontSize:12, color:'#64748b', marginBottom:16 }}>
              Pedile el código al creador de la liga.
            </div>
            <button style={S.btn} onClick={joinLeague} disabled={loading}>
              {loading ? 'Uniéndome...' : 'UNIRME →'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
