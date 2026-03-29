import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import Products from "../components/sliderProducts/Products";
import SliderProductsLoading from "../components/sliderProducts/SliderProductsLoading";
import PageTransition from "../components/PageTransition";

export default function CategoryPage() {
  const [productsCategory, setProductsCategory] = useState([]);
  const [loading, setLoading] = useState(true);

  const { category } = useParams();

  useEffect(() => {
    fetch(`https://dummyjson.com/products/category/${category}`)
      .then((res) => res.json())
      .then((data) => {
        setProductsCategory(data);
      })
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, [category]);
  console.log(productsCategory);

  return (
    <PageTransition key={category}>
      <section className="py-40">
        {loading ? (
          <SliderProductsLoading />
        ) : (
          <>
            <div className="max-w-325 mx-auto  relative my-5 ">
              <div className="mx-10 md:mx-0 border-b-2 border-zinc-200">
                <h2 className="md:text-4xl text-2xl text-blue-500 capitalize font-semibold my-2">
                  {category.replace("-", " ")} : {productsCategory.total}
                </h2>
                <p className="text-zinc-600 md:text-lg text-base  mb-4">
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Quod, amet?
                </p>
                <span className="bg-blue-400 w-25 h-0.5 absolute"></span>
              </div>
            </div>
            <div className="max-w-325 mx-auto flex items-center justify-start gap-3 flex-wrap">
              {productsCategory.products.map((item, index) => (
                <div className="w-full md:w-auto">
                  <Products item={item} key={index} />
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </PageTransition>
  );
}
