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
        setError(
          err instanceof Error ? err.message : "Failed to fetch product."
        );
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="detail">
        <button onClick={() => navigate("/")}>← Back</button>
        <ErrorMessage message={error} />
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <main className="detail">
      <button onClick={() => navigate("/")}>← Back</button>

      <div className="content">
        <img src={product.image} alt={product.title} />

        <section className="detail-info" aria-label="Product details and purchase options">
          <h2>{product.title}</h2>
          <p className="detail-price">${product.price}</p>
          <p className="detail-rating">⭐ {product.rating.rate} · {product.rating.count} reviews</p>

          <p className="detail-description">{product.description}</p>

          <div className="detail-meta-table">
            <div className="row">
              <span className="label">Category</span>
              <span className="value">{product.category}</span>
            </div>
            <div className="row">
              <span className="label">Price</span>
              <span className="value">${product.price}</span>
            </div>
            <div className="row">
              <span className="label">Rating</span>
              <span className="value">
                {product.rating.rate} / 5 ({product.rating.count})
              </span>
            </div>
          </div>

          <div className="detail-quantity">
            <span className="label">Quantity</span>
            <div className="qty-controls">
              <button
                type="button"
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(q => q + 1)}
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

          <AddRatingSection productTitle={product.title} />
        </section>
      </div>
    </main>
  );
};

export default ProductDetail;