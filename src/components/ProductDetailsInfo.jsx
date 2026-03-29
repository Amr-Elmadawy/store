import React, { useContext } from "react";
import { FaRegHeart, FaShare, FaStar, FaStarHalfAlt } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { CartContext } from "./Context/CartContext";

const ProductDetailsInfo = ({
  toastAddToCart,
  product,
  toastAddToFav,
  isInFav,
}) => {
  const { cartItems } = useContext(CartContext);
  const isInCart = cartItems.some((i) => i.id === product.id);

  return (
    <div className="flex-1 text-center md:text-start">
      <h2 className="text-3xl text-blue-500 font-bold my-10">
        {product.title}
      </h2>
      <div className="flex text-amber-300 gap-1 my-3 text-xl justify-center md:justify-start">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfAlt />
      </div>
      <p className="text-2xl text-zinc-600  mb-5">
        $ <span>{product.price}</span>
      </p>
      <p className="mb-5 font-semibold">
        Availability:{" "}
        <span className="text-blue-500">{product.availabilityStatus}</span>
      </p>
      <p className="mb-5 font-semibold">
        Brand: <span className="text-blue-500">{product.brand}</span>
      </p>
      <p className="mb-5 text-zinc-600 md:px-0 px-10">{product.description}</p>
      <p className="md:text-xl text-base font-semibold text-blue-500 mb-5">
        Hurry Up! Only<span> {product.stock} </span>products left in stock.
      </p>
      <div className="flex justify-center md:justify-start items-center">
        <button
          className={`cursor-pointer  flex  items-center text-lg gap-2 mb-5 w-fit rounded  px-4 py-3 border-2  transition-all duration-300 hover:scale-105 ${isInCart ? "pointer-events-none bg-white text-blue-500 border-blue-500" : "text-white bg-linear-to-b from-blue-600 to-blue-500"}`}
          onClick={toastAddToCart}
        >
          {isInCart ? "Item In Cart" : `Add To Cart`}
          <TiShoppingCart />
        </button>
      </div>
      <div className="flex justify-center md:justify-start  items-center gap-3">
        <span
          className={`p-2  text-xl rounded-full  ${isInFav ? "bg-blue-500 text-white" : "bg-zinc-200 text-blue-500 hover:bg-blue-500 hover:text-white"}`}
          onClick={toastAddToFav}
        >
          <FaRegHeart />
        </span>
        <span className="p-2 bg-zinc-200 text-xl rounded-full text-blue-500 hover:bg-blue-500 hover:text-white">
          <FaShare />
        </span>
      </div>
    </div>
  );
};

export default ProductDetailsInfo;
