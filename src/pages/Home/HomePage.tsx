// import { useRef } from "react";
// import { useFilters } from "../../context/FiltersContext";
// import ProductList from "../ProductList/ProductList";
// import "./HomePage.scss";
// import CategorySection from "../../components/category/CategorySection";

// const HomePage = () => {
//   const { category, setCategory } = useFilters();
//   const productListRef = useRef<HTMLDivElement>(null);

//   const handleCategorySelect = (cat: string) => {
//     setCategory(cat);
//     // Smooth scroll down to product list
//     productListRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
//   };

//   return (
//     <div className="home">

//       {/* ── Hero strip ── */}
//       <div className="home-hero">
//         <p className="home-hero__eyebrow">NEW ARRIVALS 2025</p>
//         <h1 className="home-hero__title">Discover Your Style</h1>
//         <p className="home-hero__sub">Curated collections across every category</p>
//       </div>

//       {/* ── Categories ── */}
//       <section className="home-section">
//         <div className="home-section__header">
//           <h2 className="home-section__title">Shop by Category</h2>
//           <p className="home-section__sub">Browse our curated collections</p>
//         </div>
//         <CategorySection onCategorySelect={handleCategorySelect} />
//       </section>

//       {/* ── Divider ── */}
//       <div className="home-divider">
//         <span className="home-divider__line" />
//         <span className="home-divider__text">ALL PRODUCTS</span>
//         <span className="home-divider__line" />
//       </div>

//       {/* ── Product list ── */}
//       <section className="home-section home-section--products" ref={productListRef}>
//         <div className="home-section__header">
//           <h2 className="home-section__title">
//             {category
//               ? `${category.charAt(0).toUpperCase() + category.slice(1)}`
//               : "All Products"
//             }
//           </h2>
//           {category && (
//             <button
//               className="home-clear-filter"
//               onClick={() => setCategory("")}
//             >
//               ✕ Clear filter
//             </button>
//           )}
//         </div>
//         <ProductList />
//       </section>

//     </div>
//   );
// };

// export default HomePage;

import { useRef, useState } from "react";
import { useFilters } from "../../context/FiltersContext";

import ProductList from "../ProductList/ProductList";
import "./HomePage.scss";
import CategorySection from "../../components/category/CategorySection";

const ChevronDown = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

const SORT_OPTIONS = [
  { value: "",     label: "Featured" },
  { value: "low",  label: "Price, low to high" },
  { value: "high", label: "Price, high to low" },
];


const HomePage = () => {
  const { category, setCategory, sort, setSort } = useFilters();
  const productListRef = useRef<HTMLDivElement>(null);

  const handleCategorySelect = (cat: string) => {
    setCategory(cat);
    productListRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
const [sortOpen, setSortOpen] = useState(false);
const sortRef = useRef<HTMLDivElement>(null);
  const currentSortLabel = SORT_OPTIONS.find(o => o.value === sort)?.label ?? "Featured";

return (
  <div className="home">

    {/* ── Hero: full bleed ── */}
    <div className="home-hero">
      <p className="home-hero__eyebrow">NEW ARRIVALS 2025</p>
      <h1 className="home-hero__title">Discover Your Style</h1>
      <p className="home-hero__sub">Curated collections across every category</p>
    </div>

    {/* ── Constrained content ── */}
    <div className="app-main">

      {/* ── Categories ── */}
      <section className="home-section">
        <div className="home-section__header">
          <h2 className="home-section__title">Shop By Category</h2>
          <p className="home-section__sub">Browse our curated collections</p>
        </div>
        <CategorySection onCategorySelect={handleCategorySelect} />
      </section>

      {/* ── Divider ── */}
      <div className="home-divider">
        <span className="home-divider__line" />
        <span className="home-divider__text">ALL PRODUCTS</span>
        <span className="home-divider__line" />
      </div>

      {/* ── Product list ── */}
      <section className="home-section home-section--products" ref={productListRef}>
        <div className="home-section__header">
          <div className="home-section__left">
            <h2 className="home-section__title">
              {category
                ? category.charAt(0).toUpperCase() + category.slice(1)
                : "All Products"}
            </h2>
            {category && (
              <button className="home-clear-filter" onClick={() => setCategory("")}>
                ✕ Clear
              </button>
            )}
          </div>

          <div className="nav-dropdown nav-sort-dropdown" ref={sortRef}>
            <button
              className={`sort-trigger${sortOpen ? " is-open" : ""}`}
              onClick={() => setSortOpen(v => !v)}
              aria-haspopup="listbox"
              aria-expanded={sortOpen}
            >
              <span className="sort-current">{currentSortLabel}</span>
              <span className={`trigger-chevron${sortOpen ? " rotated" : ""}`}>
                <ChevronDown />
              </span>
            </button>

            {sortOpen && (
              <ul className="drop-menu sort-menu" role="listbox">
                {SORT_OPTIONS.map(opt => (
                  <li key={opt.value}>
                    <button
                      className={`drop-item${sort === opt.value ? " is-active" : ""}`}
                      onClick={() => { setSort(opt.value as typeof sort); setSortOpen(false); }}
                    >{opt.label}</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <ProductList />
      </section>

    </div>
  </div>
);
};

export default HomePage;