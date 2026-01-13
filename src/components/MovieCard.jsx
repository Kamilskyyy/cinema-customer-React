import { useState } from 'react'
import ShowList from './ShowList'
import AllShowsModal from './AllShowsModal'
import './MovieCard.css'

export default function MovieCard({ movie, isLoggedIn }) {
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="movie-card">
      <div className="movie-info">
        <h2>{movie.TYTUL}</h2>
        <p>{movie.OPIS}</p>

        <ul>
          <li>🍿 {movie.ZALECENIEWIEKOWE}</li>
          <li>⌛ {movie.CZASTRWANIA} min</li>
          <li>📅 {new Date(movie.DATAPREMIERY).getFullYear()} r.</li>
          <li>💬 {movie.JEZYKORYGINALNY}</li>
          <li>
            🎬 {movie.REZYSER.IMIELUBPSEUDONIM} {movie.REZYSER.NAZWISKO}
          </li>
          {movie.AKTORZY.length > 0 && (
          <li className="actors">🎭 
            {movie.AKTORZY
              .map(a => `${a.IMIELUBPSEUDONIM} ${a.NAZWISKO}`)
              .join(', ')
            }
          </li>
          )}
        </ul>
      </div>

      <ShowList
        shows={movie.SEANSE}
        isLoggedIn={isLoggedIn}
        onShowAll={() => setShowModal(true)}
      />

      {showModal && (
        <AllShowsModal
          filmId={movie.FILMID}
          isLoggedIn={isLoggedIn}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}