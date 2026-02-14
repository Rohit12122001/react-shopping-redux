import { useEffect, useState } from "react";
import Spinner from "../components/Spinner";
import Product from "../components/Product";

function Home() {
  const API_URL = "https://fakestoreapi.com/products";
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);

  async function fetchProducts() {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setProducts(data);
      console.log(data);
    } catch (error) {
      console.error(error);
      setProducts([]);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="min-h-[80vh] grid sm:grid-cols-2 md:grid-cols-3 space-x-5 space-y-10 lg:grid-cols-4 max-w-6xl mx-auto p-2 ">
      {loading ? (
        <Spinner />
      ) : products.length > 0 ? (
        <>
          {products.map((product) => (
            <Product key={product.id} productDetails={product} />
          ))}
        </>
      ) : (
        <div>
          <p>No Product Found.</p>
        </div>
      )}
    </div>
  );
}

export default Home;
