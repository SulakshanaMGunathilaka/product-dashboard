import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchProductById } from "../../api/productApi";
import type { Product } from "../../types/product";
import Loader from "../../components/Loader/Loader";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import { useCart } from "../../context/CartContext";
import AddRatingSection from "../../components/AddRatingSection/AddRatingSection";
import "./ProductDetail.scss";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!id) {
      setError("Product not found.");
      setLoading(false);
      return;
    }

    const loadProduct = async () => {
      try {
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to fetch product.");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="detail">
        <nav className="detail-nav">
          <button onClick={() => navigate("/")}>Back</button>
        </nav>
        <ErrorMessage message={error} />
      </div>
    );
  }

  if (!product) return null;

  return (
    <main className="detail">
      {/* ── Nav bar ── */}
      <nav className="detail-nav">
        <button onClick={() => navigate("/")}>Back</button>
      </nav>

      {/* ── Two-panel grid ── */}
      <div className="content">
        {/* Left: sticky image */}
        <div className="image-panel">
          <img src={product.image} alt={product.title} />
        </div>

        {/* Right: scrollable info */}
        <section className="detail-info" aria-label="Product details and purchase options">
          <span className="detail-category">{product.category}</span>

          <h2>{product.title}</h2>

          <div className="detail-rating">
            <span className="stars">
              {"★".repeat(Math.round(product.rating.rate))}
              {"☆".repeat(5 - Math.round(product.rating.rate))}
            </span>
            <span className="divider" />
            <span>
              {product.rating.rate} · {product.rating.count} reviews
            </span>
          </div>

          <p className="detail-price">
            <sup>$</sup>{product.price.toFixed(2)}
          </p>

          <div className="detail-divider" />

          <p className="detail-description">{product.description}</p>

          {/* ── Quantity + Add to Cart ── */}
          <div className="purchase-block">
            <div className="qty-row">
              <span className="qty-label">Quantity</span>
              <div className="qty-controls">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="qty-value">{quantity}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            <button
              type="button"
              className="detail-add-to-cart"
              onClick={() => {
                for (let i = 0; i < quantity; i += 1) {
                  addToCart(product);
                }
              }}
              aria-label={`Add ${quantity} ${product.title} to cart`}
            >
              Add to Cart
            </button>
          </div>

          {/* Meta table */}
          <div className="detail-meta-table">
            <div className="row">
              <span className="label">Category</span>
              <span className="value">{product.category}</span>
            </div>
            <div className="row">
              <span className="label">Price</span>
              <span className="value">${product.price.toFixed(2)}</span>
            </div>
            <div className="row">
              <span className="label">Rating</span>
              <span className="value">
                {product.rating.rate} / 5 ({product.rating.count} reviews)
              </span>
            </div>
          </div>

          <AddRatingSection productTitle={product.title} />
        </section>
      </div>
    </main>
  );
};

export default ProductDetail;