// import { Link } from "react-router-dom";
// import type { Product } from "../../types/product";
// import { useCart } from "../../context/CartContext";
// import "./ProductCard.scss";

// interface Props {
//   product: Product;
// }

// const ProductCard = ({ product }: Props) => {
//   const { addToCart } = useCart();

//   return (
//     <article className="card" aria-label={product.title}>
//       <Link to={`/product/${product.id}`} className="card-link">
//         <img src={product.image} alt={product.title} />
//         <h3>{product.title}</h3>
//         <p className="price">${product.price}</p>
//         <span className="category">{product.category}</span>
//         <small>⭐ {product.rating.rate}</small>
//       </Link>
//       <button
//         type="button"
//         className="add-to-cart"
//         onClick={() => addToCart(product)}
//         aria-label={`Add ${product.title} to cart`}
//       >
//         Add to Cart
//       </button>
//     </article>
//   );
// };

// export default ProductCard;

// import { useState } from "react";
// import { Link } from "react-router-dom";
// import type { Product } from "../../types/product";
// import { useCart } from "../../context/CartContext";
// import "./ProductCard.scss";

// interface Props {
//   product: Product;
// }

// const CartIcon = () => (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     width="16"
//     height="16"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
//     <line x1="3" y1="6" x2="21" y2="6" />
//     <path d="M16 10a4 4 0 0 1-8 0" />
//   </svg>
// );

// const ProductCard = ({ product }: Props) => {
//   const { addToCart } = useCart();
//   const [added, setAdded] = useState(false);

//   const handleAddToCart = (e: React.MouseEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     addToCart(product);
//     setAdded(true);
//     setTimeout(() => setAdded(false), 1800);
//   };

//   return (
//     <article className="card" aria-label={product.title}>
//       <Link to={`/product/${product.id}`} className="card-image-wrap">
//         <img
//           src={product.image}
//           alt={product.title}
//           className="card-image"
//           loading="lazy"
//         />
//         {/* Hover overlay with quick-add */}
//         <div className="card-overlay">
//           <button
//             type="button"
//             className={`card-quick-add${added ? " card-quick-add--added" : ""}`}
//             onClick={handleAddToCart}
//             aria-label={`Add ${product.title} to cart`}
//           >
//             {added ? (
//               "✓ Added"
//             ) : (
//               <>
//                 <CartIcon /> Quick Add
//               </>
//             )}
//           </button>
//         </div>
//       </Link>

//       {/* Info below image */}
//       <div className="card-info">
//         <Link to={`/product/${product.id}`} className="card-info-link">
//           <h3 className="card-title">{product.title.toUpperCase()}</h3>
//           <p className="card-price">$ {product.price}</p>
//           <div className="card-rating">
//             {Array.from({ length: 5 }).map((_, i) => {
//               const filled = i < Math.floor(product.rating.rate);
//               const partial = !filled && i < product.rating.rate;
//               return (
//                 <span
//                   key={i}
//                   className={`star ${filled ? "star--full" : partial ? "star--half" : "star--empty"}`}
//                 >
//                   ★
//                 </span>
//               );
//             })}
//             <span className="card-rating-count">({product.rating.count})</span>
//           </div>
//         </Link>
//       </div>
//     </article>
//   );
// };

// export default ProductCard;

import { useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "../../types/product";
import { useCart } from "../../context/CartContext";
import "./ProductCard.scss";

interface Props {
  product: Product;
}

const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"
    viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const HeartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"
    viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

// Derive a mock "sale" based on product id so some cards show a badge
const isSale = (id: number) => id % 5 === 0;

const ProductCard = ({ product }: Props) => {
  const { addToCart } = useCart();
  const [added, setAdded]   = useState(false);
  const [wished, setWished] = useState(false);
  const sale = isSale(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleWish = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setWished(v => !v);
  };

  return (
    <article className="card" aria-label={product.title}>
      <Link to={`/product/${product.id}`} className="card-image-wrap">
        <img
          src={product.image}
          alt={product.title}
          className="card-image"
          loading="lazy"
        />

        {/* Sale badge */}
        {sale && <span className="card-badge">Sale</span>}

        {/* Wishlist */}
        <button
          type="button"
          className="card-wish"
          onClick={handleWish}
          aria-label="Add to wishlist"
          style={wished ? { opacity: 1, transform: "scale(1)", background: "#111", color: "#fff" } : undefined}
        >
          <HeartIcon />
        </button>

        {/* Quick add overlay */}
        <div className="card-overlay">
          <button
            type="button"
            className={`card-quick-add${added ? " card-quick-add--added" : ""}`}
            onClick={handleAddToCart}
            aria-label={`Add ${product.title} to cart`}
          >
            {added ? "✓ Added" : <><CartIcon /> Quick Add</>}
          </button>
        </div>
      </Link>

      {/* Info below image */}
      <div className="card-info">
        <Link to={`/product/${product.id}`} className="card-info-link">
          <span className="card-category">{product.category}</span>
          <h3 className="card-title">{product.title.toUpperCase()}</h3>

          <div className="card-price-row">
            <p className="card-price">$ {product.price}</p>
            {sale && (
              <p className="card-price-original">
                $ {(product.price * 1.2).toFixed(2)}
              </p>
            )}
          </div>

          <div className="card-rating">
            {Array.from({ length: 5 }).map((_, i) => {
              const filled  = i < Math.floor(product.rating.rate);
              const partial = !filled && i < product.rating.rate;
              return (
                <span
                  key={i}
                  className={`star ${filled ? "star--full" : partial ? "star--half" : "star--empty"}`}
                >★</span>
              );
            })}
            <span className="card-rating-count">({product.rating.count})</span>
          </div>
        </Link>
      </div>
    </article>
  );
};

export default ProductCard;