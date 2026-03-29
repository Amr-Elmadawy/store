import React, { useContext } from "react";
import { CartContext } from "../../components/Context/CartContext";
import { FaPlus, FaMinus } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import PageTransition from "../../components/PageTransition";

const Cart = () => {
  const { cartItems, removeItem, quantityIncrement, quantityDecrement } =
    useContext(CartContext);
  const subTotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  return (
    <PageTransition>
      <section className="py-45 flex justify-center items-center ">
        <div className="w-180 h-140 border border-zinc-300 rounded-lg p-5 flex flex-col justify-between shadow-lg">
          <h2 className="text-blue-500 text-3xl font-bold border-b  border-zinc-300 pb-5 ">
            Order Summary
          </h2>
          <div className="overflow-y-auto flex-1">
            <div>
              {cartItems.length === 0 ? (
                <p className="text-center text-red-400 py-5">
                  Your Cart Is empty...
                </p>
              ) : (
                cartItems.map((item, index) => {
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-3 py-5 border-b  border-zinc-300 "
                    >
                      <div className="">
                        <img
                          src={item.images[0]}
                          alt={item.title}
                          className="w-auto h-20 object-contain"
                        />
                      </div>
                      <div className="flex  justify-between items-center flex-1">
                        <div>
                          <h5 className=" text-zinc-900 mb-2 font-semibold">
                            {item.title}
                          </h5>
                          <span className="text-lg text-zinc-500  font-semibold">
                            ${item.price}
                          </span>
                          <div className="flex items-center gap-3 mt-1">
                            <button
                              className="w-6 h-6 rounded bg-zinc-300 flex items-center justify-center cursor-pointer text-[14px]"
                              onClick={() => quantityIncrement(item.id)}
                            >
                              <FaPlus />
                            </button>
                            <span className="text-blue-500 text-xl">
                              {item.quantity}
                            </span>
                            <button
                              className="w-6 h-6 rounded bg-zinc-300 flex items-center justify-center cursor-pointer text-[14px]"
                              onClick={() => quantityDecrement(item.id)}
                            >
                              <FaMinus />
                            </button>
                          </div>
                        </div>
                        <div>
                          <button
                            className="text-3xl text-red-600 cursor-pointer"
                            onClick={() => removeItem(item)}
                          >
                            <MdDelete />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
          <div>
            <div className="flex justify-between py-5 border-t border-b border-zinc-300 mb-5">
              <h5 className="text-xl text-zinc-700  font-semibold">Total:</h5>
              <span className="text-blue-500 text-2xl font-semibold">
                ${subTotal.toFixed(2)}
              </span>
            </div>

            <button className="bg-blue-500 text-xl py-3 text-center cursor-pointer border-2 w-full text-white font-semibold rounded transition duration-300 hover:bg-white  hover:border-blue-500 hover:text-blue-500">
              Place Order
            </button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Cart;
