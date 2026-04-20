import { Map, Scale, LineChart, Users } from "lucide-react";

export default function WhyChooseUs() {
  const values = [
    {
      icon: <Map size={36} className="text-white" />,
      title: "Local Experts",
      description: "Deep-rooted understanding of Texas's most prestigious neighborhoods.",
    },
    {
      icon: <Scale size={36} className="text-white" />,
      title: "Strong Negotiation",
      description: "Assertive strategy to ensure you secure the best possible terms.",
    },
    {
      icon: <LineChart size={36} className="text-white" />,
      title: "Market Insights",
      description: "Real-time data and analytics to guide your luxury investments.",
    },
    {
      icon: <Users size={36} className="text-white" />,
      title: "Client-Focused",
      description: "A tailored, concierge-level experience from beginning to end.",
    },
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-dark-900 border-t border-dark-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-neon-500 font-bold uppercase tracking-widest text-sm mb-4">
            Our Edge
          </p>
          <h2 className="text-4xl font-bold text-white">Why Choose Us</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((val, index) => (
            <div 
              key={index} 
              className="bg-dark-500 p-8 rounded-sm hover:-translate-y-2 transition-transform duration-300 border border-dark-400 group"
            >
              <div className="w-16 h-16 bg-neon-500 rounded-sm flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                {val.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{val.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
