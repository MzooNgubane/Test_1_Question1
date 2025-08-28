import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function HomeScreen() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <p>Loding...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products list</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
        {products.map((item) => (
          <div key={item.id} style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "8px" }}>
            <img src={item.image} alt={item.title} style={{ width: "100px", height: "100px", objectFit: "contain" }} />
            <h3 style={{ fontSize: "14px" }}>{item.title}</h3>
            <p>${item.price}</p>
            <Link to={`/product/${item.id}`} style={{ color: "blue" }}>
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomeScreen;
