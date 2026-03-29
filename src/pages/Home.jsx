import React, { useEffect, useState } from "react";
import Hero from "../components/Hero/Hero";
import SliderProducts from "../components/sliderProducts/SliderProducts";
import SliderProductsLoading from "../components/sliderProducts/SliderProductsLoading";
import PageTransition from "../components/PageTransition";

const Categories = [
  "smartphones",
  "mobile-accessories",
  "laptops",
  "tablets",
  "sunglasses",
  "sports-accessories",
];
const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const results = await Promise.all(
          Categories.map(async (category) => {
            const res = await fetch(
              `https://dummyjson.com/products/category/${category}`,
            );
            const data = await res.json();
            return {
              [category]: data.products,
            };
          }),
        );
        const productsData = Object.assign({}, ...results);
        setProducts(productsData);
      } catch (error) {
        console.error("error", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);
  return (
    <PageTransition>
      <div>
        <Hero />

        {loading
          ? Categories.map((category) => (
              <SliderProductsLoading key={category} />
            ))
          : Categories.map((category) => (
              <SliderProducts
                key={category}
                data={products[category] || []}
                title={category.replace("-", " ")}
              />
            ))}
      </div>
    </PageTransition>
  );
};

export default Home;
