import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <div 
      className="relative h-screen min-h-[600px] flex items-center justify-center bg-dark-900"
      style={{ backgroundImage: "url('/assets/house_bg.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-dark-950/70 mix-blend-multiply"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto fade-in-up">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
          Find Your Dream Home with <br className="hidden md:block" />
          <span className="text-neon-500">Resolution Realty Group</span>
        </h1>
        <p className="text-lg md:text-2xl text-gray-400 mb-10 font-light max-w-2xl mx-auto">
          Expert guidance. Proven results. Luxury living.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#listings"
            className="w-full sm:w-auto bg-neon-500 hover:bg-neon-600 text-white px-8 py-4 rounded-sm font-medium transition-all transform hover:scale-105"
          >
            Browse Listings
          </Link>
          <Link
            href="#contact"
            className="w-full sm:w-auto bg-transparent border-2 border-white hover:bg-dark-900 hover:text-white text-white px-8 py-4 rounded-sm font-medium transition-all transform hover:scale-105"
          >
            Get a Free Home Valuation
          </Link>
        </div>
      </div>
    </div>
  );
}
