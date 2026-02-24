// import { Link } from "react-router-dom";
// import { useCart } from "../../context/CartContext";
// import { useTheme } from "../../context/ThemeContext";
// import { useFilters } from "../../context/FiltersContext";
// import { useProductsData } from "../../context/ProductsContext";
// import "./Header.scss";

// const Header = () => {
//   const { cart } = useCart();
//   const { dark, setDark } = useTheme();
//   const { search, setSearch, category, setCategory, sort, setSort } = useFilters();
//   const { categories, loading } = useProductsData();

//   const cartLabel =
//     cart.length === 0
//       ? "Cart, no items"
//       : `Cart with ${cart.length} item${cart.length > 1 ? "s" : ""}`;

//   return (
//     <header className="header">
//       <div className="header-inner">
//         <div className="nav-left">
//           <button
//             type="button"
//             className="menu-button"
//             aria-label="Open navigation menu"
//           >
//             ☰
//           </button>

//           <Link to="/" className="brand-wordmark">
//             MINI SHOP
//           </Link>
//         </div>

//         <nav className="nav-center" aria-label="Product controls">
//           <input
//             className="nav-search"
//             type="search"
//             placeholder="Search products..."
//             aria-label="Search products by title"
//             value={search}
//             onChange={e => setSearch(e.target.value)}
//           />

//           <select
//             className="nav-select"
//             aria-label="Filter products by category"
//             value={category}
//             disabled={loading}
//             onChange={e => setCategory(e.target.value)}
//           >
//             {categories.map(cat => (
//               <option key={cat} value={cat}>
//                 {cat}
//               </option>
//             ))}
//           </select>

//           <select
//             className="nav-select"
//             aria-label="Sort products by price"
//             value={sort}
//             onChange={e => setSort(e.target.value as typeof sort)}
//           >
//             <option value="">Sort</option>
//             <option value="low">Price: Low → High</option>
//             <option value="high">Price: High → Low</option>
//           </select>
//         </nav>

//         <div className="nav-right">
//           <button
//             type="button"
//             className="icon-button"
//             aria-label="Search"
//           >
//             🔍
//           </button>

//           <button
//             type="button"
//             className="icon-button theme-toggle"
//             onClick={() => setDark(!dark)}
//             aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
//           >
//             {dark ? "☀" : "🌙"}
//           </button>

//           <Link to="/cart" className="cart-button" aria-label={cartLabel}>
//             <span className="cart-icon">🛒</span>
//             <span className="cart-count">{cart.length}</span>
//           </Link>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;


import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useTheme } from "../../context/ThemeContext";
import { useFilters, type SortValue } from "../../context/FiltersContext";
import { useProductsData } from "../../context/ProductsContext";
import "./Header.scss";

// ── Icons ─────────────────────────────────────────────────
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const HeartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);
const BagIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
);
const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
);
const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);
const ChevronDown = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);
const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);
const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

// ── Sort options (matching reference screenshot) ───────────
const SORT_OPTIONS = [
  { value: "",     label: "Featured" },
  { value: "low",  label: "Price, low to high" },
  { value: "high", label: "Price, high to low" },
];

// ── Component ─────────────────────────────────────────────
const Header = () => {
  const { cart } = useCart();
  const { dark, setDark } = useTheme();
  const { search, setSearch, category, setCategory, sort, setSort } = useFilters();
  const { categories } = useProductsData();

  const [, setCategoryOpen] = useState(false);
  const [sortOpen,     setSortOpen]     = useState(false);
  const [searchOpen,   setSearchOpen]   = useState(false);
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);

  const categoryRef = useRef<HTMLDivElement>(null);
  const sortRef     = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target as Node)) setCategoryOpen(false);
      if (sortRef.current     && !sortRef.current.contains(e.target as Node))     setSortOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Lock scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const cartLabel     = cart.length === 0 ? "Cart, no items" : `Cart with ${cart.length} item${cart.length > 1 ? "s" : ""}`;
  const currentSort   = SORT_OPTIONS.find(o => o.value === sort) ?? SORT_OPTIONS[0];


const handleCategorySelect = (cat: string) => {
  setCategory(cat === "All" ? "" : cat);  // "" = show all products
  setCategoryOpen(false);
  setMobileOpen(false);
};

  const handleSortSelect = (value: string) => {
  setSort(value as SortValue);
  setSortOpen(false);
  setMobileOpen(false);
};


  return (
    <>
      <header className={`header${dark ? " header--dark" : ""}`}>

        {/* ── Topbar ───────────────────────────────────── */}
        <div className="header-topbar">
          <div className="topbar-inner">
            <span className="topbar-promo">Enjoy Free Shipping on orders over LKR 10,000 🚚</span>
            <span className="topbar-contact">Any inquiries? <strong>077 8409997</strong></span>
          </div>
        </div>

        {/* ── Expandable search bar ─────────────────────── */}
        {searchOpen && (
          <div className="header-searchbar">
            <div className="searchbar-inner">
              <span className="searchbar-icon"><SearchIcon /></span>
              <input
                autoFocus
                type="search"
                className="searchbar-input"
                placeholder="Search products…"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <button className="searchbar-close" onClick={() => { setSearchOpen(false); setSearch(""); }}>✕</button>
            </div>
          </div>
        )}

        {/* ── Main row ─────────────────────────────────── */}
        <div className="header-main">
          {/* Mobile hamburger */}
          <button className="action-btn mobile-only" aria-label="Open menu" onClick={() => setMobileOpen(true)}>
            <MenuIcon />
          </button>

          {/* Centered logo */}
          <div className="header-logo">
            <Link to="/" className="brand-wordmark">MINI SHOP</Link>
          </div>

          {/* Right actions */}
          <div className="nav-actions">
            <button className="action-btn" aria-label="Search" onClick={() => setSearchOpen(v => !v)}>
              <SearchIcon />
            </button>
            <button className="action-btn desktop-only" aria-label="Account">
              <UserIcon />
            </button>
            <button className="action-btn desktop-only" aria-label="Wishlist">
              <HeartIcon />
            </button>
            <Link to="/cart" className="action-btn action-btn--cart" aria-label={cartLabel}>
              <BagIcon />
              {cart.length > 0 && <span className="action-badge">{cart.length}</span>}
            </Link>
            <button className="action-btn" onClick={() => setDark(!dark)} aria-label="Toggle theme">
              {dark ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </div>

        {/* ── Desktop nav row ───────────────────────────── */}
        <nav className="header-nav desktop-only" aria-label="Main navigation">

     

       

        </nav>
      </header>

      {/* ── Mobile drawer ────────────────────────────────── */}
      {mobileOpen && (
        <div className={`mobile-overlay${dark ? " dark" : ""}`} onClick={() => setMobileOpen(false)}>
          <div className="mobile-drawer" onClick={e => e.stopPropagation()}>
            <div className="drawer-header">
              <span className="drawer-title">MENU</span>
              <button className="action-btn" onClick={() => setMobileOpen(false)} aria-label="Close">
                <CloseIcon />
              </button>
            </div>

            <div className="drawer-body">
              {/* Category section */}
              <div className="drawer-section">
                <button
                  className={`drawer-section-trigger${mobileCatOpen ? " is-open" : ""}`}
                  onClick={() => setMobileCatOpen(v => !v)}
                >
                  CATEGORY
                  <span className={`trigger-chevron${mobileCatOpen ? " rotated" : ""}`}><ChevronDown /></span>
                </button>
                {mobileCatOpen && (
                  <div className="drawer-sub">
                    <button
                      className={`drawer-sub-item${!category ? " is-active" : ""}`}
                      onClick={() => handleCategorySelect("All")}
                    >All</button>
                    {categories?.filter(c => c !== "All").map(cat => (
                      <button
                        key={cat}
                        className={`drawer-sub-item${category === cat ? " is-active" : ""}`}
                        onClick={() => handleCategorySelect(cat)}
                      >{cat}</button>
                    ))}
                  </div>
                )}
              </div>

              {/* Sort section */}
             <div className="nav-dropdown nav-sort-dropdown" ref={sortRef}>
            <button
              className={`sort-trigger${sortOpen ? " is-open" : ""}`}
              onClick={() => { setSortOpen(v => !v); setCategoryOpen(false); }}
              aria-haspopup="listbox"
              aria-expanded={sortOpen}
            >
              <span className="sort-current">{currentSort.label}</span>
              <span className={`trigger-chevron${sortOpen ? " rotated" : ""}`}><ChevronDown /></span>
            </button>

            {sortOpen && (
              <ul className="drop-menu sort-menu" role="listbox">
                {SORT_OPTIONS.map(opt => (
                  <li key={opt.value}>
                    <button
                      className={`drop-item${sort === opt.value ? " is-active" : ""}`}
                      onClick={() => handleSortSelect(opt.value)}
                    >{opt.label}</button>
                  </li>
                ))}
              </ul>
            )}
          </div>

              {/* Bottom icons */}
              <div className="drawer-icons">
                <button className="action-btn" aria-label="Account"><UserIcon /></button>
                <button className="action-btn" aria-label="Wishlist"><HeartIcon /></button>
                <Link to="/cart" className="action-btn action-btn--cart" onClick={() => setMobileOpen(false)} aria-label={cartLabel}>
                  <BagIcon />
                  {cart.length > 0 && <span className="action-badge">{cart.length}</span>}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;