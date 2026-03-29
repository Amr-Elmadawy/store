import { useContext } from "react";
import {
  FaStar,
  FaStarHalfAlt,
  FaShare,
  FaShoppingCart,
  FaRegHeart,
  FaCheck,
} from "react-icons/fa";
import { Link } from "react-router";
import { CartContext } from "../Context/CartContext";
import toast from "react-hot-toast";

const Products = ({ item }) => {
  const { addToCart, cartItems, addToFav, favorites, removeFormFavorites } =
    useContext(CartContext);
  const isInCart = cartItems.some((i) => i.id === item.id);
  const isInFav = favorites.some((i) => i.id === item.id);

  const toastAddToFav = () => {
    if (isInFav) {
      removeFormFavorites(item.id);
      toast.error(`${item.title} Removed Form favorites`);
    } else {
      addToFav(item);
      toast.success(`${item.title} Added To Favorites`);
    }
  };
  const toastAddToCart = () => {
    addToCart(item);
    toast.success(
      <div className="flex gap-5 items-center min-w-100">
        <img
          src={item.images[0]}
          alt={item.title}
          className="w-auto h-15 object-contain "
        />

        <div className="flex flex-col gap-1 justify-between ">
          <strong className="truncate max-w-50">{item.title}</strong>
          Added To Cart
          <Link
            to="/cart"
            className="bg-blue-500 text-white py-2 px-3 w-fit rounded-full"
          >
            View Cart
          </Link>
        </div>
      </div>,
      { duration: 3500 },
    );
  };
  return (
    <section className=" ">
      <div
        className={`w-3/4  md:w-62.5 mx-auto  py-6.25 px-3.75 relative border border-zinc-300 rounded-lg  hover:border-blue-400 hover:shadow-lg group transition-all overflow-hidden `}
      >
        <div
          className={` transition-transform duration-600 flex items-center gap-2 absolute -left-1/2 -translate-x-1/2 top-2  text-blue-500 ${isInCart ? "left-1/2 -translate-x-1/2" : ""} `}
        >
          <span className="text-green-500 text-[14px]">
            <FaCheck />
          </span>
          In Cart
        </div>
        <Link to={`/products/${item.id}`}>
          <div className="h-45 mb-7.5 mt-1">
            <img
              src={item.images[0]}
              alt={item.title}
              className="w-full h-40   object-contain p-3 transition duration-300 group-hover:scale-110 "
            />
          </div>

          <div className="text-center">
            <h3 className="text-base md:text-xl text-zinc-700 capitalize truncate max-w-full">
              {item.title}
            </h3>
            <div className="flex justify-center text-amber-300 gap-1 my-2 md:my-3 text-sm md:text-xl">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStarHalfAlt />
            </div>
            <div className="text-base md:text-xl text-blue-500 font-bold">
              <span>$ {item.price}</span>
            </div>
          </div>
        </Link>

        <div className="absolute  flex flex-col right-5 md:-right-20 top-1/2 -translate-y-1/2 gap-5   text-blue-400 w-fit  group-hover:right-5 transition-all">
          <span
            className={` rounded-full p-2  ${isInCart ? "bg-blue-500 text-white pointer-events-none" : "bg-zinc-100 cursor-pointer"}`}
            onClick={toastAddToCart}
          >
            <FaShoppingCart />
          </span>
          <span
            className={` rounded-full p-2 cursor-pointer ${isInFav ? "bg-blue-500 text-white" : "bg-zinc-100"} `}
            onClick={toastAddToFav}
          >
            <FaRegHeart />
          </span>
          <span className="bg-zinc-100 rounded-full p-2 cursor-pointer">
            <FaShare />
          </span>
        </div>
      </div>
    </section>
  );
};

export default Products;
