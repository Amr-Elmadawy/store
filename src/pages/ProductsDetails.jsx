import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import SliderProducts from "../components/sliderProducts/SliderProducts";
import ProductDetailsLoading from "../components/ProductDetailsLoading";
import SliderProductsLoading from "../components/sliderProducts/SliderProductsLoading";
import { CartContext } from "../components/Context/CartContext";
import toast from "react-hot-toast";
import { ProductDetailsImgs } from "../components/ProductDetailsImgs";
import ProductDetailsInfo from "../components/ProductDetailsInfo";
import PageTransition from "../components/PageTransition";

const ProductsDetails = () => {
  const { addToCart ,addToFav ,removeFormFavorites ,favorites} = useContext(CartContext);
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedProduct, setRelatedProduct] = useState([]);
  const [loadingRelatedProduct, setLoadingRelatedProduct] = useState(true);
  const [activeImages, setActiveImages] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
        setActiveImages(data.images[0]);
        setLoading(false);
      } catch (error) {
        console.error(error);
      }
    };
    fetchProducts();
  }, [id]);

  useEffect(() => {
    if (!product) return;
    fetch(`https://dummyjson.com/products/category/${product.category}`)
      .then((res) => res.json())
      .then((data) => {
        setRelatedProduct(data.products);
      })
      .catch((error) => console.error(error))
      .finally(() => setLoadingRelatedProduct(false));
  }, [product]);

  if (loading) return <ProductDetailsLoading />;
  if (!product) return <p>Product Not Found</p>;

  const toastAddToCart = () => {
    addToCart(product);
    toast.success(
      <div className="flex gap-5 items-center min-w-100">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-auto h-15 object-contain "
        />

        <div className="flex flex-col gap-1 justify-between ">
          <strong className="truncate max-w-50">{product.title}</strong>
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
const isInFav = favorites.some((i) => i.id === product.id);

 const toastAddToFav = ()=>{
    if(isInFav){
      removeFormFavorites(product.id);
      toast.error(`${product.title} Removed Form favorites`)
    }else{

      addToFav(product)
      toast.success(`${product.title} Added To Favorites`)
    }
  }



  return (
    <PageTransition key={id}>
      <section className="mt-40 ">
        <div className="max-w-325 mx-auto  ">
          <div className=" flex justify-between md:flex-row flex-col  gap-5 flex-wrap mb-10 ">
            <ProductDetailsImgs
              activeImages={activeImages}
              setActiveImages={setActiveImages}
              product={product}
            />

            <ProductDetailsInfo
              product={product}
              toastAddToCart={toastAddToCart}
              toastAddToFav={toastAddToFav}
              isInFav={isInFav}
            />
          </div>

          {loadingRelatedProduct ? (
            <SliderProductsLoading />
          ) : (
            <SliderProducts
              key={product.category}
              data={relatedProduct}
              title={product.category.replace("-", " ")}
            />
          )}
        </div>
      </section>
    </PageTransition>
  );
};

export default ProductsDetails;
