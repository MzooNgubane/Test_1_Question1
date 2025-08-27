import React,{ useState,useEffect } from 'react'
import ProductCard from './ProductCard';

function ProductList() {
  const [data, setData] = useState([]);

    useEffect(() => {
  const APi = async () => {
    try {
      const fetching = await fetch("https://fakestoreapi.com/products");

      if (!fetching.ok) { 
        throw new Error("not ok: " + fetching.status);  
      }

      const response = await fetching.json();
      setData(response);
      
    } catch (error) {
      console.error("error fetching", error.message);
    }
  };

  APi();
}, []);

  return (
        <>
        <div style={styles.grid}>
      {data.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
     </>
  )
}

export default ProductList

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '16px',
    padding: '20px',
  },
};

