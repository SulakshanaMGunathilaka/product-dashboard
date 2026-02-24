// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { CartProvider } from "./context/CartContext";

// import Header from "./components/Header/Header";
// import Footer from "./components/Footer/Footer";
// import ProductList from "./pages/ProductList/ProductList";
// import ProductDetail from "./pages/ProductDetail/ProductDetail";
// import Cart from "./pages/Cart/Cart";
// import "./styles/global.scss";
// import "./styles/_dark.scss";
// import { ThemeProvider } from "./context/ThemeContext";
// import { ProductsProvider } from "./context/ProductsContext";
// import { FiltersProvider } from "./context/FiltersContext";

// function App() {
//   return (
//     <ThemeProvider>
//       <CartProvider>
//         <ProductsProvider>
//           <FiltersProvider>
//             <BrowserRouter>
//               <div className="app-layout">
//                 <Header />
//                 <div className="app-main">
//                   <Routes>
//                     <Route path="/" element={<ProductList />} />
//                     <Route path="/product/:id" element={<ProductDetail />} />
//                     <Route path="/cart" element={<Cart />} />
//                   </Routes>
//                 </div>
//                 <Footer />
//               </div>
//             </BrowserRouter>
//           </FiltersProvider>
//         </ProductsProvider>
//       </CartProvider>
//     </ThemeProvider>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import HomePage from "./pages/Home/HomePage";           // ← new
import ProductDetail from "./pages/ProductDetail/ProductDetail";
import Cart from "./pages/Cart/Cart";
import "./styles/global.scss";
import "./styles/_dark.scss";
import { ThemeProvider } from "./context/ThemeContext";
import { ProductsProvider } from "./context/ProductsContext";
import { FiltersProvider } from "./context/FiltersContext";

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <ProductsProvider>
          <FiltersProvider>
            <BrowserRouter>
              <div className="app-layout">
                <Header />
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                  <Route path="/cart" element={<Cart />} />
                </Routes>
                <Footer />
              </div>
            </BrowserRouter>
          </FiltersProvider>
        </ProductsProvider>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;