export default function Stats() {
  return (
    <section className="py-20 bg-dark-900 border-t border-neon-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-16 tracking-tight">
          Proven results. Huge savings. Hassle-free.
        </h2>

        <div className="flex flex-col md:flex-row justify-between items-center max-w-5xl mx-auto md:divide-x divide-gray-200 gap-y-12 md:gap-y-0">
          
          <div className="flex-1 px-8">
            <h3 className="text-5xl md:text-6xl font-light text-neon-500 mb-2">19,384</h3>
            <p className="text-gray-400 font-medium">Properties closed</p>
          </div>

          <div className="flex-1 px-8">
            <h3 className="text-5xl md:text-6xl font-light text-neon-500 mb-2">$220.3 M</h3>
            <p className="text-gray-400 font-medium">In commissions saved</p>
          </div>

          <div className="flex-1 px-8">
            <h3 className="text-5xl md:text-6xl font-light text-neon-500 mb-2 whitespace-nowrap">Every 40 min</h3>
            <p className="text-gray-400 font-medium">One of our properties is sold</p>
          </div>

        </div>
      </div>
    </section>
  );
}
