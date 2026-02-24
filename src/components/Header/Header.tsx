import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useTheme } from "../../context/ThemeContext";
import { useFilters } from "../../context/FiltersContext";
import { useProductsData } from "../../context/ProductsContext";
import "./Header.scss";

const UserIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
const HeartIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);
const BagIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);
const SunIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);
const MoonIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);
const ChevronDown = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="11"
    height="11"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);
const MenuIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);
const CloseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const Header = () => {
  const { cart } = useCart();
  const { dark, setDark } = useTheme();
  const { category, setCategory } = useFilters();
  const { categories } = useProductsData();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const cartLabel =
    cart.length === 0
      ? "Cart, no items"
      : `Cart with ${cart.length} item${cart.length > 1 ? "s" : ""}`;

  const handleCategorySelect = (cat: string) => {
    setCategory(cat === "All" ? "" : cat);
    setMobileOpen(false);
  };

  return (
    <>
      <header className={`header${dark ? " header--dark" : ""}`}>
        <div className="header-main">
          <button
            className="action-btn mobile-only"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <MenuIcon />
          </button>

          <div className="header-logo">
            <Link to="/" className="brand-wordmark">
              MINI SHOP
            </Link>
          </div>

          <div className="nav-actions">
            <button className="action-btn desktop-only" aria-label="Account">
              <UserIcon />
            </button>
            <button className="action-btn desktop-only" aria-label="Wishlist">
              <HeartIcon />
            </button>
            <Link
              to="/cart"
              className="action-btn action-btn--cart"
              aria-label={cartLabel}
            >
              <BagIcon />
              {cart.length > 0 && (
                <span className="action-badge">{cart.length}</span>
              )}
            </Link>
            <button
              className="action-btn"
              onClick={() => setDark(!dark)}
              aria-label="Toggle theme"
            >
              {dark ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          className={`mobile-overlay${dark ? " dark" : ""}`}
          onClick={() => setMobileOpen(false)}
        >
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <span className="drawer-title">MENU</span>
              <button
                className="action-btn"
                onClick={() => setMobileOpen(false)}
                aria-label="Close"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="drawer-body">
              <div className="drawer-section">
                <button
                  className={`drawer-section-trigger${mobileCatOpen ? " is-open" : ""}`}
                  onClick={() => setMobileCatOpen((v) => !v)}
                >
                  CATEGORY
                  <span
                    className={`trigger-chevron${mobileCatOpen ? " rotated" : ""}`}
                  >
                    <ChevronDown />
                  </span>
                </button>
                {mobileCatOpen && (
                  <div className="drawer-sub">
                    <button
                      className={`drawer-sub-item${!category ? " is-active" : ""}`}
                      onClick={() => handleCategorySelect("All")}
                    >
                      All
                    </button>
                    {categories
                      ?.filter((c) => c !== "All")
                      .map((cat) => (
                        <button
                          key={cat}
                          className={`drawer-sub-item${category === cat ? " is-active" : ""}`}
                          onClick={() => handleCategorySelect(cat)}
                        >
                          {cat}
                        </button>
                      ))}
                  </div>
                )}
              </div>

              <div className="drawer-icons">
                <button className="action-btn" aria-label="Account">
                  <UserIcon />
                </button>
                <button className="action-btn" aria-label="Wishlist">
                  <HeartIcon />
                </button>
                <Link
                  to="/cart"
                  className="action-btn action-btn--cart"
                  onClick={() => setMobileOpen(false)}
                  aria-label={cartLabel}
                >
                  <BagIcon />
                  {cart.length > 0 && (
                    <span className="action-badge">{cart.length}</span>
                  )}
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
