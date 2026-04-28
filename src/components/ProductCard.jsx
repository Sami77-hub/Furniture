import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function ProductCard({ product }) {
  if (!product) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <Link to={`/product/${product.id}`} className="group block">
        <div className="overflow-hidden bg-gray-100 relative">
          <img
            src={product.image}
            alt={product.name}
            className="h-72 w-full object-cover group-hover:scale-110 transition-transform duration-700"
            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800"; }}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center">
            <span className="text-white text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 border border-white px-6 py-3">
              View Details
            </span>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">{product.category}</p>
          <h3 className="text-lg font-semibold group-hover:opacity-60 transition-opacity duration-300">{product.name}</h3>
          <p className="text-gray-500 mt-1">{product.price}</p>
        </div>
      </Link>
    </motion.div>
  );
}