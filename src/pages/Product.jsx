import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`}>
      <img src={product.image} className="h-64 w-full object-cover" />
      <h3 className="mt-2">{product.name}</h3>
      <p>{product.price}</p>
    </Link>
  );
}