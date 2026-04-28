import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import ScrollReveal from "../components/ScrollReveal";

const categories = [
  { name: "Living Room", slug: "living", img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&auto=format&fit=crop" },
  { name: "Bedroom", slug: "bedroom", img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop" },
  { name: "Dining", slug: "dining", img: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&auto=format&fit=crop" },
];

const testimonials = [
  { name: "Charlotte W.", text: "The Chelsea Sofa is an absolute masterpiece. The quality is unmatched.", location: "London" },
  { name: "James H.", text: "Luxora transformed our home. Every piece tells a story of craftsmanship.", location: "Edinburgh" },
  { name: "Sophia M.", text: "Worth every penny. Our Mayfair dining table is the heart of our home.", location: "Bath" },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="h-screen relative overflow-hidden">
        <motion.img
          src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1600&auto=format&fit=crop"
          className="w-full h-full object-cover"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-center">
          <div>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xs tracking-[0.4em] uppercase mb-6 opacity-80">
              Luxora London — Est. 1987
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
              className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              British<br />Elegance
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.7 }} transition={{ duration: 0.8, delay: 0.8 }}
              className="text-lg mb-10">
              Timeless furniture for modern living
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1 }}
              className="flex gap-4 justify-center">
              <Link to="/shop" className="bg-white text-black px-10 py-4 text-sm uppercase tracking-widest hover:bg-gray-100 transition">Shop Now</Link>
              <Link to="/lookbook" className="border border-white text-white px-10 py-4 text-sm uppercase tracking-widest hover:bg-white hover:text-black transition">Lookbook</Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-black text-white py-4 overflow-hidden">
        <div className="flex gap-16 text-xs uppercase tracking-widest">
          {["Free Delivery", "Handcrafted in Britain", "10 Year Warranty", "Sustainable Materials", "Bespoke Service", "Free Delivery", "Handcrafted in Britain", "10 Year Warranty"].map((t, i) => (
            <span key={i} className="whitespace-nowrap">{t} &nbsp;·</span>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="section">
        <ScrollReveal>
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">Browse By Room</p>
          <h2 className="text-4xl font-bold mb-12">Shop by Category</h2>
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <ScrollReveal key={cat.slug} delay={i * 0.15} direction="up">
              <Link to={`/${cat.slug}`} className="group relative overflow-hidden block">
                <img src={cat.img} className="h-80 w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition flex items-end p-8">
                  <div>
                    <h3 className="text-white text-2xl font-bold">{cat.name}</h3>
                    <p className="text-white/70 text-sm mt-1 uppercase tracking-widest group-hover:translate-x-2 transition-transform duration-300">Explore →</p>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="section bg-gray-50">
        <ScrollReveal>
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">Handpicked for You</p>
          <h2 className="text-4xl font-bold mb-4">Featured Collection</h2>
          <p className="text-gray-500 mb-12">Each piece handcrafted with the finest materials</p>
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-10">
          {products.slice(0, 3).map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        <ScrollReveal>
          <div className="text-center mt-12">
            <Link to="/shop" className="border border-black px-12 py-4 text-sm uppercase tracking-widest hover:bg-black hover:text-white transition">View All Pieces</Link>
          </div>
        </ScrollReveal>
      </div>

      {/* Banner */}
      <section className="relative h-96 overflow-hidden">
        <motion.img
          src="https://images.unsplash.com/photo-1616137422495-1e9e46e2aa77?w=1600&auto=format&fit=crop"
          className="w-full h-full object-cover"
          whileInView={{ scale: 1 }}
          initial={{ scale: 1.05 }}
          transition={{ duration: 1 }}
        />
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-center">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-widest mb-4 opacity-70">Bespoke Service</p>
            <h2 className="text-4xl font-bold mb-6">Can't Find What You're Looking For?</h2>
            <p className="opacity-70 mb-8">We create custom furniture tailored to your exact specifications</p>
            <Link to="/contact" className="bg-white text-black px-10 py-4 text-sm uppercase tracking-widest hover:bg-gray-100 transition">Book a Consultation</Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials */}
      <div className="section">
        <ScrollReveal>
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-3 text-center">What Our Clients Say</p>
          <h2 className="text-4xl font-bold mb-12 text-center">Testimonials</h2>
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.15}>
              <div className="border p-8 hover:shadow-lg transition-shadow duration-500">
                <p className="text-2xl mb-6 text-gray-300">"</p>
                <p className="text-gray-600 leading-relaxed mb-6 italic">"{t.text}"</p>
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-gray-400">{t.location}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-black text-white section text-center">
        <ScrollReveal>
          <p className="text-xs uppercase tracking-widest mb-4 opacity-60">Stay in the Know</p>
          <h2 className="text-4xl font-bold mb-4">Join the Luxora Circle</h2>
          <p className="opacity-60 mb-8">Exclusive offers, new arrivals, and design inspiration</p>
          <div className="flex max-w-md mx-auto">
            <input placeholder="Your email address" className="flex-1 bg-white/10 border border-white/20 px-6 py-4 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white transition" />
            <button className="bg-white text-black px-8 py-4 text-sm uppercase tracking-widest hover:bg-gray-100 transition">Join</button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}