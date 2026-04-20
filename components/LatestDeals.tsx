import Image from "next/image";

export default function LatestDeals() {
  const deals = [
    {
      id: 1,
      image: "/assets/house_1.png",
      date: "04/17/2026",
      savings: "$22K",
      address: "264 Ball Park Rd, Sewanee, TN 37375"
    },
    {
      id: 2,
      image: "/assets/house_2.png",
      date: "04/18/2026",
      savings: "$12K",
      address: "326 Aberdeen Boerne, TX 78015"
    },
    {
      id: 3,
      image: "/assets/house_3.png",
      date: "04/18/2026",
      savings: "$17K",
      address: "222 West Ave #2810, Austin, TX 78701"
    },
    {
      id: 4,
      image: "/assets/house_1.png",
      date: "04/19/2026",
      savings: "$21K",
      address: "818 Reynolds Pkwy, Orlando, FL 32833"
    },
    {
      id: 5,
      image: "/assets/house_2.png",
      date: "04/19/2026",
      savings: "$6K",
      address: "7242 Gerald Ave, Warren, MI 48092"
    }
  ];

  return (
    <section className="py-20 bg-dark-900 overflow-hidden relative border-t border-neon-500/20">
      
      {/* Decorative dots pattern (Left) */}
      <div className="absolute top-[30%] left-[10%] opacity-20 pointer-events-none hidden lg:block">
        <div className="grid grid-cols-4 gap-4">
          {[...Array(16)].map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-gray-400"></div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center md:text-left tracking-tight">
          Latest deals closed.
        </h2>
      </div>

      {/* Marquee Container */}
      <div className="relative w-full overflow-hidden flex group">
        
        {/* First Loop */}
        <div className="flex shrink-0 animate-scroll-left">
          {deals.map((deal, index) => (
            <div 
              key={`track1-${index}`} 
              className="w-[300px] sm:w-[350px] shrink-0 mx-4 whitespace-normal"
            >
              <div className="bg-dark-900 rounded-sm border border-neon-500/20 shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                {/* Image & Date Badge */}
                <div className="relative h-48 w-full">
                  <div className="absolute top-0 left-0 bg-dark-900/70 text-white text-xs font-semibold px-2 py-1 z-10">
                    Sold on {deal.date}
                  </div>
                  <Image 
                    src={deal.image} 
                    alt={deal.address} 
                    fill 
                    className="object-cover"
                  />
                </div>
                {/* Info */}
                <div className="p-5 text-center">
                  <p className="text-neon-500 font-semibold text-xs mb-2">
                    Just sold with Resolution. {deal.savings} in savings.
                  </p>
                  <p className="font-bold text-white text-sm leading-snug">
                    {deal.address}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Second Loop (Seamless Mirror) */}
        <div className="flex shrink-0 animate-scroll-left" aria-hidden="true">
          {deals.map((deal, index) => (
            <div 
              key={`track2-${index}`} 
              className="w-[300px] sm:w-[350px] shrink-0 mx-4 whitespace-normal"
            >
              <div className="bg-dark-900 rounded-sm border border-neon-500/20 shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                {/* Image & Date Badge */}
                <div className="relative h-48 w-full">
                  <div className="absolute top-0 left-0 bg-dark-900/70 text-white text-xs font-semibold px-2 py-1 z-10">
                    Sold on {deal.date}
                  </div>
                  <Image 
                    src={deal.image} 
                    alt={deal.address} 
                    fill 
                    className="object-cover"
                  />
                </div>
                {/* Info */}
                <div className="p-5 text-center">
                  <p className="text-neon-500 font-semibold text-xs mb-2">
                    Just sold with Resolution. {deal.savings} in savings.
                  </p>
                  <p className="font-bold text-white text-sm leading-snug">
                    {deal.address}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

