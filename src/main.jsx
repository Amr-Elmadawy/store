import { StrictMode } from "react";
import "./index.css";
import App from "./App.jsx";
import ReactDom from "react-dom/client";
import React from "react";
import { BrowserRouter } from "react-router";
import CartProvider from "./components/Context/CartContext.jsx";

ReactDom.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter basename="/">
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
