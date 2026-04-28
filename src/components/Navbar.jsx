import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navClass = isHome
    ? scrolled ? "bg-white shadow-md" : "bg-transparent"
    : "bg-white shadow-sm";

  const textClass = isHome && !scrolled ? "text-white" : "text-black";

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${navClass}`}>
      <div className="px-10 py-5 flex justify-between items-center">
        <Link to="/" className={`text-xl font-bold tracking-widest uppercase transition-all duration-500 ${textClass}`}>
          Luxora
        </Link>

        <div className={`hidden md:flex gap-8 text-xs tracking-widest uppercase transition-all duration-500 ${textClass}`}>
          {[
            { path: "/", label: "Home" },
            { path: "/shop", label: "Shop" },
            { path: "/living", label: "Living" },
            { path: "/bedroom", label: "Bedroom" },
            { path: "/dining", label: "Dining" },
            { path: "/lookbook", label: "Lookbook" },
            { path: "/about", label: "About" },
            { path: "/contact", label: "Contact" },
            { path: "/cart", label: "Cart (0)" },
          ].map(({ path, label }) => (
            <Link
              key={path}
              to={path}
              className={`relative group hover:opacity-100 transition-opacity duration-300 ${location.pathname === path ? "opacity-100" : "opacity-60"}`}
            >
              {label}
              <span className={`absolute -bottom-1 left-0 h-px bg-current transition-all duration-300 ${location.pathname === path ? "w-full" : "w-0 group-hover:w-full"}`} />
            </Link>
          ))}
        </div>

        <button className={`md:hidden text-xl transition-all duration-300 ${textClass}`} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden bg-white overflow-hidden transition-all duration-500 ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="px-10 py-6 space-y-4 text-sm uppercase tracking-widest shadow-lg">
          {[
            { path: "/", label: "Home" },
            { path: "/shop", label: "Shop" },
            { path: "/living", label: "Living" },
            { path: "/bedroom", label: "Bedroom" },
            { path: "/dining", label: "Dining" },
            { path: "/lookbook", label: "Lookbook" },
            { path: "/about", label: "About" },
            { path: "/contact", label: "Contact" },
            { path: "/cart", label: "Cart" },
          ].map(({ path, label }) => (
            <Link key={path} to={path} onClick={() => setMenuOpen(false)} className="block hover:opacity-60 transition">
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}