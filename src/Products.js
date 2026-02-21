import React, { useEffect, useState } from "react";
import "./Products.css";

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const storedProducts =
      JSON.parse(localStorage.getItem("products")) || [];
    setProducts(storedProducts);
  }, []);
  const deleteProduct = (id) => {
  const updatedProducts = products.filter(
    (item) => item.id !== id
  );

  setProducts(updatedProducts);
  localStorage.setItem("products", JSON.stringify(updatedProducts));
};


  return (
    <div className="products-container">
      <h2>Products</h2>

      <div className="product-grid">
        
        {products.length === 0 ? (
          <p>No products available</p>
        ) : (
          products.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>₹ {item.price}</p>
              <span>{item.category}</span>
                    <button className="delete-btn"
  onClick={() => deleteProduct(item.id)}>
  Remove
</button>


            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Products;
