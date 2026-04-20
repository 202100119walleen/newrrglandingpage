import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Eleanor Sterling",
      role: "Luxury Homebuyer",
      text: "Resolution Realty Group provided an unparalleled experience. Their knowledge of the Austin luxury market helped us secure our dream home flawlessly.",
    },
    {
      name: "Marcus Thorne",
      role: "Property Investor",
      text: "The sheer professionalism and negotiation prowess displayed by the team secured top dollar for our Mediterranean estate. Truly impressive.",
    },
    {
      name: "Sophia Kensington",
      role: "Home Seller",
      text: "A concierge-level service from start to finish. They handled every detail of selling our property with utmost discretion and efficiency.",
    },
  ];

  return (
    <section className="py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-neon-500 font-bold uppercase tracking-widest text-sm mb-4">
            Client Success
          </p>
          <h2 className="text-4xl font-bold text-white">What Our Clients Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div 
              key={index} 
              className="bg-dark-950 p-10 px-8 rounded-sm border border-neon-500/20 shadow-sm relative"
            >
              <div className="flex text-neon-500 mb-6 space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-400 mb-8 italic text-lg leading-relaxed">
                "{t.text}"
              </p>
              <div className="border-t border-neon-500/20 pt-6">
                <h4 className="text-lg font-bold text-white">{t.name}</h4>
                <p className="text-sm text-neon-500 font-medium">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
