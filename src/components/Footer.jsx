import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="section">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <h2 className="text-xl font-bold tracking-widest mb-4">LUXORA</h2>
            <p className="text-gray-400 text-sm leading-relaxed">Timeless British furniture, crafted for generations.</p>
          </div>
          <div>
            <h3 className="uppercase tracking-widest text-sm mb-4">Shop</h3>
            <div className="space-y-2 text-gray-400 text-sm">
              <Link to="/living" className="block hover:text-white transition">Living Room</Link>
              <Link to="/bedroom" className="block hover:text-white transition">Bedroom</Link>
              <Link to="/dining" className="block hover:text-white transition">Dining</Link>
            </div>
          </div>
          <div>
            <h3 className="uppercase tracking-widest text-sm mb-4">Company</h3>
            <div className="space-y-2 text-gray-400 text-sm">
              <Link to="/about" className="block hover:text-white transition">About Us</Link>
              <Link to="/lookbook" className="block hover:text-white transition">Lookbook</Link>
              <Link to="/contact" className="block hover:text-white transition">Contact</Link>
            </div>
          </div>
          <div>
            <h3 className="uppercase tracking-widest text-sm mb-4">Visit Us</h3>
            <p className="text-gray-400 text-sm leading-relaxed">14 Kings Road, Chelsea<br />London SW3 4UD<br />Mon–Sat 10am–7pm</p>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
          © 2026 Luxora London. All rights reserved.
        </div>
      </div>
    </footer>
  );
}