import { FOOD_IMAGE_FALLBACK } from '../data/foodData'

function Cart({
  isOpen,
  cartItems,
  subtotal,
  deliveryCharge,
  finalTotal,
  orderSuccess,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}) {
  if (!isOpen) {
    return null
  }

  function handleImageError(event) {
    if (event.currentTarget.src.endsWith(FOOD_IMAGE_FALLBACK)) {
      return
    }

    event.currentTarget.src = FOOD_IMAGE_FALLBACK
  }

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside
        className="cart-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="cart-header">
          <div>
            <p className="eyebrow">Your order</p>
            <h2>Cart</h2>
          </div>
          <button className="close-cart" type="button" onClick={onClose}>
            Close
          </button>
        </div>

        {orderSuccess && (
          <div className="success-message" role="status">
            Order placed successfully. Your Foodie meal is on the way.
          </div>
        )}

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h3>Your cart is empty</h3>
            <p>Add a dish from the menu to start your order.</p>
          </div>
        ) : (
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                  onError={handleImageError}
                />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>Rs. {item.price}</p>

                  <div className="quantity-row">
                    <button
                      type="button"
                      aria-label={`Decrease ${item.name} quantity`}
                      onClick={() => onDecrease(item.id)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() => onIncrease(item.id)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="remove-item"
                  type="button"
                  onClick={() => onRemove(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="cart-summary">
          <div className="summary-row">
            <span>Subtotal</span>
            <strong>Rs. {subtotal}</strong>
          </div>
          <div className="summary-row">
            <span>Delivery</span>
            <strong>Rs. {deliveryCharge}</strong>
          </div>
          <div className="summary-row total-row">
            <span>Total</span>
            <strong>Rs. {finalTotal}</strong>
          </div>

          <button
            className="checkout-button"
            type="button"
            disabled={cartItems.length === 0}
            onClick={onCheckout}
          >
            Checkout
          </button>
        </div>
      </aside>
    </div>
  )
}

export default Cart
