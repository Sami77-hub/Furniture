const looks = [
  { title: "The Chelsea Living Room", img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800", desc: "A serene palette of ivory and walnut." },
  { title: "The Mayfair Bedroom", img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800", desc: "Understated luxury meets deep comfort." },
  { title: "The Kensington Dining", img: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800", desc: "Where great meals become great memories." },
  { title: "The Belgravia Study", img: "https://images.unsplash.com/photo-1616137422495-1e9e46e2aa77?w=800", desc: "Refined focus in a beautiful space." },
];

export default function Lookbook() {
  return (
    <div className="pt-24">
      <div className="section">
        <p className="text-sm uppercase tracking-widest text-gray-400 mb-4">Lookbook 2026</p>
        <h1 className="text-4xl font-bold mb-16">Rooms We Love</h1>
        <div className="space-y-24">
          {looks.map((look, i) => (
            <div key={look.title} className={`grid md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
              <img src={look.img} className={`h-[500px] w-full object-cover ${i % 2 === 1 ? "md:order-2" : ""}`} />
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <p className="text-sm uppercase tracking-widest text-gray-400 mb-3">Look 0{i + 1}</p>
                <h2 className="text-3xl font-bold mb-4">{look.title}</h2>
                <p className="text-gray-500 leading-relaxed">{look.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}