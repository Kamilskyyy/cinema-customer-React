import { useEffect, useState } from 'react'
import { getSnacks } from '../api/snacks'
import './BarOfferPage.css'

export default function BarOfferPage() {
  const [snacks, setSnacks] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    getSnacks()
      .then(setSnacks)
      .catch(() => setError('Nie udało się pobrać oferty baru'))
  }, [])

  // 🔹 grupowanie po TYPPRODUKTU
  const grouped = snacks.reduce((acc, item) => {
    if (!acc[item.TYPPRODUKTU]) {
      acc[item.TYPPRODUKTU] = []
    }
    acc[item.TYPPRODUKTU].push(item)
    return acc
  }, {})

  return (
    <div className="bar-offer-page">
      <h1>Oferta baru 🍿🥤🍭</h1>

      {error && <p className="error">{error}</p>}

      <div className="bar-columns">
        {Object.entries(grouped).map(([type, items]) => (
          <div
            key={type}
            className="bar-column"
          >
            <h3>{type}</h3>

            {items.map((item) => (
              <div
                key={item.NAZWA}
                className="bar-item"
              >
                <span>{item.NAZWA}</span>
                <strong>{item.CENA} zł</strong>
              </div>
            ))}
          </div>
        ))}
      </div>
      <br></br><p>Informujemy, że wszystkie produkty oferowane w naszym barze są konfekcjonowane 😊<br></br>Dbając o jakość, bezpieczeństwo oraz wygodę naszych gości, w sprzedaży znajdują się wyłącznie produkty gotowe do bezpośredniego spożycia.</p>
    </div>
  )
}
