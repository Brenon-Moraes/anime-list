import { useState, useEffect } from 'react'
import './App.css'
import type { RankingAnime } from './types/anime'
import { heroAnime, trendingAnimes } from './data/animes'
import { Header } from './components/Header'
import { TrendingList } from './components/TrendingList'
import { RankingList } from './components/RankingList'
import { Footer } from './components/Footer'

const CATEGORIES = ['Todos', 'Ação', 'Drama', 'Fantasia']

export default function App() {
  // Estados da listagem principal carregada via fetch
  const [rankingAnimes, setRankingAnimes] = useState<RankingAnime[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadTrigger, setReloadTrigger] = useState<number>(0)

  // Estados de navegação, filtros e favoritos (mantidos da Fase 3)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [favorites, setFavorites] = useState<number[]>([5049])
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false)

  // Busca os dados externos da listagem principal em public/animes.json
  useEffect(() => {
    let isMounted = true

    async function loadRankingAnimes() {
      try {
        const response = await fetch('/animes.json')

        if (!response.ok) {
          throw new Error(`Erro ao carregar dados (status ${response.status})`)
        }

        const data: RankingAnime[] = await response.json()
        if (isMounted) {
          setRankingAnimes(data)
          setError(null)
        }
      } catch (err) {
        if (isMounted) {
          const message =
            err instanceof Error
              ? err.message
              : 'Ocorreu um erro inesperado ao buscar os dados.'
          setError(message)
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadRankingAnimes()

    return () => {
      isMounted = false
    }
  }, [reloadTrigger])

  // Tenta buscar os dados novamente em caso de erro
  function handleRetryFetch() {
    setIsLoading(true)
    setError(null)
    setReloadTrigger((prev) => prev + 1)
  }

  // Adiciona ou remove o anime da lista de favoritos
  function handleToggleFavorite(id: number) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const normalizedQuery = searchQuery.trim().toLowerCase()

  // Filtra o Top 5 por categoria, texto buscado e favoritos
  const filteredRankingAnimes = rankingAnimes.filter((anime) => {
    const matchesCategory =
      selectedCategory === 'Todos' || anime.category === selectedCategory
    const matchesSearch =
      normalizedQuery === '' ||
      anime.title.toLowerCase().includes(normalizedQuery) ||
      anime.synopsis.toLowerCase().includes(normalizedQuery)
    const matchesFavorite = !showOnlyFavorites || favorites.includes(anime.id)

    return matchesCategory && matchesSearch && matchesFavorite
  })

  // Filtra a lista Em Alta (vetor local) por texto buscado e favoritos
  const filteredTrendingAnimes = trendingAnimes.filter((anime) => {
    const matchesSearch =
      normalizedQuery === '' ||
      anime.title.toLowerCase().includes(normalizedQuery) ||
      anime.genre.toLowerCase().includes(normalizedQuery)
    const matchesFavorite = !showOnlyFavorites || favorites.includes(anime.id)

    return matchesSearch && matchesFavorite
  })

  return (
    <div className="app-container">
      <Header
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onCloseMenu={() => setMenuOpen(false)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        favoritesCount={favorites.length}
        showOnlyFavorites={showOnlyFavorites}
        onToggleShowFavorites={() => setShowOnlyFavorites((prev) => !prev)}
      />

      <main className="main-content" id="inicio">
        <TrendingList
          animes={filteredTrendingAnimes}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />

        <RankingList
          heroAnime={heroAnime}
          animes={filteredRankingAnimes}
          isLoading={isLoading}
          error={error}
          onRetry={handleRetryFetch}
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />
      </main>

      <Footer copyrightYear={2026} />
    </div>
  )
}
