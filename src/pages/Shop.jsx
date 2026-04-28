import { useState } from "react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Shop() {
  const [active, setActive] = useState("all");
  const categories = ["all", "living", "bedroom", "dining"];
  const filtered = active === "all" ? products : products.filter(p => p.category === active);

  return (
    <div className="pt-24">
      <div className="section">
        <h1 className="text-4xl font-bold mb-2">Our Collection</h1>
        <p className="text-gray-500 mb-10">Discover timeless British craftsmanship</p>

        <div className="flex gap-6 mb-12 border-b pb-4">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`text-sm uppercase tracking-widest pb-2 transition ${active === cat ? "border-b-2 border-black font-semibold" : "text-gray-400 hover:text-black"}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  );
}