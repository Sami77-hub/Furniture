export default function About() {
  return (
    <div className="pt-24">
      <div className="section">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <p className="text-sm uppercase tracking-widest text-gray-400 mb-4">Our Story</p>
            <h1 className="text-5xl font-bold mb-6 leading-tight">Crafted in Britain Since 1987</h1>
            <p className="text-gray-500 leading-relaxed mb-4">
              Luxora London was founded with a singular vision — to create furniture that transcends trends 
              and becomes part of your family's story. Every piece we create is a testament to the enduring 
              values of quality, integrity, and beauty.
            </p>
            <p className="text-gray-500 leading-relaxed">
              Our master craftsmen work from our workshop in the heart of London, using only the finest 
              sustainably sourced materials from around the world.
            </p>
          </div>
          <img src="https://images.unsplash.com/photo-1616137422495-1e9e46e2aa77?w=800" className="h-[500px] w-full object-cover" />
        </div>

        <div className="grid md:grid-cols-3 gap-10 border-t pt-16 mb-24">
          {[
            { num: "35+", label: "Years of Craftsmanship" },
            { num: "2,400+", label: "Pieces Created" },
            { num: "98%", label: "Customer Satisfaction" },
          ].map(s => (
            <div key={s.label} className="text-center">
              <p className="text-5xl font-bold mb-2">{s.num}</p>
              <p className="text-gray-500 uppercase tracking-widest text-sm">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 p-16 text-center">
          <p className="text-sm uppercase tracking-widest text-gray-400 mb-4">Our Values</p>
          <h2 className="text-3xl font-bold mb-12">What We Stand For</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: "Sustainability", desc: "We source only from certified sustainable forests and ethical suppliers." },
              { title: "Craftsmanship", desc: "Every joint, curve and finish is perfected by hand by our master craftsmen." },
              { title: "Longevity", desc: "We design furniture to last generations, not seasons." },
            ].map(v => (
              <div key={v.title}>
                <h3 className="text-xl font-semibold mb-3">{v.title}</h3>
                <p className="text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}