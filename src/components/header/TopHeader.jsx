import React, { useContext, useState } from "react";
import { Link } from "react-router";
import Logo from "../../assets/icon (1).png";
import { CartContext } from "../Context/CartContext";
import SearchBox from "../SearchBox";
import { FiHeart } from "react-icons/fi";
import { TiShoppingCart } from "react-icons/ti";
import { IoSearch } from "react-icons/io5";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";

const TopHeader = () => {
  const { cartItems, favorites } = useContext(CartContext);
  const [openSearch, setOpenSearch] = useState(false);
  return (
    <section className="fixed top-0 left-0 w-full h-20  z-50 bg-white ">
      <div className=" max-w-325 py-2 mx-auto flex justify-between items-center md:px-0 px-10">
        {/* Logo */}
        <Link to={"./"}>
          <img src={Logo} alt="Logo" className="w-auto h-15  cursor-pointer" />
        </Link>

        {/* Search (Desktop only) */}
        <div className="hidden md:block w-[40%] ">
          <SearchBox />
        </div>

        <button
          className="md:hidden text-2xl bg-blue-500 text-white w-10 h-10 rounded-full flex justify-center items-center"
          onClick={() => setOpenSearch(!openSearch)}
        >
          <IoSearch />
        </button>
        {/* Cart */}
        <div className="flex justify-between items-center gap-3">
          <div className="relative ">
            <Link to={"/favorites"} className="text-3xl cursor-pointer">
              <FiHeart />
              <span
                className={`absolute bottom-4 left-4 w-5 h-5 text-[14px] flex justify-center items-center bg-blue-500 rounded-full text-white ${favorites.length === 0 ? "hidden" : ""}`}
              >
                {favorites.length}
              </span>
            </Link>
          </div>
          <div className="relative">
            <Link to={"/cart"} className="text-4xl cursor-pointer ">
              <TiShoppingCart />
              <span
                className={`absolute bottom-5 left-6 w-5 h-5 text-[14px] flex justify-center items-center bg-blue-500 rounded-full text-white ${cartItems.length === 0 ? "hidden" : ""}`}
              >
                {cartItems.length}
              </span>
            </Link>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {openSearch && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="md:hidden absolute top-full left-0 w-full px-4 py-3 bg-white shadow-md z-40 "
          >
            <SearchBox />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TopHeader;
