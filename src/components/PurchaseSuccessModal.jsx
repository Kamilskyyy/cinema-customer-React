import './PurchaseSuccessModal.css'

export default function PurchaseSuccessModal({ order }) {
  return (
    <div className="modal-backdrop">
      <div className="modal purchase-success">
        <div className="success-icon">🎉</div>

        <h2>Zakup zatwierdzony</h2>

        <p className="order-id">
          Numer zamówienia: <strong>{order.zamowienieId}</strong>
        </p>

        <p className="tickets-count">
          🎫 Liczba biletów: <strong>{order.bilety.length}</strong>
        </p>

        <button
          className="success-button"
          onClick={() => window.location.href = '/'}
        >
          OK
        </button>
      </div>
    </div>
  )
}