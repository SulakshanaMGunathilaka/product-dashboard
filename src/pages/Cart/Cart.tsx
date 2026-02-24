import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Cart.scss";

const Cart = () => {
  const { cart, removeFromCart } = useCart();
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, p) => sum + p.price, 0);
  const itemCount = cart.length;

  if (cart.length === 0) {
    return (
      <main className="cart cart--empty">
        <div className="cart-empty">
          <div className="cart-empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add items from the product list to see them here.</p>
          <Link to="/" className="cart-empty-btn">
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart">
      <div className="cart-inner">

        {/* ── Back button — matches ProductDetail nav ── */}
        <nav className="cart-nav">
          <button type="button" onClick={() => navigate(-1)}>
            Back
          </button>
        </nav>

        <div className="cart-header">
          <h1>Your Cart</h1>
          <span className="cart-count">{itemCount} {itemCount === 1 ? "item" : "items"}</span>
        </div>

        <div className="cart-items">
          {cart.map((item, index) => (
            <div key={`${item.id}-${index}`} className="cart-item">
              <div className="cart-item-image">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="cart-item-info">
                <h3>{item.title}</h3>
                <p className="cart-item-category">{item.category}</p>
                <p className="cart-item-price">${item.price.toFixed(2)}</p>
              </div>
              <button
                type="button"
                className="cart-item-remove"
                onClick={() => removeFromCart(index)}
                aria-label={`Remove ${item.title} from cart`}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h3>Order Summary</h3>
          <div className="cart-summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="cart-summary-row cart-summary-total">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <button
            type="button"
            className="cart-checkout"
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </aside>

      </div>
    </main>
  );
};

export default Cart;