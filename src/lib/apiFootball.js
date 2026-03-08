// Servicio para API-Football
// Liga Profesional Argentina = ID 44
// Temporada 2025

const API_KEY = import.meta.env.VITE_API_FOOTBALL_KEY
const BASE_URL = 'https://v3.football.api-sports.io'
const LEAGUE_ID = 44
const SEASON = 2025

const headers = {
  'x-apisports-key': API_KEY
}

// ── Calcular precio fantasy basado en estadísticas reales ──
function calcPrice(stats) {
  const goals = stats.goals?.total || 0
  const assists = stats.goals?.assists || 0
  const rating = parseFloat(stats.games?.rating) || 6.0
  const appearances = stats.games?.appearences || 0

  let base = 5.0
  base += goals * 0.8
  base += assists * 0.5
  base += (rating - 6.0) * 1.5
  base += appearances * 0.1

  return Math.min(Math.max(parseFloat(base.toFixed(1)), 3.0), 15.0)
}

// ── Calcular puntos fantasy basado en estadísticas reales ──
function calcPoints(stats, position) {
  let pts = 0
  const goals = stats.goals?.total || 0
  const assists = stats.goals?.assists || 0
  const cleanSheets = stats.goals?.conceded === 0 ? 1 : 0
  const yellowCards = stats.cards?.yellow || 0
  const redCards = stats.cards?.red || 0
  const rating = parseFloat(stats.games?.rating) || 6.0
  const appearances = stats.games?.appearences || 0

  // Puntos base por partidos jugados
  pts += appearances * 2

  // Goles (valen más según posición)
  if (position === 'ARQ') pts += goals * 10
  else if (position === 'DEF') pts += goals * 8
  else if (position === 'MED') pts += goals * 6
  else pts += goals * 5 // DEL

  // Asistencias
  pts += assists * 4

  // Valla invicta (solo ARQ y DEF)
  if (position === 'ARQ' || position === 'DEF') pts += cleanSheets * 6

  // Rating promedio
  pts += Math.round((rating - 6.0) * 5)

  // Tarjetas (penalizan)
  pts -= yellowCards * 1
  pts -= redCards * 3

  return Math.max(pts, 0)
}

// ── Mapear posición de la API a nuestra nomenclatura ──
function mapPosition(apiPos) {
  if (!apiPos) return 'MED'
  const p = apiPos.toLowerCase()
  if (p === 'goalkeeper') return 'ARQ'
  if (p === 'defender') return 'DEF'
  if (p === 'midfielder') return 'MED'
  if (p === 'attacker') return 'DEL'
  return 'MED'
}

// ── Obtener todos los jugadores de la Liga Profesional ──
export async function fetchLeaguePlayers() {
  try {
    // Primero obtenemos los equipos de la liga
    const teamsRes = await fetch(
      `${BASE_URL}/teams?league=${LEAGUE_ID}&season=${SEASON}`,
      { headers }
    )
    const teamsData = await teamsRes.json()

    if (!teamsData.response || teamsData.response.length === 0) {
      console.warn('No se encontraron equipos, usando datos de respaldo')
      return null
    }

    const allPlayers = []

    // Para cada equipo, obtenemos sus jugadores con estadísticas
    // Limitamos a los primeros 8 equipos más importantes para no agotar la cuota del plan free
    const topTeams = teamsData.response.slice(0, 8)

    for (const teamEntry of topTeams) {
      const teamId = teamEntry.team.id
      const teamName = teamEntry.team.name

      const playersRes = await fetch(
        `${BASE_URL}/players?league=${LEAGUE_ID}&season=${SEASON}&team=${teamId}`,
        { headers }
      )
      const playersData = await playersRes.json()

      if (!playersData.response) continue

      for (const entry of playersData.response) {
        const player = entry.player
        const stats = entry.statistics?.[0]
        if (!stats) continue

        const appearances = stats.games?.appearences || 0
        if (appearances < 3) continue // Filtrar jugadores con pocas apariciones

        const pos = mapPosition(stats.games?.position)

        allPlayers.push({
          id: player.id,
          name: player.name,
          photo: player.photo,
          team: teamName,
          pos,
          price: calcPrice(stats),
          pts: calcPoints(stats, pos),
          // Estadísticas detalladas para el perfil
          stats: {
            appearances: stats.games?.appearences || 0,
            goals: stats.goals?.total || 0,
            assists: stats.goals?.assists || 0,
            rating: parseFloat(stats.games?.rating || 0).toFixed(2),
            yellowCards: stats.cards?.yellow || 0,
            redCards: stats.cards?.red || 0,
            minutesPlayed: stats.games?.minutes || 0,
            saves: stats.goals?.saves || 0, // Para arqueros
          }
        })
      }
    }

    // Ordenar por puntos (mejores primero)
    return allPlayers.sort((a, b) => b.pts - a.pts)

  } catch (error) {
    console.error('Error al traer jugadores de API-Football:', error)
    return null
  }
}

// ── Obtener estadísticas de un jugador específico (para actualizar puntos) ──
export async function fetchPlayerStats(playerId) {
  try {
    const res = await fetch(
      `${BASE_URL}/players?id=${playerId}&league=${LEAGUE_ID}&season=${SEASON}`,
      { headers }
    )
    const data = await res.json()
    if (!data.response?.[0]) return null

    const entry = data.response[0]
    const stats = entry.statistics?.[0]
    if (!stats) return null

    const pos = mapPosition(stats.games?.position)

    return {
      pts: calcPoints(stats, pos),
      price: calcPrice(stats),
      stats: {
        appearances: stats.games?.appearences || 0,
        goals: stats.goals?.total || 0,
        assists: stats.goals?.assists || 0,
        rating: parseFloat(stats.games?.rating || 0).toFixed(2),
        yellowCards: stats.cards?.yellow || 0,
        redCards: stats.cards?.red || 0,
      }
    }
  } catch (error) {
    console.error('Error al traer stats del jugador:', error)
    return null
  }
}

// ── Obtener fixtures de la jornada actual ──
export async function fetchCurrentRound() {
  try {
    const res = await fetch(
      `${BASE_URL}/fixtures/rounds?league=${LEAGUE_ID}&season=${SEASON}&current=true`,
      { headers }
    )
    const data = await res.json()
    return data.response?.[0] || null
  } catch (error) {
    console.error('Error al traer jornada actual:', error)
    return null
  }
}

// ── Obtener partidos de la jornada actual ──
export async function fetchRoundFixtures(round) {
  try {
    const res = await fetch(
      `${BASE_URL}/fixtures?league=${LEAGUE_ID}&season=${SEASON}&round=${encodeURIComponent(round)}`,
      { headers }
    )
    const data = await res.json()
    return data.response || []
  } catch (error) {
    console.error('Error al traer fixtures:', error)
    return []
  }
}

// ── Verificar cuota restante de la API ──
export async function checkApiQuota() {
  try {
    const res = await fetch(`${BASE_URL}/status`, { headers })
    const data = await res.json()
    return {
      used: data.response?.requests?.current || 0,
      limit: data.response?.requests?.limit_day || 100,
      remaining: (data.response?.requests?.limit_day || 100) - (data.response?.requests?.current || 0)
    }
  } catch {
    return null
  }
}
