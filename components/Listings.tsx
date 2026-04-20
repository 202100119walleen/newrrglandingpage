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
      sqft: "8,400",
    },
    {
      id: 2,
      image: "/assets/house_2.png",
      price: "$1,875,000",
      title: "Modern Farmhouse",
      address: "782 Whispering Pines, Dallas, TX",
      beds: 4,
      baths: 4.5,
      sqft: "5,200",
    },
    {
      id: 3,
      image: "/assets/house_3.png",
      price: "$3,100,000",
      title: "Mediterranean Villa",
      address: "88 Ocean Terrace, Houston, TX",
      beds: 5,
      baths: 6,
      sqft: "7,100",
    },
    {
      id: 4,
      image: "/assets/house_1.png",
      price: "$1,650,000",
      title: "Lakefront Retreat",
      address: "340 Cypress Cove, San Antonio, TX",
      beds: 5,
      baths: 5,
      sqft: "6,200",
    },
    {
      id: 5,
      image: "/assets/house_2.png",
      price: "$4,200,000",
      title: "Hillside Mansion",
      address: "910 Summit Ridge, Fort Worth, TX",
      beds: 7,
      baths: 8,
      sqft: "11,000",
    },
  ];

  return (
    <section id="listings" className="py-24 bg-dark-950 relative overflow-hidden border-t border-neon-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="text-center mb-4 fade-in-up">
          <p className="text-neon-500 font-bold uppercase tracking-widest text-sm mb-4">
            Portfolio
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Featured Listings
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mt-4">
            Discover our exclusive collection of luxury properties across Texas.
          </p>
        </div>
      </div>

      {/* Marquee Container */}
      <div className="relative w-full overflow-hidden flex group">

        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-dark-950 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-dark-950 to-transparent" />

        {/* Track 1 */}
        <div className="flex shrink-0 animate-scroll-left">
          {properties.map((property, index) => (
            <PropertyCard key={`t1-${index}`} property={property} />
          ))}
        </div>

        {/* Track 2 – seamless mirror */}
        <div className="flex shrink-0 animate-scroll-left" aria-hidden="true">
          {properties.map((property, index) => (
            <PropertyCard key={`t2-${index}`} property={property} />
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center mt-14">
        <Link
          href="#contact"
          className="inline-block border border-neon-500 text-neon-500 hover:bg-neon-500 hover:text-dark-950 px-8 py-3 rounded-sm font-semibold transition-all duration-300"
        >
          Inquire About a Property
        </Link>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────── */
function PropertyCard({
  property,
}: {
  property: {
    image: string;
    price: string;
    title: string;
    address: string;
    beds: number;
    baths: number;
    sqft: string;
  };
}) {
  return (
    <div className="w-[300px] sm:w-[360px] shrink-0 mx-4 whitespace-normal">
      <div className="bg-dark-900 rounded-sm border border-neon-500/20 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group/card">
        {/* Image */}
        <div className="relative h-52 w-full overflow-hidden">
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="object-cover group-hover/card:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 bg-dark-900/80 text-neon-500 text-xs font-bold px-3 py-1 backdrop-blur-sm rounded-sm border border-neon-500/30">
            Featured
          </div>
        </div>

        {/* Info */}
        <div className="p-6">
          <p className="text-2xl font-bold text-neon-500 mb-1">{property.price}</p>
          <h3 className="text-lg font-bold text-white mb-1">{property.title}</h3>
          <p className="text-gray-400 text-sm mb-5">{property.address}</p>

          <div className="flex items-center justify-between text-sm border-t border-neon-500/20 pt-4 text-gray-300">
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
    </div>
  );
}
