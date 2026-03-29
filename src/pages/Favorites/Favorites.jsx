import React, { useContext } from "react";
import { CartContext } from "../../components/Context/CartContext";
import Products from "../../components/sliderProducts/Products";
import PageTransition from "../../components/PageTransition";

export default function Favorites() {
  const { favorites } = useContext(CartContext);
  return (
    <PageTransition>
      <section className="py-35 ">
        <div className="max-w-325 mx-auto">
          <div className="border-b-2 border-zinc-200 relative my-5 mx-10 md:mx-0">
            <h2 className="text-4xl text-blue-500 capitalize font-semibold my-4">
              Your Favorites
            </h2>
            <span className="bg-blue-400 w-25 h-0.5 absolute"></span>
          </div>
          {favorites.length === 0 ? (
            <p className="text-zinc-500 my-5 mx-10 md:mx-0">No Favorites Products yet.</p>
          ) : (
            <div className="flex flex-wrap justify-start gap-3 w-full md:w-auto">
              {favorites.map((item, index) => (
                <div className="w-full md:w-auto">
                  <Products item={item} key={index} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
