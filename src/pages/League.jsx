import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { ALL_PLAYERS, POS_COLOR, POS_EMOJI } from '../lib/players'

function PitchPlayer({ player, onClick }) {
  return (
    <div onClick={onClick} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:3, cursor:onClick?'pointer':'default' }}>
      <div style={{ width:58, height:58, borderRadius:'50%', background:`linear-gradient(135deg, ${POS_COLOR[player.pos]}44, ${POS_COLOR[player.pos]}11)`, border:`2px solid ${POS_COLOR[player.pos]}`, display:'flex', alignItems:'center', justifyContent:'center', boxShadow:`0 0 14px ${POS_COLOR[player.pos]}44`, overflow:'hidden', position:'relative' }}>
        {player.photo ? <img src={player.photo} alt={player.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e=>e.target.style.display='none'} /> : <span style={{ fontSize:24 }}>{POS_EMOJI[player.pos]}</span>}
        <div style={{ position:'absolute', bottom:0, right:0, width:16, height:16, background:'#10b981', borderRadius:'50%', border:'2px solid #060910', fontSize:8, display:'flex', alignItems:'center', justifyContent:'center' }}>✓</div>
      </div>
      <div style={{ background:'rgba(0,0,0,0.9)', borderRadius:4, padding:'2px 7px', maxWidth:72, textAlign:'center' }}>
        <div style={{ fontSize:10, fontWeight:800, color:'#fff', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{player.name.split(' ').slice(-1)[0]}</div>
        <div style={{ fontSize:9, color:'#10b981', fontWeight:700 }}>{player.pts}pts</div>
      </div>
    </div>
  )
}

function Pitch({ squad, onPlayerClick }) {
  const arq = squad.filter(p=>p.pos==='ARQ').slice(0,1)
  const def = squad.filter(p=>p.pos==='DEF').slice(0,4)
  const med = squad.filter(p=>p.pos==='MED').slice(0,4)
  const del = squad.filter(p=>p.pos==='DEL').slice(0,2)
  const Row = ({ players }) => (
    <div style={{ display:'flex', justifyContent:'space-around', alignItems:'center', width:'100%', padding:'6px 4px' }}>
      {players.map(p => <PitchPlayer key={p.id} player={p} onClick={() => onPlayerClick && onPlayerClick(p)} />)}
    </div>
  )
  return (
    <div style={{ background:'linear-gradient(180deg,#1a4a1a 0%,#1e5c1e 30%,#1a4a1a 60%,#1e5c1e 100%)', borderRadius:14, border:'2px solid #2d7a2d', padding:'12px 6px', position:'relative', overflow:'hidden', minHeight:370 }}>
      <div style={{ position:'absolute', top:'50%', left:0, right:0, height:1, background:'rgba(255,255,255,0.12)' }} />
      <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', width:64, height:64, border:'1px solid rgba(255,255,255,0.12)', borderRadius:'50%' }} />
      <div style={{ position:'absolute', bottom:8, left:'50%', transform:'translateX(-50%)', width:110, height:44, border:'1px solid rgba(255,255,255,0.1)', borderBottom:'none', borderRadius:'8px 8px 0 0' }} />
      <div style={{ position:'absolute', top:8, left:'50%', transform:'translateX(-50%)', width:110, height:44, border:'1px solid rgba(255,255,255,0.1)', borderTop:'none', borderRadius:'0 0 8px 8px' }} />
      <div style={{ display:'flex', flexDirection:'column', gap:4, position:'relative', zIndex:2 }}>
        <Row players={del.length?del:[{id:'e1',name:'Vacío',pos:'DEL',pts:0,photo:null}]} />
        <Row players={med.length?med:[{id:'e2',name:'Vacío',pos:'MED',pts:0,photo:null}]} />
        <Row players={def.length?def:[{id:'e3',name:'Vacío',pos:'DEF',pts:0,photo:null}]} />
        <Row players={arq.length?arq:[{id:'e4',name:'Vacío',pos:'ARQ',pts:0,photo:null}]} />
      </div>
    </div>
  )
}

function PlayerModal({ player, onClose, onAuction }) {
  if (!player) return null
  return (
    <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.85)', zIndex:300, display:'flex', alignItems:'flex-end', justifyContent:'center' }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:'#0f1520', borderRadius:'20px 20px 0 0', padding:24, width:'100%', maxWidth:480 }}>
        <div style={{ display:'flex', gap:14, marginBottom:18 }}>
          <div style={{ width:68, height:68, borderRadius:'50%', background:`${POS_COLOR[player.pos]}22`, border:`2px solid ${POS_COLOR[player.pos]}`, display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden', flexShrink:0 }}>
            {player.photo ? <img src={player.photo} style={{ width:'100%', height:'100%', objectFit:'cover' }} /> : <span style={{ fontSize:30 }}>{POS_EMOJI[player.pos]}</span>}
          </div>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:800, fontSize:17 }}>{player.name}</div>
            <div style={{ fontSize:12, color:'#64748b' }}>{player.team}</div>
            <div style={{ display:'flex', gap:8, marginTop:6 }}>
              <span style={{ background:POS_COLOR[player.pos]+'22', color:POS_COLOR[player.pos], borderRadius:4, padding:'2px 8px', fontSize:11, fontWeight:800 }}>{player.pos}</span>
              <span style={{ background:'#1e293b', color:'#e8c94a', borderRadius:4, padding:'2px 8px', fontSize:11, fontWeight:800 }}>${player.price}M</span>
            </div>
          </div>
          <div style={{ textAlign:'right' }}>
            <div style={{ fontSize:30, fontWeight:800, color:'#10b981' }}>{player.pts}</div>
            <div style={{ fontSize:11, color:'#64748b' }}>puntos</div>
          </div>
        </div>
        {player.stats && (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8, marginBottom:18 }}>
            {[['Partidos',player.stats.appearances],['Goles',player.stats.goals],['Asist.',player.stats.assists],['Rating',player.stats.rating],['Amarillas',player.stats.yellowCards],['Rojas',player.stats.redCards]].map(([l,v])=>(
              <div key={l} style={{ background:'#1e293b', borderRadius:8, padding:'10px', textAlign:'center' }}>
                <div style={{ fontSize:18, fontWeight:800 }}>{v??'—'}</div>
                <div style={{ fontSize:10, color:'#64748b' }}>{l}</div>
              </div>
            ))}
          </div>
        )}
        <button onClick={() => { onAuction(player); onClose() }} style={{ width:'100%', padding:14, background:'#f59e0b', color:'#0a0a0f', border:'none', borderRadius:10, fontWeight:800, fontSize:16, cursor:'pointer', fontFamily:"'Bebas Neue',sans-serif", letterSpacing:1, marginBottom:8 }}>
          🔨 PONER EN SUBASTA
        </button>
        <button onClick={onClose} style={{ width:'100%', padding:10, background:'transparent', color:'#64748b', border:'none', cursor:'pointer', fontSize:14 }}>Cerrar</button>
      </div>
    </div>
  )
}

export default function League({ session }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [tab, setTab] = useState('equipo')
  const [equipoTab, setEquipoTab] = useState('alineacion')
  const [league, setLeague] = useState(null)
  const [members, setMembers] = useState([])
  const [mySquad, setMySquad] = useState([])
  const [myBudget, setMyBudget] = useState(50)
  const [auctions, setAuctions] = useState([])
  const [messages, setMessages] = useState([])
  const [activity, setActivity] = useState([])
  const [chatInput, setChatInput] = useState('')
  const [bidInput, setBidInput] = useState({})
  const [notifs, setNotifs] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedPlayer, setSelectedPlayer] = useState(null)
  const [allTakenIds, setAllTakenIds] = useState(new Set())
  const [filterPos, setFilterPos] = useState('TODOS')
  const [dailyReward, setDailyReward] = useState(true)
  const chatRef = useRef(null)
  const me = session.user
  const username = me.user_metadata?.username || me.email.split('@')[0]

  const notify = (msg, type='success') => {
    const nid = Date.now()
    setNotifs(n=>[...n,{nid,msg,type}])
    setTimeout(()=>setNotifs(n=>n.filter(x=>x.nid!==nid)),3000)
  }

  useEffect(()=>{ loadAll() },[id])
  useEffect(()=>{
    const sub = supabase.channel('rt-'+id)
      .on('postgres_changes',{event:'*',schema:'public',table:'auctions',filter:`league_id=eq.${id}`},()=>{loadAuctions();loadActivity()})
      .on('postgres_changes',{event:'INSERT',schema:'public',table:'chat_messages',filter:`league_id=eq.${id}`},p=>{
        setMessages(prev=>[...prev,p.new])
        setTimeout(()=>chatRef.current?.scrollTo(0,chatRef.current.scrollHeight),50)
      })
      .subscribe()
    return ()=>sub.unsubscribe()
  },[id])

  const loadAll = async () => {
    setLoading(true)
    await Promise.all([loadLeague(),loadMySquad(),loadMembers(),loadAuctions(),loadChat(),loadActivity(),loadTakenIds()])
    setLoading(false)
  }
  const loadLeague = async () => { const {data}=await supabase.from('leagues').select('*').eq('id',id).single(); setLeague(data) }
  const loadMembers = async () => {
    const {data}=await supabase.from('league_members').select('*').eq('league_id',id).order('total_points',{ascending:false})
    setMembers(data||[])
    const md=(data||[]).find(m=>m.user_id===me.id)
    if(md) setMyBudget(md.budget)
  }
  const loadMySquad = async () => { const {data}=await supabase.from('squads').select('*').eq('league_id',id).eq('user_id',me.id); setMySquad((data||[]).map(r=>r.player_data)) }
  const loadAuctions = async () => { const {data}=await supabase.from('auctions').select('*').eq('league_id',id).eq('status','active').order('created_at',{ascending:false}); setAuctions(data||[]) }
  const loadChat = async () => { const {data}=await supabase.from('chat_messages').select('*').eq('league_id',id).order('created_at').limit(100); setMessages(data||[]) }
  const loadActivity = async () => { const {data}=await supabase.from('auctions').select('*').eq('league_id',id).order('created_at',{ascending:false}).limit(30); setActivity(data||[]) }
  const loadTakenIds = async () => {
    const {data:sq}=await supabase.from('squads').select('player_id').eq('league_id',id)
    const {data:au}=await supabase.from('auctions').select('player_id').eq('league_id',id).eq('status','active')
    setAllTakenIds(new Set([...(sq||[]).map(r=>r.player_id),...(au||[]).map(r=>r.player_id)]))
  }

  const startAuction = async (player) => {
    await supabase.from('auctions').insert({ league_id:id, seller_id:me.id, seller_name:username, player_id:player.id, player_data:player, current_bid:player.price, status:'active', ends_at:new Date(Date.now()+24*60*60*1000).toISOString() })
    await supabase.from('squads').delete().eq('league_id',id).eq('user_id',me.id).eq('player_id',player.id)
    setMySquad(prev=>prev.filter(p=>p.id!==player.id))
    notify(`${player.name} puesto en subasta 🔨`)
    loadAuctions(); loadActivity()
  }

  const placeBid = async (auction) => {
    const bid=parseFloat(bidInput[auction.id])
    if(!bid||bid<=auction.current_bid) return notify('La oferta debe superar la actual','error')
    if(bid>myBudget) return notify('No tenés suficiente presupuesto 💸','error')
    await supabase.from('auctions').update({ current_bid:bid, current_bidder_id:me.id, current_bidder_name:username, ends_at:new Date(Date.now()+24*60*60*1000).toISOString() }).eq('id',auction.id)
    setBidInput(prev=>({...prev,[auction.id]:''}))
    notify(`Oferta de $${bid}M registrada ✅`)
  }

  const closeAuction = async (auction) => {
    if(auction.current_bidder_id) {
      await supabase.from('squads').insert({ league_id:id, user_id:auction.current_bidder_id, player_id:auction.player_data.id, player_data:auction.player_data })
      const w=members.find(m=>m.user_id===auction.current_bidder_id)
      if(w) await supabase.from('league_members').update({ budget:+(w.budget-auction.current_bid).toFixed(1) }).eq('league_id',id).eq('user_id',auction.current_bidder_id)
      notify(`Ganó ${auction.current_bidder_name} 🏆`,'info')
    } else {
      await supabase.from('squads').insert({ league_id:id, user_id:auction.seller_id, player_id:auction.player_data.id, player_data:auction.player_data })
    }
    await supabase.from('auctions').update({ status:'closed' }).eq('id',auction.id)
    loadAll()
  }

  const sendMsg = async () => {
    if(!chatInput.trim()) return
    await supabase.from('chat_messages').insert({ league_id:id, user_id:me.id, username, text:chatInput })
    setChatInput('')
  }

  const freePlayers = ALL_PLAYERS.filter(p=>!allTakenIds.has(p.id))
  const filteredFree = filterPos==='TODOS' ? freePlayers : freePlayers.filter(p=>p.pos===filterPos)
  const myTotalPts = mySquad.reduce((s,p)=>s+p.pts,0)
  const myTeamValue = mySquad.reduce((s,p)=>s+p.price,0).toFixed(1)

  if(loading) return (
    <div style={{ minHeight:'100vh', background:'#060910', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div style={{ textAlign:'center' }}>
        <div style={{ fontSize:56, animation:'spin 1s linear infinite' }}>⚽</div>
        <div style={{ color:'#00c8ff', marginTop:16, fontFamily:"'Bebas Neue',sans-serif", fontSize:22, letterSpacing:4 }}>CARGANDO...</div>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )

  const TABS=[{id:'ligas',icon:'🏆',label:'Mis ligas'},{id:'ranking',icon:'📊',label:'Clasificación'},{id:'equipo',icon:'⚽',label:'Equipo'},{id:'mercado',icon:'🔄',label:'Mercado'},{id:'actividad',icon:'📋',label:'Actividad'}]

  return (
    <div style={{ minHeight:'100vh', background:'#0a0d14', color:'#fff', fontFamily:"'DM Sans',sans-serif", paddingBottom:80 }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;600;700;800&display=swap'); *{box-sizing:border-box} @keyframes slideUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}} @keyframes spin{to{transform:rotate(360deg)}} @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}} input,button,textarea{font-family:'DM Sans',sans-serif}`}</style>

      {/* Notifs */}
      <div style={{ position:'fixed', top:16, right:16, zIndex:400, display:'flex', flexDirection:'column', gap:8 }}>
        {notifs.map(n=>(
          <div key={n.nid} style={{ background:n.type==='error'?'#ef4444':n.type==='info'?'#3b82f6':'#10b981', color:'#fff', padding:'10px 16px', borderRadius:10, fontWeight:700, fontSize:13, boxShadow:'0 4px 24px rgba(0,0,0,0.6)', maxWidth:280 }}>{n.msg}</div>
        ))}
      </div>

      <PlayerModal player={selectedPlayer} onClose={()=>setSelectedPlayer(null)} onAuction={startAuction} />

      {/* Header */}
      <div style={{ background:'#0f1520', borderBottom:'1px solid #1e293b', padding:'12px 16px' }}>
        <div style={{ maxWidth:480, margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <button onClick={()=>navigate('/')} style={{ background:'none', border:'none', color:'#64748b', cursor:'pointer', fontSize:22, padding:4 }}>☰</button>
          <div style={{ textAlign:'center' }}>
            <div style={{ fontSize:13, color:'#94a3b8', fontWeight:700 }}>{league?.name}</div>
            <div style={{ fontSize:11, color:'#00c8ff', fontWeight:800, letterSpacing:2 }}>LPF FANTASY 2025</div>
          </div>
          <div style={{ textAlign:'right' }}>
            <div style={{ color:'#e8c94a', fontWeight:800, fontSize:16 }}>${myBudget}M</div>
            <div style={{ fontSize:10, color:'#64748b' }}>presupuesto</div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth:480, margin:'0 auto', padding:'14px 12px' }}>

        {/* EQUIPO */}
        {tab==='equipo' && (
          <div style={{ animation:'slideUp 0.3s ease' }}>
            <div style={{ display:'flex', gap:0, marginBottom:14, borderBottom:'2px solid #1e293b' }}>
              {[['alineacion','Alineación'],['plantilla','Plantilla'],['puntos','Puntos']].map(([tid,tlabel])=>(
                <button key={tid} onClick={()=>setEquipoTab(tid)} style={{ flex:1, padding:'10px 0', background:'none', border:'none', cursor:'pointer', fontWeight:700, fontSize:13, color:equipoTab===tid?'#fff':'#475569', borderBottom:equipoTab===tid?'2px solid #00c8ff':'2px solid transparent', marginBottom:-2, transition:'all 0.2s' }}>{tlabel}</button>
              ))}
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8, marginBottom:14 }}>
              <div style={{ background:'#0f1520', borderRadius:10, padding:'10px', textAlign:'center', border:'1px solid #1e293b' }}>
                <div style={{ fontSize:10, color:'#64748b' }}>FICHAS</div>
                <div style={{ fontSize:20, fontWeight:800 }}>{mySquad.length}/14</div>
              </div>
              <div style={{ background:'#0f1520', borderRadius:10, padding:'10px', textAlign:'center', border:'1px solid #1e293b' }}>
                <div style={{ fontSize:10, color:'#64748b' }}>PUNTOS</div>
                <div style={{ fontSize:20, fontWeight:800, color:'#10b981' }}>{myTotalPts}</div>
              </div>
              <div style={{ background:'#0f1520', borderRadius:10, padding:'10px', textAlign:'center', border:'1px solid #1e293b' }}>
                <div style={{ fontSize:10, color:'#64748b' }}>VALOR</div>
                <div style={{ fontSize:16, fontWeight:800, color:'#e8c94a' }}>${myTeamValue}M</div>
              </div>
            </div>
            {dailyReward && (
              <div style={{ background:'linear-gradient(135deg,#0f2010,#1a2a1a)', border:'1px solid #10b98144', borderRadius:12, padding:'12px 16px', marginBottom:14, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <div>
                  <div style={{ fontWeight:700, fontSize:13 }}>¡Tenés tu recompensa diaria!</div>
                  <div style={{ fontSize:13, color:'#10b981', fontWeight:800 }}>💰 +$2M</div>
                </div>
                <button onClick={()=>{setDailyReward(false);notify('¡Recompensa reclamada! +$2M 💰')}} style={{ background:'#10b981', color:'#fff', border:'none', borderRadius:8, padding:'9px 14px', fontWeight:800, cursor:'pointer', fontSize:13 }}>Recoger</button>
              </div>
            )}
            {equipoTab==='alineacion' && (mySquad.length===0
              ? <div style={{ textAlign:'center', padding:'48px 0', color:'#475569' }}><div style={{ fontSize:52 }}>🏟️</div><div style={{ fontWeight:700, marginTop:10 }}>Sin jugadores aún</div></div>
              : <Pitch squad={mySquad} onPlayerClick={setSelectedPlayer} />
            )}
            {equipoTab==='plantilla' && (
              <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                {mySquad.length===0 && <div style={{ textAlign:'center', padding:'40px 0', color:'#475569' }}>Sin jugadores aún</div>}
                {mySquad.map(p=>(
                  <div key={p.id} onClick={()=>setSelectedPlayer(p)} style={{ background:'#0f1520', border:`1px solid ${POS_COLOR[p.pos]}22`, borderRadius:10, padding:'12px 14px', display:'flex', alignItems:'center', gap:12, cursor:'pointer' }}>
                    <div style={{ width:44, height:44, borderRadius:'50%', background:`${POS_COLOR[p.pos]}22`, border:`1px solid ${POS_COLOR[p.pos]}`, display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden', flexShrink:0 }}>
                      {p.photo ? <img src={p.photo} style={{ width:'100%', height:'100%', objectFit:'cover' }} /> : <span style={{ fontSize:20 }}>{POS_EMOJI[p.pos]}</span>}
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:800, fontSize:14 }}>{p.name}</div>
                      <div style={{ fontSize:12, color:'#64748b' }}>{p.team}</div>
                    </div>
                    <div style={{ textAlign:'right' }}>
                      <div style={{ fontSize:18, fontWeight:800, color:'#10b981' }}>{p.pts}</div>
                      <div style={{ fontSize:10, color:'#64748b' }}>pts</div>
                    </div>
                    <span style={{ background:POS_COLOR[p.pos]+'22', color:POS_COLOR[p.pos], borderRadius:4, padding:'2px 6px', fontSize:10, fontWeight:800 }}>{p.pos}</span>
                  </div>
                ))}
              </div>
            )}
            {equipoTab==='puntos' && (
              <div style={{ textAlign:'center', padding:'24px 0' }}>
                <div style={{ fontSize:72, fontWeight:800, color:'#10b981' }}>{myTotalPts}</div>
                <div style={{ fontSize:15, color:'#64748b', marginBottom:24 }}>puntos totales</div>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:10 }}>
                  {['ARQ','DEF','MED','DEL'].map(pos=>{
                    const g=mySquad.filter(p=>p.pos===pos)
                    return (
                      <div key={pos} style={{ background:'#0f1520', border:`1px solid ${POS_COLOR[pos]}33`, borderRadius:10, padding:14 }}>
                        <div style={{ fontSize:11, color:POS_COLOR[pos], fontWeight:800, marginBottom:4 }}>{pos} · {g.length} jugadores</div>
                        <div style={{ fontSize:24, fontWeight:800 }}>{g.reduce((s,p)=>s+p.pts,0)} pts</div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* RANKING */}
        {tab==='ranking' && (
          <div style={{ animation:'slideUp 0.3s ease' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:24, letterSpacing:3 }}>CLASIFICACIÓN</div>
              <div style={{ background:'#ef444422', border:'1px solid #ef4444', color:'#ef4444', borderRadius:6, padding:'4px 10px', fontSize:11, fontWeight:800, display:'flex', alignItems:'center', gap:5 }}>
                <div style={{ width:6, height:6, borderRadius:'50%', background:'#ef4444', animation:'pulse 1s infinite' }} /> EN VIVO
              </div>
            </div>
            {members[0] && (
              <div style={{ background:'linear-gradient(135deg,#2a1f00,#1a1400)', border:'1px solid #e8c94a44', borderRadius:12, padding:'14px 16px', marginBottom:14, display:'flex', alignItems:'center', gap:12 }}>
                <span style={{ fontSize:26 }}>👑</span>
                <div><div style={{ fontSize:10, color:'#e8c94a', fontWeight:800, letterSpacing:2 }}>LÍDER</div><div style={{ fontWeight:800 }}>{members[0].username}</div></div>
                <div style={{ marginLeft:'auto', fontFamily:"'Bebas Neue',sans-serif", fontSize:28, color:'#e8c94a' }}>{members[0].total_points} <span style={{ fontSize:14 }}>pts</span></div>
              </div>
            )}
            <div style={{ background:'#0f1520', borderRadius:14, overflow:'hidden', border:'1px solid #1e293b' }}>
              <div style={{ display:'grid', gridTemplateColumns:'40px 1fr 80px 60px', padding:'10px 16px', fontSize:10, color:'#475569', fontWeight:800, letterSpacing:2, borderBottom:'1px solid #1e293b', textTransform:'uppercase' }}>
                <div>#</div><div>Manager</div><div style={{textAlign:'center'}}>Presup.</div><div style={{textAlign:'right'}}>Pts</div>
              </div>
              {members.map((m,i)=>(
                <div key={m.id} style={{ display:'grid', gridTemplateColumns:'40px 1fr 80px 60px', padding:'14px 16px', borderBottom:'1px solid #0f1520', background:m.user_id===me.id?'#00c8ff0d':'transparent', alignItems:'center' }}>
                  <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:18, color:i===0?'#e8c94a':i===1?'#94a3b8':i===2?'#cd7f32':'#475569' }}>{i===0?'🥇':i===1?'🥈':i===2?'🥉':i+1}</div>
                  <div>
                    <div style={{ fontWeight:800, fontSize:14, color:m.user_id===me.id?'#00c8ff':'#fff' }}>{m.username}{m.user_id===me.id?' (vos)':''}</div>
                    <div style={{ fontSize:11, color:'#475569' }}>${m.budget}M</div>
                  </div>
                  <div style={{ textAlign:'center', fontSize:12, color:'#64748b' }}>${m.budget}M</div>
                  <div style={{ textAlign:'right', fontFamily:"'Bebas Neue',sans-serif", fontSize:22, color:i===0?'#e8c94a':'#fff' }}>{m.total_points}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MERCADO */}
        {tab==='mercado' && (
          <div style={{ animation:'slideUp 0.3s ease' }}>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:24, letterSpacing:3, marginBottom:4 }}>MERCADO</div>
            <div style={{ fontSize:12, color:'#64748b', marginBottom:14 }}>Jugadores únicos · Subastas de 24hs</div>
            {auctions.length>0 && (
              <div style={{ marginBottom:20 }}>
                <div style={{ fontSize:11, fontWeight:800, letterSpacing:2, color:'#f59e0b', marginBottom:10 }}>🔨 EN SUBASTA ({auctions.length})</div>
                {auctions.map(a=>(
                  <div key={a.id} style={{ background:'#0f1520', border:'1px solid #f59e0b33', borderRadius:12, padding:'14px', marginBottom:10 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
                      <div style={{ width:46, height:46, borderRadius:'50%', background:'#1e293b', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden', flexShrink:0 }}>
                        {a.player_data.photo ? <img src={a.player_data.photo} style={{ width:'100%', height:'100%', objectFit:'cover' }} /> : <span style={{ fontSize:20 }}>{POS_EMOJI[a.player_data.pos]}</span>}
                      </div>
                      <div style={{ flex:1 }}>
                        <div style={{ fontWeight:800 }}>{a.player_data.name}</div>
                        <div style={{ fontSize:11, color:'#64748b' }}>{a.player_data.team} · {a.seller_name}</div>
                        <div style={{ fontSize:11, color:'#475569' }}>⏰ {new Date(a.ends_at).toLocaleString('es-AR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}</div>
                      </div>
                      <div style={{ textAlign:'right' }}>
                        <div style={{ fontSize:22, fontWeight:800, color:'#e8c94a' }}>${a.current_bid}M</div>
                        {a.current_bidder_name && <div style={{ fontSize:10, color:'#10b981' }}>{a.current_bidder_name}</div>}
                      </div>
                    </div>
                    {a.seller_id!==me.id ? (
                      <div style={{ display:'flex', gap:8 }}>
                        <input type="number" step="0.5" placeholder={`Mín $${(a.current_bid+0.5).toFixed(1)}M`} value={bidInput[a.id]||''} onChange={e=>setBidInput(prev=>({...prev,[a.id]:e.target.value}))} style={{ flex:1, background:'#1e293b', border:'1px solid #334155', borderRadius:8, padding:'10px 12px', color:'#fff', fontSize:14, outline:'none' }} />
                        <button onClick={()=>placeBid(a)} style={{ padding:'10px 16px', background:'#e8c94a', color:'#0a0a0f', border:'none', borderRadius:8, fontWeight:800, cursor:'pointer', fontSize:13 }}>Pujar</button>
                        <button onClick={()=>closeAuction(a)} style={{ padding:'10px 12px', background:'#1e293b', color:'#94a3b8', border:'1px solid #334155', borderRadius:8, cursor:'pointer', fontSize:12 }}>✓</button>
                      </div>
                    ) : (
                      <button onClick={()=>closeAuction(a)} style={{ width:'100%', padding:'8px', background:'#ef444411', color:'#ef4444', border:'1px solid #ef444433', borderRadius:8, fontWeight:700, cursor:'pointer', fontSize:12 }}>Cancelar subasta</button>
                    )}
                  </div>
                ))}
              </div>
            )}
            <div style={{ display:'flex', gap:6, marginBottom:12, overflowX:'auto', paddingBottom:4 }}>
              {['TODOS','ARQ','DEF','MED','DEL'].map(pos=>(
                <button key={pos} onClick={()=>setFilterPos(pos)} style={{ padding:'6px 14px', borderRadius:20, border:'none', cursor:'pointer', fontWeight:800, fontSize:12, whiteSpace:'nowrap', background:filterPos===pos?(POS_COLOR[pos]||'#e8c94a'):'#1e293b', color:filterPos===pos?'#fff':'#64748b', transition:'all 0.2s' }}>{pos}</button>
              ))}
            </div>
            <div style={{ fontSize:11, fontWeight:800, letterSpacing:2, color:'#10b981', marginBottom:10 }}>🟢 LIBRES ({filteredFree.length})</div>
            {filteredFree.map(p=>(
              <div key={p.id} style={{ background:'#0f1520', border:'1px solid #1e293b', borderRadius:10, padding:'12px 14px', display:'flex', alignItems:'center', gap:12, marginBottom:8 }}>
                <div style={{ width:44, height:44, borderRadius:'50%', background:`${POS_COLOR[p.pos]}22`, border:`1px solid ${POS_COLOR[p.pos]}`, display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden', flexShrink:0 }}>
                  {p.photo ? <img src={p.photo} style={{ width:'100%', height:'100%', objectFit:'cover' }} /> : <span style={{ fontSize:20 }}>{POS_EMOJI[p.pos]}</span>}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:800, fontSize:13 }}>{p.name}</div>
                  <div style={{ fontSize:11, color:'#64748b' }}>{p.team}</div>
                  <div style={{ display:'flex', gap:6, marginTop:3 }}>
                    <span style={{ background:POS_COLOR[p.pos]+'22', color:POS_COLOR[p.pos], borderRadius:3, padding:'1px 6px', fontSize:10, fontWeight:800 }}>{p.pos}</span>
                    <span style={{ fontSize:11, color:'#e8c94a', fontWeight:700 }}>${p.price}M</span>
                    <span style={{ fontSize:11, color:'#10b981', fontWeight:700 }}>{p.pts}pts</span>
                  </div>
                </div>
                <button onClick={async()=>{ await supabase.from('squads').insert({league_id:id,user_id:me.id,player_id:p.id,player_data:p}); setMySquad(prev=>[...prev,p]); setAllTakenIds(prev=>new Set([...prev,p.id])); notify(`${p.name} fichado ✅`) }} style={{ padding:'8px 14px', background:'#10b981', color:'#fff', border:'none', borderRadius:8, fontWeight:800, cursor:'pointer', fontSize:13 }}>+ Fichar</button>
              </div>
            ))}
          </div>
        )}

        {/* ACTIVIDAD */}
        {tab==='actividad' && (
          <div style={{ animation:'slideUp 0.3s ease' }}>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:24, letterSpacing:3, marginBottom:14 }}>ACTIVIDAD</div>
            <div style={{ background:'#0f1520', borderRadius:14, border:'1px solid #1e293b', marginBottom:16, overflow:'hidden' }}>
              <div style={{ padding:'12px 16px', borderBottom:'1px solid #1e293b', fontWeight:800, fontSize:12, color:'#64748b', letterSpacing:2 }}>💬 CHAT</div>
              <div ref={chatRef} style={{ height:180, overflowY:'auto', padding:'12px 16px', display:'flex', flexDirection:'column', gap:8 }}>
                {messages.length===0 && <div style={{ color:'#475569', fontSize:13, textAlign:'center', paddingTop:32 }}>Sé el primero en escribir</div>}
                {messages.map((m,i)=>(
                  <div key={i} style={{ display:'flex', flexDirection:m.user_id===me.id?'row-reverse':'row', gap:8 }}>
                    <div style={{ maxWidth:'80%' }}>
                      {m.user_id!==me.id && <div style={{ fontSize:10, color:'#64748b', marginBottom:2, marginLeft:4 }}>{m.username}</div>}
                      <div style={{ background:m.user_id===me.id?'#00c8ff':'#1e293b', color:m.user_id===me.id?'#0a0a0f':'#fff', borderRadius:m.user_id===me.id?'12px 12px 3px 12px':'12px 12px 12px 3px', padding:'8px 12px', fontSize:13, wordBreak:'break-word' }}>{m.text}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display:'flex', gap:8, padding:'10px 12px', borderTop:'1px solid #1e293b' }}>
                <input value={chatInput} onChange={e=>setChatInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&sendMsg()} placeholder="Escribí..." style={{ flex:1, background:'#1e293b', border:'none', borderRadius:20, padding:'8px 14px', color:'#fff', fontSize:13, outline:'none' }} />
                <button onClick={sendMsg} style={{ width:36, height:36, background:'#00c8ff', border:'none', borderRadius:'50%', cursor:'pointer', fontSize:15, display:'flex', alignItems:'center', justifyContent:'center', color:'#0a0a0f', fontWeight:800, flexShrink:0 }}>➤</button>
              </div>
            </div>
            <div style={{ fontSize:11, fontWeight:800, letterSpacing:2, color:'#64748b', marginBottom:10 }}>OPERACIONES DE MERCADO</div>
            {activity.length===0 && <div style={{ color:'#475569', textAlign:'center', padding:'32px 0' }}>Sin actividad aún</div>}
            {activity.map(a=>(
              <div key={a.id} style={{ background:'#0f1520', border:'1px solid #1e293b', borderRadius:10, padding:'14px 16px', marginBottom:8 }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                  <div style={{ fontWeight:800, fontSize:13, color:a.status==='active'?'#f59e0b':'#94a3b8' }}>{a.status==='active'?'Subasta activa':'Operación de mercado'}</div>
                  <div style={{ fontSize:11, color:'#475569' }}>{new Date(a.created_at).toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit'})}</div>
                </div>
                <div style={{ fontSize:13, color:'#94a3b8' }}>
                  {a.status==='active'
                    ? `${a.seller_name} puso en subasta a ${a.player_data?.name} · $${a.current_bid}M`
                    : a.current_bidder_name
                      ? `${a.current_bidder_name} compró a ${a.player_data?.name} de ${a.seller_name} por $${a.current_bid}M`
                      : `${a.seller_name} canceló la subasta de ${a.player_data?.name}`}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* MIS LIGAS */}
        {tab==='ligas' && (
          <div style={{ animation:'slideUp 0.3s ease' }}>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:24, letterSpacing:3, marginBottom:14 }}>MIS LIGAS</div>
            <div style={{ background:'#0f1520', border:'1px solid #1e293b', borderRadius:14, padding:'18px 16px', marginBottom:12 }}>
              <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:14 }}>
                <span style={{ fontSize:30 }}>🏆</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:800, fontSize:16 }}>{league?.name}</div>
                  <div style={{ fontSize:12, color:'#64748b' }}>{members.length} managers · {league?.status==='active'?'✅ Activa':'⏳ Esperando'}</div>
                </div>
              </div>
              <div style={{ background:'#1e293b', borderRadius:10, padding:'12px 14px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <div>
                  <div style={{ fontSize:10, color:'#64748b', marginBottom:4, letterSpacing:2 }}>CÓDIGO DE INVITACIÓN</div>
                  <div style={{ fontSize:24, fontWeight:800, letterSpacing:5, color:'#00c8ff' }}>{league?.code}</div>
                </div>
                <button onClick={()=>{navigator.clipboard?.writeText(league?.code);notify('¡Código copiado! 📋')}} style={{ background:'#00c8ff22', color:'#00c8ff', border:'1px solid #00c8ff44', borderRadius:8, padding:'8px 14px', fontWeight:800, cursor:'pointer', fontSize:13 }}>Copiar</button>
              </div>
            </div>
            <button onClick={()=>navigate('/')} style={{ width:'100%', padding:14, background:'#1e293b', color:'#94a3b8', border:'1px solid #334155', borderRadius:10, fontWeight:800, cursor:'pointer', fontSize:14 }}>← Volver al lobby</button>
          </div>
        )}
      </div>

      {/* Navbar bottom */}
      <div style={{ position:'fixed', bottom:0, left:0, right:0, background:'#0f1520', borderTop:'1px solid #1e293b', display:'flex', zIndex:100, maxWidth:'100%' }}>
        {TABS.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{ flex:1, padding:'10px 0 12px', background:'none', border:'none', cursor:'pointer', display:'flex', flexDirection:'column', alignItems:'center', gap:3, color:tab===t.id?'#00c8ff':'#475569', transition:'color 0.2s', borderTop:tab===t.id?'2px solid #00c8ff':'2px solid transparent' }}>
            <span style={{ fontSize:18 }}>{t.icon}</span>
            <span style={{ fontSize:9, fontWeight:700, letterSpacing:0.5 }}>{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
