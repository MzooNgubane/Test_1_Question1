import React from 'react';

const ProductDetails = ({ product, card, setCard }) => {
  const filteredProducts = card.filter(id => id === product.id);

  if (filteredProducts.length === 0) {
    return <p>No product selected.</p>;
  }

  return (
    <div style={styles.container}>
      {filteredProducts.map((id) => (
        <div key={id}>
          <img src={product.image} alt={product.title} style={styles.image} />
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <p>Price: ${product.price}</p>
          <p>Category: {product.category}</p>
          <p>Rating: {product.rating.rate} ({product.rating.count} reviews)</p>
        </div>
      ))}
      <button onClick={() => setCard("")} style={styles.button}>
        Back to Products
      </button>
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    textAlign: 'center',
  },
  image: {
    width: '300px',
    height: 'auto',
    borderRadius: '8px',
  },
  button: {
    padding: '10px 20px',
    marginTop: '20px',
    cursor: 'pointer',
    border: 'none',
    borderRadius: '5px',
    backgroundColor: '#007BFF',
    color: 'white',
    fontSize: '16px',
  },
};

export default ProductDetails;