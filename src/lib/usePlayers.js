import { useState, useEffect } from 'react'
import { fetchLeaguePlayers } from './apiFootball'
import { FALLBACK_PLAYERS } from './players'

// Cache en memoria para no repetir llamadas durante la sesión
let cachedPlayers = null
let cacheTime = null
const CACHE_DURATION = 30 * 60 * 1000 // 30 minutos

export function usePlayers() {
  const [players, setPlayers] = useState([])
  const [loading, setLoading] = useState(true)
  const [source, setSource] = useState('') // 'api' | 'cache' | 'fallback'
  const [quota, setQuota] = useState(null)

  useEffect(() => {
    loadPlayers()
  }, [])

  const loadPlayers = async () => {
    setLoading(true)

    // Usar cache si es reciente
    if (cachedPlayers && cacheTime && Date.now() - cacheTime < CACHE_DURATION) {
      setPlayers(cachedPlayers)
      setSource('cache')
      setLoading(false)
      return
    }

    // Intentar traer de la API real
    const apiKey = import.meta.env.VITE_API_FOOTBALL_KEY
    if (apiKey && apiKey !== 'TU_API_KEY_AQUI') {
      const apiPlayers = await fetchLeaguePlayers()
      if (apiPlayers && apiPlayers.length > 0) {
        cachedPlayers = apiPlayers
        cacheTime = Date.now()
        setPlayers(apiPlayers)
        setSource('api')
        setLoading(false)
        return
      }
    }

    // Fallback a jugadores locales
    setPlayers(FALLBACK_PLAYERS)
    setSource('fallback')
    setLoading(false)
  }

  return { players, loading, source, reload: loadPlayers }
}
