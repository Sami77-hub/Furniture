import { Link } from "react-router-dom";
import { products } from "../data/products";

export default function Cart() {
  const cartItems = [products[0], products[1]];

  return (
    <div className="pt-24">
      <div className="section">
        <h1 className="text-4xl font-bold mb-10">Your Cart</h1>
        <div className="grid md:grid-cols-3 gap-16">
          <div className="md:col-span-2 space-y-6">
            {cartItems.map(item => (
              <div key={item.id} className="flex gap-6 border-b pb-6">
                <img src={item.image} className="w-32 h-32 object-cover" />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-gray-500 text-sm mb-3 capitalize">{item.category}</p>
                  <div className="flex items-center gap-4">
                    <button className="w-8 h-8 border flex items-center justify-center hover:bg-black hover:text-white transition">−</button>
                    <span>1</span>
                    <button className="w-8 h-8 border flex items-center justify-center hover:bg-black hover:text-white transition">+</button>
                  </div>
                </div>
                <p className="font-semibold">{item.price}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-50 p-8 h-fit">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-3 text-sm mb-6">
              <div className="flex justify-between"><span>Subtotal</span><span>£6,300</span></div>
              <div className="flex justify-between"><span>Delivery</span><span>Free</span></div>
              <div className="flex justify-between font-bold text-base border-t pt-3"><span>Total</span><span>£6,300</span></div>
            </div>
            <button className="w-full bg-black text-white py-4 text-sm uppercase tracking-widest hover:bg-gray-800 transition">
              Checkout
            </button>
            <Link to="/shop" className="block text-center text-sm text-gray-400 mt-4 hover:text-black transition">Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
}