// import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

// export type SortValue = "" | "low" | "high";

// interface FiltersContextType {
//   search: string;
//   setSearch: (value: string) => void;
//   category: string;
//   setCategory: (value: string) => void;
//   sort: SortValue;
//   setSort: (value: SortValue) => void;
// }

// const FiltersContext = createContext<FiltersContextType | undefined>(undefined);

// export const FiltersProvider = ({ children }: { children: ReactNode }) => {
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("all");
//   const [sort, setSort] = useState<SortValue>("");

//   const value = useMemo<FiltersContextType>(() => {
//     return { search, setSearch, category, setCategory, sort, setSort };
//   }, [search, category, sort]);

//   return <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>;
// };

// // eslint-disable-next-line react-refresh/only-export-components
// export const useFilters = () => {
//   const ctx = useContext(FiltersContext);
//   if (!ctx) {
//     throw new Error("useFilters must be used within a FiltersProvider");
//   }
//   return ctx;
// };

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type SortValue = "" | "best" | "az" | "za" | "low" | "high" | "old" | "new";

interface FiltersContextType {
  search: string;
  setSearch: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  sort: SortValue;
  setSort: (value: SortValue) => void;
}

const FiltersContext = createContext<FiltersContextType | undefined>(undefined);

export const FiltersProvider = ({ children }: { children: ReactNode }) => {
  const [search,   setSearch]   = useState("");
  const [category, setCategory] = useState("");  // "" = show ALL, was "all" before
  const [sort,     setSort]     = useState<SortValue>("");

  const value = useMemo<FiltersContextType>(() => ({
    search, setSearch,
    category, setCategory,
    sort, setSort,
  }), [search, category, sort]);

  return <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useFilters = () => {
  const ctx = useContext(FiltersContext);
  if (!ctx) throw new Error("useFilters must be used within a FiltersProvider");
  return ctx;
};