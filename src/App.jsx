import { Route, Routes, useLocation } from "react-router";
import BottomHeader from "./components/header/BottomHeader";
import TopHeader from "./components/header/TopHeader";
import Home from "./pages/Home";
import ProductsDetails from "./pages/ProductsDetails";
import Cart from "./pages/Cart/Cart";
import { Toaster } from "react-hot-toast";
import ScrollTop from "./components/ScrollTop";
import { AnimatePresence } from "framer-motion";
import CategoryPage from "./pages/CategoryPage";
import SearchResults from "./pages/SearchResults";
import Favorites from "./pages/Favorites/Favorites";
function App() {
  const location = useLocation();
  return (
    <>
      <header>
        <TopHeader />
        <BottomHeader />
      </header>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#e9e9e9",
            borderRadius: "5px",
            padding: "14px",
          },
        }}
      />
      <ScrollTop />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path={"/"} element={<Home />} />
          <Route path={"/products/:id"} element={<ProductsDetails />} />
          <Route path={"/cart"} element={<Cart />} />
          <Route path={"/favorites"} element={<Favorites />} />
          <Route path={"/search"} element={<SearchResults />} />
          <Route path={"/category/:category"} element={<CategoryPage />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
