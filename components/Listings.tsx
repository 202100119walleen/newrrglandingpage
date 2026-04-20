import Image from "next/image";
import Link from "next/link";

export default function Listings() {
  const properties = [
    {
      id: 1,
      image: "/assets/house_1.png",
      price: "$2,450,000",
      title: "The Colonial Estate",
      address: "1245 Oakwood Bend, Austin, TX",
      beds: 6,
      baths: 7.5,
      sqft: "8,400"
    },
    {
      id: 2,
      image: "/assets/house_2.png",
      price: "$1,875,000",
      title: "Modern Farmhouse",
      address: "782 Whispering Pines, Dallas, TX",
      beds: 4,
      baths: 4.5,
      sqft: "5,200"
    },
    {
      id: 3,
      image: "/assets/house_3.png",
      price: "$3,100,000",
      title: "Mediterranean Villa",
      address: "88 Ocean Terrace, Houston, TX",
      beds: 5,
      baths: 6,
      sqft: "7,100"
    }
  ];

  return (
    <section id="listings" className="py-24 bg-dark-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">Featured Listings</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">Discover our exclusive collection of luxury properties across Texas.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div key={property.id} className="bg-dark-900 rounded-lg shadow-lg overflow-hidden border border-neon-500/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="relative h-64 w-full overflow-hidden">
                <Image src={property.image} alt={property.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-dark-900/80 text-white font-semibold px-3 py-1 rounded text-sm backdrop-blur-sm">Featured</div>
              </div>
              <div className="p-6">
                <p className="text-2xl font-bold text-neon-500 mb-2">{property.price}</p>
                <h3 className="text-xl font-bold text-white mb-1">{property.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{property.address}</p>
                <div className="flex items-center justify-between text-sm text-gray-300 border-t border-neon-500/20 pt-4">
                  <div className="flex flex-col items-center">
                    <span className="font-semibold text-white">{property.beds}</span>
                    <span className="text-xs">Beds</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="font-semibold text-white">{property.baths}</span>
                    <span className="text-xs">Baths</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="font-semibold text-white">{property.sqft}</span>
                    <span className="text-xs">Sq Ft</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link href="#" className="inline-block bg-transparent border border-neon-500 text-neon-500 hover:bg-neon-600 hover:text-white px-8 py-3 rounded font-medium transition-colors">
            View All Properties
          </Link>
        </div>
      </div>
    </section>
  );
}

