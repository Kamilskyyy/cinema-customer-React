import { useEffect, useState, useContext } from 'react'
import { getRepertoire } from '../api/repertoire'
import MovieCard from '../components/MovieCard'
import { AuthContext } from '../context/AuthContext'
import './RepertoirePage.css'

export default function RepertoirePage() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useContext(AuthContext)

  useEffect(() => {
    getRepertoire()
      .then(setMovies)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="repertoire-page loader-container">
        <div className="loader"></div>
        <h1>Ładowanie repertuaru...</h1>
      </div>
    )
  }

  return (
    <div className="repertoire-page">
      <h1>Nasz Repertuar:</h1>

      {movies.map(movie => (
        <MovieCard
          key={movie.FILMID}
          movie={movie}
          isLoggedIn={!!user}
        />
      ))}
    </div>
  )
}
