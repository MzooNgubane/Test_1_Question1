import React, { useState } from 'react';
import ProductDetails from "./ProductDetail"; 
const ProductCard = ({ product }) => {
  const [card, setCard] = useState([]); 

  const handleClick = () => {
    setCard(product.id); 
  };

  return (
    <>
      {card.length > 0 ? ( 
        <ProductDetails product={product} card={card} setCard={setCard} />
      ) : (
        <div style={styles.card} onClick={handleClick}>
          <img src={product.image} alt={product.title} style={styles.image} />
          <h3>{product.title}</h3>
          <p>${product.price}</p>
        </div>
      )}
    </>
  );
};

const styles = {
  card: {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '16px',
    textAlign: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s',
  },
  image: {
    width: '100%',
    height: 'auto',
    borderRadius: '8px',
  },
};

export default ProductCard;