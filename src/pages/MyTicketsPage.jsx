import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { getMyTickets } from '../api/tickets'
import './MyTicketsPage.css'

export default function MyTicketsPage() {
  const { user } = useContext(AuthContext)
  const [tickets, setTickets] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) return

    getMyTickets()
      .then(setTickets)
      .catch(() => setError('Nie udało się pobrać biletów'))
  }, [user])

  if (!user) {
    return <h2 className="mytickets-info">Zaloguj się aby zobaczyć swoje bilety</h2>
  }

  return (
    <div className="mytickets-page">
      <h1>Twoje bilety 🎟️</h1>

      {error && <p className="error">{error}</p>}
      {tickets.length === 0 && <p>Brak biletów</p>}

      <div className="tickets-list">
        {tickets.map(ticket => (
          <div
            key={ticket.BILETID}
            className={`ticket-card status-${ticket.STATUSBILETU.toLowerCase()}`}
          >
            <div className="ticket-header">
              <span className="ticket-number">🎫 #{ticket.BILETID}</span>
              <span className={`ticket-status`}>
                {ticket.STATUSBILETU}
              </span>
            </div>

            <div className="ticket-body">
            <div className="ticket-movie-title">{ticket.TYTUL}</div>
            <div className="ticket-details">
              <div><span>⌚</span> {new Date(ticket.DATACZAS).toLocaleString('pl-PL')}</div>
              <div><span>🎞️</span> Sala: {ticket.SALAID}</div>
            </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}