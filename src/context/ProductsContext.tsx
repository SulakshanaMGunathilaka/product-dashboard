// import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
// import { fetchProducts } from "../api/productApi";
// import type { Product } from "../types/product";

// interface ProductsContextType {
//   products: Product[];
//   categories: string[];
//   loading: boolean;
//   error: string | null;
//   reload: () => void;
// }

// const ProductsContext = createContext<ProductsContextType | undefined>(undefined);

// export const ProductsProvider = ({ children }: { children: ReactNode }) => {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [reloadKey, setReloadKey] = useState(0);

//   useEffect(() => {
//     let mounted = true;

//     const load = async () => {
//       setLoading(true);
//       setError(null);
//       try {
//         const data = await fetchProducts();
//         if (mounted) setProducts(data);
//       } catch (err: unknown) {
//         if (mounted) {
//           setError(err instanceof Error ? err.message : "Something went wrong.");
//         }
//       } finally {
//         if (mounted) setLoading(false);
//       }
//     };

//     load();

//     return () => {
//       mounted = false;
//     };
//   }, [reloadKey]);

//   const categories = useMemo(() => {
//     return ["all", ...new Set(products.map(p => p.category))];
//   }, [products]);

//   const value = useMemo<ProductsContextType>(() => {
//     return {
//       products,
//       categories,
//       loading,
//       error,
//       reload: () => setReloadKey(k => k + 1),
//     };
//   }, [products, categories, loading, error]);

//   return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
// };

// // eslint-disable-next-line react-refresh/only-export-components
// export const useProductsData = () => {
//   const ctx = useContext(ProductsContext);
//   if (!ctx) {
//     throw new Error("useProductsData must be used within a ProductsProvider");
//   }
//   return ctx;
// };

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { fetchProducts } from "../api/productApi";
import type { Product } from "../types/product";

interface ProductsContextType {
  products: Product[];
  categories: string[];
  loading: boolean;
  error: string | null;
  reload: () => void;
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);

export const ProductsProvider = ({ children }: { children: ReactNode }) => {
  const [products,   setProducts]   = useState<Product[]>([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState<string | null>(null);
  const [reloadKey,  setReloadKey]  = useState(0);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchProducts();
        if (mounted) setProducts(data);
      } catch (err: unknown) {
        if (mounted) {
          setError(err instanceof Error ? err.message : "Something went wrong.");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => { mounted = false; };
  }, [reloadKey]);

  const categories = useMemo(() => {
    // No "all" string — Header adds the ALL button itself
    return [...new Set(products.map(p => p.category))];
  }, [products]);

  const value = useMemo<ProductsContextType>(() => ({
    products,
    categories,
    loading,
    error,
    reload: () => setReloadKey(k => k + 1),
  }), [products, categories, loading, error]);

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useProductsData = () => {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error("useProductsData must be used within a ProductsProvider");
  return ctx;
};