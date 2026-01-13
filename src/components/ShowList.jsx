import CartIcon from './CartIcon'
import { formatDateTime } from '../utils/date'
import './ShowList.css'

export default function ShowList({
  shows,
  isLoggedIn,
  onShowAll
}) {
  return (
    <div className="shows">
      <h3>Najbliższe Seanse:</h3>

      {shows.map(seans => {
        const { day, time } = formatDateTime(seans.DATACZAS)

        return (
          <div key={seans.SEANSID} className="show-row">
            <CartIcon
            disabled={!isLoggedIn}
            seansId={seans.SEANSID}
           />

            <div>
              <div>📅{day}</div>
              <div>⌚{time}</div>
            </div>

            <div>
              🎞️{seans.SALA}<br />
              <small>
                {seans.TYPSEANSU} · {seans.JEZYKSEANSU}
               {seans.DUBBINGCZYNAPISY && `, ${seans.DUBBINGCZYNAPISY}`}
              </small>
            </div>
          </div>
        )
      })}

      {onShowAll && (
        <button
          onClick={onShowAll}
          style={{ marginTop: '10px' }}
        >
          Pokaż wszystkie seanse
        </button>
      )}
    </div>
  )
}
