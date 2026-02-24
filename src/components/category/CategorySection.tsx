// import { useNavigate } from "react-router-dom";
// import { useProductsData } from "../../context/ProductsContext";
// import { useFilters } from "../../context/FiltersContext";
// import "./CategorySection.scss";

// const CATEGORY_CONFIG: Record<string, { label: string }> = {
//   "men's clothing":   { label: "MEN'S" },
//   "women's clothing": { label: "WOMEN'S" },
//   "electronics":      { label: "ELECTRONICS" },
//   "jewelery":         { label: "JEWELERY" },
// };

// const CategorySection = () => {
//   const { products, loading } = useProductsData();
//   const { setCategory } = useFilters();
//   const navigate = useNavigate();

//   // Pick one representative image per category from loaded products
//   const getCategoryImage = (cat: string) => {
//     const match = products.find(p => p.category === cat);
//     return match?.image ?? "";
//   };

//   const handleClick = (cat: string) => {
//     setCategory(cat);
//     navigate("/");        // navigate to product list page (adjust route if needed)
//   };

//   const categories = Object.keys(CATEGORY_CONFIG);

//   return (
//     <section className="cat-section" aria-label="Shop by category">
//       <div className="cat-grid">
//         {categories.map(cat => {
//           const { label } = CATEGORY_CONFIG[cat];
//           const image = getCategoryImage(cat);

//           return (
//             <button
//               key={cat}
//               type="button"
//               className={`cat-card${loading ? " cat-card--loading" : ""}`}
//               onClick={() => handleClick(cat)}
//               aria-label={`Browse ${label}`}
//             >
//               {/* Image */}
//               {loading ? (
//                 <div className="cat-card__skeleton" />
//               ) : (
//                 <div className="cat-card__image-wrap">
//                   <img
//                     src={image}
//                     alt={label}
//                     className="cat-card__image"
//                     loading="lazy"
//                   />
//                 </div>
//               )}

//               {/* Label bar at bottom */}
//               <div className="cat-card__label">
//                 <span>{label}</span>
//               </div>
//             </button>
//           );
//         })}
//       </div>
//     </section>
//   );
// };

// export default CategorySection;


// import { useNavigate } from "react-router-dom";
// import { useProductsData } from "../../context/ProductsContext";
// import { useFilters } from "../../context/FiltersContext";
// import "./CategorySection.scss";

// const CATEGORY_CONFIG: Record<string, { label: string; description: string; accent: string }> = {
//   "men's clothing":   { label: "MEN'S",       description: "Refined essentials",  accent: "#1a1a2e" },
//   "women's clothing": { label: "WOMEN'S",      description: "Elegant collections", accent: "#2d1b2e" },
//   "electronics":      { label: "ELECTRONICS",  description: "Future forward",      accent: "#0d1b2a" },
//   "jewelery":         { label: "JEWELERY",     description: "Timeless pieces",     accent: "#1c1208" },
// };

// const ArrowIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
//     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <line x1="5" y1="12" x2="19" y2="12"/>
//     <polyline points="12 5 19 12 12 19"/>
//   </svg>
// );

// const CategorySection = () => {
//   const { products, loading } = useProductsData();
//   const { setCategory } = useFilters();

//   const navigate = useNavigate();

//   // Get multiple images per category for a richer feel
//   const getCategoryImages = (cat: string) => {
//     return products
//       .filter(p => p.category === cat)
//       .slice(0, 1)
//       .map(p => p.image);
//   };

//   const handleClick = (cat: string) => {
//     setCategory(cat);
//     // Smooth scroll to top before showing products
//     window.scrollTo({ top: 0, behavior: "smooth" });
//     navigate("/");
//   };

//   const categories = Object.keys(CATEGORY_CONFIG);

//   return (
//     <section aria-label="Shop by category">

//       {/* Section header */}
//       <div className="cat-header">
//         <p className="cat-header__eyebrow">COLLECTIONS</p>
//         <h2 className="cat-header__title">Shop by Category</h2>
//         <p className="cat-header__sub">Discover our curated selection across every style</p>
//       </div>

//       {/* Category grid */}
//       <div className="cat-grid">
//         {categories.map((cat, index) => {
//           const config = CATEGORY_CONFIG[cat];
//           const images = getCategoryImages(cat);
//           const image  = images[0] ?? "";

//           return (
//             <button
//               key={cat}
//               type="button"
//               className={`cat-card${loading ? " cat-card--loading" : ""}`}
//               onClick={() => handleClick(cat)}
//               aria-label={`Shop ${config.label}`}
//               style={{ "--accent": config.accent, "--index": index } as React.CSSProperties}
//             >
//               {/* Skeleton */}
//               {loading ? (
//                 <div className="cat-card__skeleton" />
//               ) : (
//                 <>
//                   {/* Background image */}
//                   <div className="cat-card__image-wrap">
//                     <img
//                       src={image}
//                       alt={config.label}
//                       className="cat-card__image"
//                       loading="lazy"
//                     />
//                   </div>

//                   {/* Dark gradient overlay */}
//                   <div className="cat-card__overlay" />

//                   {/* Index number — decorative */}
//                   <span className="cat-card__number">0{index + 1}</span>

//                   {/* Bottom content */}
//                   <div className="cat-card__content">
//                     <p className="cat-card__desc">{config.description}</p>
//                     <h3 className="cat-card__label">{config.label}</h3>
//                     <div className="cat-card__cta">
//                       <span>Shop Now</span>
//                       <ArrowIcon />
//                     </div>
//                   </div>
//                 </>
//               )}
//             </button>
//           );
//         })}
//       </div>
//     </section>
//   );
// };

// export default CategorySection;


import { useNavigate } from "react-router-dom";
import { useProductsData } from "../../context/ProductsContext";
import { useFilters } from "../../context/FiltersContext";
import { useTheme } from "../../context/ThemeContext";
import "./CategorySection.scss";

const CATEGORY_CONFIG: Record<string, { label: string; description: string }> = {
  "men's clothing":   { label: "MEN'S",      description: "Refined essentials"  },
  "women's clothing": { label: "WOMEN'S",     description: "Elegant collections" },
  "electronics":      { label: "ELECTRONICS", description: "Future forward"      },
  "jewelery":         { label: "JEWELERY",    description: "Timeless pieces"     },
};

const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

interface Props {
  onCategorySelect?: (cat: string) => void; // ← optional callback from parent
}

const CategorySection = ({ onCategorySelect }: Props) => {
  const { products, loading } = useProductsData();
  const { setCategory } = useFilters();
  const { dark } = useTheme();
  const navigate = useNavigate();

  const getCategoryImage = (cat: string) => {
    return products.find(p => p.category === cat)?.image ?? "";
  };

  const handleClick = (cat: string) => {
    setCategory(cat);
    if (onCategorySelect) {
      // Called from HomePage — scroll to products instead of navigate
      onCategorySelect(cat);
    } else {
      // Called standalone — navigate to home with filter applied
      window.scrollTo({ top: 0, behavior: "smooth" });
      navigate("/");
    }
  };

  const categories = Object.keys(CATEGORY_CONFIG);

  return (
    <section className={`cat-section${dark ? " cat-section--dark" : ""}`} aria-label="Shop by category">
      <div className="cat-grid">
        {categories.map((cat, index) => {
          const config = CATEGORY_CONFIG[cat];
          const image  = getCategoryImage(cat);

          return (
            <button
              key={cat}
              type="button"
              className={`cat-card${loading ? " cat-card--loading" : ""}`}
              onClick={() => handleClick(cat)}
              aria-label={`Shop ${config.label}`}
              style={{ "--accent": "", "--index": index } as React.CSSProperties}
            >
              {loading ? (
                <div className="cat-card__skeleton" />
              ) : (
                <>
                  <div className="cat-card__image-wrap">
                    <img src={image} alt={config.label} className="cat-card__image" loading="lazy" />
                  </div>
                  <div className="cat-card__overlay" />
                  <span className="cat-card__number">0{index + 1}</span>
                  <div className="cat-card__content">
                    <p className="cat-card__desc">{config.description}</p>
                    <h3 className="cat-card__label">{config.label}</h3>
                    <div className="cat-card__cta">
                      <span>Shop Now</span>
                      <ArrowIcon />
                    </div>
                  </div>
                </>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default CategorySection;