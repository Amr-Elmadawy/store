import React, { createContext, useEffect, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext();

export default function CartProvider({ children }) {
  //favorites

  const [favorites, setFavorites] = useState(() => {
    const storeFav = localStorage.getItem("favorites");
    return storeFav ? JSON.parse(storeFav) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addToFav = (item) => {
    const alreadyAdded = favorites.some((i) => i.id === i.item);
    if (alreadyAdded) {
      return;
    } else {
      setFavorites((prev) => [...prev, item]);
    }
  };
  const removeFormFavorites = (id) => {
    setFavorites((prev) => prev.filter((i) => i.id !== id));
  };

  ////////////////////////////////////////////
  const [cartItems, setCartItems] = useState(() => {
    const storeCart = localStorage.getItem("cart");
    return storeCart ? JSON.parse(storeCart) : [];
  });
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);
  const addToCart = (item) => {
    const alreadyAdded = cartItems.find((i) => i.id === item.id);
    if (alreadyAdded) {
      return;
    } else {
      setCartItems((prevCart) => [...prevCart, { ...item, quantity: 1 }]);
    }
  };

  const quantityIncrement = (id) => {
    setCartItems((prevItem) =>
      prevItem.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const quantityDecrement = (id) => {
    setCartItems((prevItem) =>
      prevItem.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  };

  const removeItem = (item) => {
    setCartItems((prev) => prev.filter((i) => i.id !== item.id));
  };
  return (
    <CartContext.Provider
      value={{
        addToCart,
        cartItems,
        removeItem,
        quantityIncrement,
        quantityDecrement,
        addToFav,
        favorites,
        removeFormFavorites,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
