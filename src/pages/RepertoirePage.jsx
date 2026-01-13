import { useEffect, useState, useContext } from 'react'
import { getRepertoire } from '../api/repertoire'
import MovieCard from '../components/MovieCard'
import { AuthContext } from '../context/AuthContext'
import './RepertoirePage.css'

export default function RepertoirePage() {
  const [movies, setMovies] = useState([])
  const { user } = useContext(AuthContext)

  useEffect(() => {
    getRepertoire().then(setMovies)
  }, [])

  return (
    <div className="repertoire-page">
      <h1>Nasz Repertuar:</h1>
      {movies.map(movie => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isLoggedIn={!!user}
        />
      ))}
    </div>
  )
}
