import { Building, ShieldCheck, TrendingUp } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 md:order-1">
            <p className="text-neon-500 font-bold uppercase tracking-widest text-sm mb-4">
              About Resolution Realty Group
            </p>
            <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
              A Legacy of Excellence in Texas Real Estate
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              At Resolution Realty Group, we elevate the real estate experience. We combine deep local market knowledge with an uncompromising commitment to our clients. Whether you are acquiring a luxury estate or seeking the highest return on your property, our expert guidance ensures unparalleled results.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="bg-neon-500/10 p-3 rounded-full">
                    <ShieldCheck className="text-neon-500" size={24} />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-xl font-bold text-white">Trust & Transparency</h4>
                  <p className="mt-1 text-gray-400">We prioritize your interests above all, acting as true fiduciaries.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="bg-neon-500/10 p-3 rounded-full">
                    <TrendingUp className="text-neon-500" size={24} />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-xl font-bold text-white">Market Insight</h4>
                  <p className="mt-1 text-gray-400">Data-driven strategies to navigate the luxury Texas market.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Abstract / Graphic Element */}
          <div className="order-1 md:order-2 relative h-96 w-full rounded-sm overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-dark-900 flex items-center justify-center p-12">
               <div className="border border-neon-500/30 w-full h-full flex flex-col justify-center items-center relative z-10">
                 <Building size={64} className="text-neon-500 mb-6 opacity-80" />
                 <h3 className="text-white text-3xl font-bold uppercase tracking-widest text-center">
                    Resolution<br/>Realty Group
                 </h3>
               </div>
            </div>
            {/* Geometric accents */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-neon-500/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-neon-500/10 rounded-full -translate-x-1/2 translate-y-1/2 blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
