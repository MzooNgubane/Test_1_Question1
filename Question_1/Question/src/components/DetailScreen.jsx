import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function DetailScreen() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error("Failed to fetch product");
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!product) return <p>No product found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/"> Back to Prodcts</Link>
      <h1>{product.title}</h1>
      <img src={product.image} alt={product.title} style={{ width: "200px", height: "200px", objectFit: "contain" }} />
      <h2>${product.price}</h2>
      <p>{product.description}</p>
      <p><b>Category:</b> {product.category}</p>
      <p><b>Rating:</b> {product.rating?.rate}  ({product.rating?.count} reviews)</p>
    </div>
  );
}

export default DetailScreen;
