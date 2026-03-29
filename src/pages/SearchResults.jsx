import React, { useEffect, useState } from "react";
import { useLocation } from "react-router";
import SliderProductsLoading from "../components/sliderProducts/SliderProductsLoading";
import Products from "../components/sliderProducts/Products";
import PageTransition from "../components/PageTransition";

export default function SearchResults() {
  const [result, setResult] = useState([]);
  const [loading, setLoading] = useState(true);

  const query = new URLSearchParams(useLocation().search).get("query");

  useEffect(() => {
    const fetchSearch = async () => {
      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${query}`,
        );
        const data = await res.json();
        setResult(data.products || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
      console.log(result);
    };
    if (query) fetchSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  return (
    <PageTransition key={query}>
      <section className="py-40">
        {loading ? (
          <SliderProductsLoading />
        ) : result.length > 0 ? (
          <>
            <div className="max-w-325 mx-auto border-b-2 border-zinc-200 relative my-5">
              <h2 className="md:text-4xl text-2xl text-blue-500 capitalize font-semibold my-2">
                Result For : {query.replace("-", " ")}
              </h2>

              <span className="bg-blue-400 w-25 h-0.5 absolute"></span>
            </div>
            <div className="max-w-325 mx-auto flex items-center justify-start gap-3 flex-wrap">
              {result.map((item, index) => (
                <Products item={item} key={index} />
              ))}
            </div>
          </>
        ) : (
          <div className="max-w-325 mx-auto ">
            <p className="text-zinc-500 text-xl md:px-0 px-10">Not Result Found</p>
          </div>
        )}
      </section>
    </PageTransition>
  );
}
