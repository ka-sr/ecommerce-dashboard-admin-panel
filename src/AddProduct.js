import React, { useState } from "react";
import "./AddProduct.css";

const AddProduct = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");

  const handleImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !price || !category || !image) {
      alert("All fields are required");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name,
      price,
      category,
      image,
    };

    const oldProducts =
      JSON.parse(localStorage.getItem("products")) || [];

    oldProducts.push(newProduct);

    localStorage.setItem("products", JSON.stringify(oldProducts));

    alert("Product Added Successfully!");

    setName("");
    setPrice("");
    setCategory("");
    setImage("");
  };

  return (
    <div className="add-product-container">
      <form className="add-product-form" onSubmit={handleSubmit}>
        <h2>Add Product</h2>

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <select onChange={(e) => setCategory(e.target.value)}>
          <option value="">Select Category</option>
          <option>Electronics</option>
          <option>Fashion</option>
          <option>Books</option>
          <option>Grocery</option>
        </select>

        <input type="file" accept="image/*" onChange={handleImage} />

        <button type="submit">Add Product</button>
      </form>
    </div>
  );
};

export default AddProduct;
