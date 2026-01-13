import { useNavigate } from 'react-router-dom'
import './CartIcon.css'

export default function CartIcon({ disabled, seansId }) {
  const navigate = useNavigate()

  return (
    <button
      className="cart-btn"
      disabled={disabled}
      title={disabled ? 'Zaloguj się aby zarezerwować' : 'Kup bilet'}
      onClick={() => navigate(`/zakup-biletu/${seansId}`)}
      style={{ opacity: disabled ? 0.3 : 1 }}
    >🛒
    </button>
  )
}