import { useEffect, useState } from 'react'
import { getShowsForFilm } from '../api/shows'
import ShowList from './ShowList'
import './AllShowsModal.css'

export default function AllShowsModal({ filmId, isLoggedIn, onClose }) {
  const [shows, setShows] = useState([])
  const [error, setError] = useState(null)
  const movieTitle = shows[0]?.TYTUL

  useEffect(() => {
    getShowsForFilm(filmId)
      .then(setShows)
      .catch(() => setError('Nie udało się pobrać seansów'))
  }, [filmId])

  return (
    <div className="modal-backdrop">
      <div className="modal modal-large">
        <header className="modal-header">
        <div className="modal-title">
          <h2>Wszystkie seanse</h2>
          {movieTitle && <h3 className="movie-title">🎬 {movieTitle}</h3>}
        </div>
        <button onClick={onClose}>✕</button>
        </header>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <ShowList shows={shows} isLoggedIn={isLoggedIn} />
      </div>
    </div>
  )
}
