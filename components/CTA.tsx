import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-20 bg-neon-500 relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-10 w-96 h-96 bg-dark-900 rounded-full mix-blend-overlay blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-dark-900 rounded-full mix-blend-overlay blur-3xl -translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Buy or Sell? Let’s Talk
        </h2>
        <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
          Partner with Texas's premier luxury real estate brokerage to achieve your 
          property goals today.
        </p>
        <Link 
          href="#contact" 
          className="inline-block bg-dark-500 border border-neon-500 text-neon-400 hover:bg-neon-600 hover:text-white text-white px-10 py-4 rounded-sm font-bold text-lg shadow-xl transition-all transform hover:-translate-y-1"
        >
          Contact Our Agents
        </Link>
      </div>
    </section>
  );
}
