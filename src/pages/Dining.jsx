import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import { motion } from "framer-motion";

export default function Dining() {
  const items = products.filter(p => p.category === "dining");
  return (
    <div>
      <div className="relative h-screen overflow-hidden">
        <motion.img
          src="https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1600&auto=format&fit=crop"
          className="w-full h-full object-cover"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-xs uppercase tracking-widest opacity-70 mb-3">Category</p>
            <h1 className="text-6xl font-bold">Dining Room</h1>
          </motion.div>
        </div>
      </div>
      <div className="section">
        <div className="grid md:grid-cols-3 gap-10">
          {items.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  );
}