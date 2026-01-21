import { useEffect, useState, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getPriceList, buyTicket } from '../api/tickets'
import { getSeansInfo } from '../api/seans'
import { AuthContext } from '../context/AuthContext'
import PurchaseSuccessModal from '../components/PurchaseSuccessModal'
import './BuyTicketPage.css'

export default function BuyTicketPage() {
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)   
  const { seansId } = useParams()

  const [prices, setPrices] = useState([])
  const [seans, setSeans] = useState(null)

  const [normal, setNormal] = useState(0)
  const [discounts, setDiscounts] = useState({})
  const [payment, setPayment] = useState('Przelew')
  const [success, setSuccess] = useState(null)
  
  useEffect(() => {
    getPriceList(seansId).then(setPrices)
    getSeansInfo(seansId).then(setSeans)
  }, [seansId])

  useEffect(() => {
  if (!user) {
    navigate('/', { replace: true })
  }
}, [user, navigate])

  const normalPrice = prices.find(p => p.CENA_NORMALNY)?.CENA_NORMALNY
  const discountList = prices.filter(p => p.ZNIZKAID)

  const totalTickets =
    normal +
    Object.values(discounts).reduce((sum, v) => sum + v, 0)

  const totalPrice =
  normal * (normalPrice || 0) +
  discountList.reduce(
    (sum, d) => sum + (discounts[d.ZNIZKAID] || 0) * d.CENA,
    0
  )

  const freeSeats = seans?.WOLNE_MIEJSCA ?? 0
  const seatsLeft = freeSeats - totalTickets
  const limitReached = totalTickets >= freeSeats

  function handleBuy() {
    if (!user) {
    navigate('/repertoire')
    return
    }

    buyTicket({
      seansId,
      paymentType: payment === 'Przelew' ? 'Przelew' : 'Kasa',
      normalAmount: normal,
      discounted: Object.entries(discounts)
        .filter(([_, amount]) => amount > 0)
        .map(([id, amount]) => ({
          znizkaId: Number(id),
          amount
        }))
    }).then(setSuccess)
  }

  if (!seans) return <p>Ładowanie seansu...</p>

  return (
    <div className="buy-ticket-page">
      <h1>Zakup biletu</h1>

      <div className="selected-show">
        <h2>Twój wybrany seans</h2>

        <p className="show-info">
          🎬 {seans.TYTUL}<br />
          ⌚ {new Date(seans.DATACZAS).toLocaleString('pl-PL')}<br />
          🎞️ {seans.SALA} · {seans.TYP} · {seans.DUBBINGCZYNAPISY}
        </p>

        <p className="free-seats">
          💺 Wolne miejsca:
          <strong style={{ color: seatsLeft <= 5 ? '#ff5555' : '#ffd700' }}>
            {' '}{seatsLeft}
          </strong>
        </p>
      </div>

      {/* NORMALNE */}
      <div className="ticket-section">
        <h3>🎫 Bilety normalne</h3>

        <div className="counter">
          <button onClick={() => setNormal(n => Math.max(0, n - 1))}>−</button>
          <span>{normal}</span>
          <button
            disabled={limitReached}
            onClick={() => setNormal(n => n + 1)}
          >
            +
          </button>
          <span className="price">{normalPrice} zł</span>
        </div>
      </div>

      {/* ZNIŻKI */}
      {discountList.map(d => (
        <div className="ticket-section" key={d.ZNIZKAID}>
          <h3>🏷️ {d.NAZWA}</h3>

          <div className="counter">
            <button
              onClick={() =>
                setDiscounts(p => ({
                  ...p,
                  [d.ZNIZKAID]: Math.max(0, (p[d.ZNIZKAID] || 0) - 1)
                }))
              }
            >
              −
            </button>

            <span>{discounts[d.ZNIZKAID] || 0}</span>

            <button
              disabled={limitReached}
              onClick={() =>
                setDiscounts(p => ({
                  ...p,
                  [d.ZNIZKAID]: (p[d.ZNIZKAID] || 0) + 1
                }))
              }
            >
              +
            </button>

            <span className="price">{d.CENA} zł</span>
          </div>
        </div>
      ))}

      <p className="discount-info">
        * Proszę przygotować odpowiednie dokumenty przy wejściu do sali
      </p>

      <div className="payment-section">
        <h3>💰 Metoda płatności</h3>

        <label>
          <input
            type="radio"
            checked={payment === 'Przelew'}
            onChange={() => setPayment('Przelew')}
          />
          💳 Przelew online
        </label>

        <label>
          <input
            type="radio"
            checked={payment === 'Kasa'}
            onChange={() => setPayment('Kasa')}
          />
          💵 Przy kasie
        </label>
      </div>

      <button
        className="buy-button"
        disabled={totalTickets === 0 || totalTickets > freeSeats}
        onClick={handleBuy}
      >
        🛒 Kup bilet ({totalTickets})
        <span style={{ marginLeft: '8px', fontWeight: 'bold' }}>
          — {totalPrice.toFixed(2)} zł
        </span>
      </button>

      {success && <PurchaseSuccessModal order={success} />}
    </div>
  )
}