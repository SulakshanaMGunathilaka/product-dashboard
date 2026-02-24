// import { useMemo, useState } from "react";
// import { useProductsData } from "../../context/ProductsContext";
// import { useFilters } from "../../context/FiltersContext";
// import ProductCard from "../../components/ProductCard/ProductCard";
// import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
// import Pagination from "../../components/Pagination/Pagination";
// import SkeletonCard from "../../components/SkeletonCard/SkeletonCard";
// import "./ProductList.scss";

// const ITEMS_PER_PAGE = 8;

// const ProductList = () => {
//   const { products, loading, error } = useProductsData();
//   const { search, category, sort } = useFilters();
//   const [page, setPage] = useState(1);

//   const filtered = useMemo(() => {
//     let data = [...products];

//     if (search) {
//       data = data.filter(p =>
//         p.title.toLowerCase().includes(search.toLowerCase())
//       );
//     }

//     if (category !== "all") {
//       data = data.filter(p => p.category === category);
//     }

//     if (sort === "low") data.sort((a, b) => a.price - b.price);
//     if (sort === "high") data.sort((a, b) => b.price - a.price);

//     return data;
//   }, [products, search, category, sort]);

//   const pageCount = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
//   const currentPage = Math.min(page, pageCount);

//   const paginated = useMemo(() => {
//     const start = (currentPage - 1) * ITEMS_PER_PAGE;
//     return filtered.slice(start, start + ITEMS_PER_PAGE);
//   }, [filtered, currentPage]);

//   if (error) return <ErrorMessage message={error} />;

//   return (
//     <main className="product-list" aria-busy={loading}>
//       <div className="grid">
//         {loading
//           ? Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
//               <SkeletonCard key={index} />
//             ))
//           : paginated.map(product => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//       </div>

//       {!loading && filtered.length > ITEMS_PER_PAGE && (
//         <Pagination
//           total={filtered.length}
//           perPage={ITEMS_PER_PAGE}
//           current={currentPage}
//           onChange={setPage}
//         />
//       )}
//     </main>
//   );
// };

// export default ProductList;


// import { useMemo, useState } from "react";
// import { useProductsData } from "../../context/ProductsContext";
// import { useFilters } from "../../context/FiltersContext";
// import ProductCard from "../../components/ProductCard/ProductCard";
// import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
// import Pagination from "../../components/Pagination/Pagination";
// import SkeletonCard from "../../components/SkeletonCard/SkeletonCard";

// import "./ProductList.scss";
// import CategorySection from "../../components/category/CategorySection";

// const ITEMS_PER_PAGE = 8;

// const ProductList = () => {
//   const { products, loading, error } = useProductsData();
//   const { search, category, sort } = useFilters();
//   const [page, setPage] = useState(1);

//   // Show category section only when no filters are active
//   const showCategorySection = !search.trim() && category === "" && sort === "";

//   const filtered = useMemo(() => {
//     let data = [...products];

//     if (search.trim()) {
//       const q = search.toLowerCase();
//       data = data.filter(p =>
//         p.title.toLowerCase().includes(q) ||
//         p.description?.toLowerCase().includes(q)
//       );
//     }

//     if (category !== "") {
//       data = data.filter(p =>
//         p.category.toLowerCase() === category.toLowerCase()
//       );
//     }

//     switch (sort) {
//       case "low":  data.sort((a, b) => a.price - b.price);              break;
//       case "high": data.sort((a, b) => b.price - a.price);              break;
//       case "az":   data.sort((a, b) => a.title.localeCompare(b.title)); break;
//       case "za":   data.sort((a, b) => b.title.localeCompare(a.title)); break;
//       case "best": data.sort((a, b) => b.rating.rate - a.rating.rate);  break;
//       case "new":  data.sort((a, b) => b.id - a.id);                    break;
//       case "old":  data.sort((a, b) => a.id - b.id);                    break;
//     }

//     return data;
//   }, [products, search, category, sort]);

//   const pageCount   = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
//   const currentPage = Math.min(page, pageCount);

//   const paginated = useMemo(() => {
//     const start = (currentPage - 1) * ITEMS_PER_PAGE;
//     return filtered.slice(start, start + ITEMS_PER_PAGE);
//   }, [filtered, currentPage]);

//   useMemo(() => {
//     setPage(1);
//   // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [search, category, sort]);

//   if (error) return <ErrorMessage message={error} />;

//   return (
//     <main className="product-list" aria-busy={loading}>

//       {/* Category section — only visible on fresh page with no filters */}
//       {showCategorySection && <CategorySection />}

//       <div className="grid">
//         {loading
//           ? Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
//               <SkeletonCard key={i} />
//             ))
//           : paginated.length > 0
//             ? paginated.map(product => (
//                 <ProductCard key={product.id} product={product} />
//               ))
//             : (
//               <p className="no-results">No products found. Try a different filter.</p>
//             )
//         }
//       </div>

//       {!loading && filtered.length > ITEMS_PER_PAGE && (
//         <Pagination
//           total={filtered.length}
//           perPage={ITEMS_PER_PAGE}
//           current={currentPage}
//           onChange={setPage}
//         />
//       )}
//     </main>
//   );
// };

// export default ProductList;


import { useMemo, useState } from "react";
import { useProductsData } from "../../context/ProductsContext";
import { useFilters } from "../../context/FiltersContext";
import ProductCard from "../../components/ProductCard/ProductCard";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import Pagination from "../../components/Pagination/Pagination";
import SkeletonCard from "../../components/SkeletonCard/SkeletonCard";
import "./ProductList.scss";

const ITEMS_PER_PAGE = 8;

const ProductList = () => {
  const { products, loading, error } = useProductsData();
  const { search, category, sort } = useFilters();
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let data = [...products];

    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
      );
    }

    if (category !== "") {
      data = data.filter(p =>
        p.category.toLowerCase() === category.toLowerCase()
      );
    }

    switch (sort) {
      case "low":  data.sort((a, b) => a.price - b.price);              break;
      case "high": data.sort((a, b) => b.price - a.price);              break;
      case "az":   data.sort((a, b) => a.title.localeCompare(b.title)); break;
      case "za":   data.sort((a, b) => b.title.localeCompare(a.title)); break;
      case "best": data.sort((a, b) => b.rating.rate - a.rating.rate);  break;
      case "new":  data.sort((a, b) => b.id - a.id);                    break;
      case "old":  data.sort((a, b) => a.id - b.id);                    break;
    }

    return data;
  }, [products, search, category, sort]);

  const pageCount   = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, pageCount);

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filtered.slice(start, start + ITEMS_PER_PAGE);
  }, [filtered, currentPage]);

  useMemo(() => {
    setPage(1);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, category, sort]);

  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="product-list" aria-busy={loading}>
      <div className="grid">
        {loading
          ? Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
              <SkeletonCard key={i} />
            ))
          : paginated.length > 0
            ? paginated.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            : <p className="no-results">No products found. Try a different filter.</p>
        }
      </div>

      {!loading && filtered.length > ITEMS_PER_PAGE && (
        <Pagination
          total={filtered.length}
          perPage={ITEMS_PER_PAGE}
          current={currentPage}
          onChange={setPage}
        />
      )}
    </div>
  );
};

export default ProductList;