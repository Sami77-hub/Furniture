import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="pt-24">
      <div className="section">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-sm uppercase tracking-widest text-gray-400 mb-4">Get In Touch</p>
            <h1 className="text-4xl font-bold mb-6">We'd Love to Hear From You</h1>
            <p className="text-gray-500 leading-relaxed mb-10">
              Whether you're looking for bespoke furniture, have a question about an order, 
              or simply want to visit our London showroom — we're here to help.
            </p>
            <div className="space-y-6 text-sm">
              <div><p className="font-semibold uppercase tracking-widest mb-1">Showroom</p><p className="text-gray-500">14 Kings Road, Chelsea, London SW3 4UD</p></div>
              <div><p className="font-semibold uppercase tracking-widest mb-1">Hours</p><p className="text-gray-500">Mon–Sat: 10am – 7pm | Sun: 11am – 5pm</p></div>
              <div><p className="font-semibold uppercase tracking-widest mb-1">Email</p><p className="text-gray-500">hello@luxoralondun.co.uk</p></div>
              <div><p className="font-semibold uppercase tracking-widest mb-1">Phone</p><p className="text-gray-500">+44 20 7946 0123</p></div>
            </div>
          </div>

          <div>
            {sent ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <p className="text-4xl mb-4">✓</p>
                  <h2 className="text-2xl font-bold mb-2">Message Sent</h2>
                  <p className="text-gray-500">We'll be in touch within 24 hours.</p>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  <input placeholder="First Name" className="border border-gray-200 p-4 w-full text-sm focus:outline-none focus:border-black transition" />
                  <input placeholder="Last Name" className="border border-gray-200 p-4 w-full text-sm focus:outline-none focus:border-black transition" />
                </div>
                <input placeholder="Email Address" className="border border-gray-200 p-4 w-full text-sm focus:outline-none focus:border-black transition" />
                <input placeholder="Subject" className="border border-gray-200 p-4 w-full text-sm focus:outline-none focus:border-black transition" />
                <textarea placeholder="Your Message" rows="6" className="border border-gray-200 p-4 w-full text-sm focus:outline-none focus:border-black transition resize-none" />
                <button onClick={() => setSent(true)} className="w-full bg-black text-white py-4 text-sm uppercase tracking-widest hover:bg-gray-800 transition">
                  Send Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}