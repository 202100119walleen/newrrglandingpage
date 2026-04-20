"use client";

import { useState } from "react";

export default function Calculator() {
  const [price, setPrice] = useState(535000);

  // Traditional agent commission: 6%
  // Resolution Realty Group: 1% listing
  // Savings: 5% (assuming 3% buyer's agent still applies, or just 5% total savings vs 6%)
  const savingsPercentage = 0.05; 
  const savings = price * savingsPercentage;

  // Format currency
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <section className="py-24 bg-dark-900 border-t border-neon-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Estimate your savings with <span className="text-neon-500">Resolution</span>.
          </h2>
          <div className="flex justify-center items-center space-x-2 text-lg text-gray-400">
            <span>Are you</span>
            <span className="text-neon-500 font-bold border-b border-neon-500 pb-0.5">Selling</span>
            <span>or</span>
            <span className="text-gray-400 hover:text-white cursor-pointer transition-colors pb-0.5">Buying</span>
            <span>?</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between max-w-5xl mx-auto gap-16">
          
          {/* Left Side - Controls */}
          <div className="w-full lg:w-1/2 bg-dark-900 rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-neon-500/20">
            <p className="text-white font-bold text-xl mb-2">Your selling price:</p>
            <div className="text-5xl md:text-7xl font-bold text-neon-500 mb-12 tracking-tighter">
              {formatCurrency(price)}
            </div>
            
            <div className="relative mb-8 pt-4">
              <input 
                type="range" 
                min="100000" 
                max="2000000" 
                step="5000"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-neon-500 focus:outline-none focus:ring-2 focus:ring-neon-500/50"
                style={{
                  background: `linear-gradient(to right, var(--color-neon-500) ${(price - 100000) / (2000000 - 100000) * 100}%, #e5e7eb ${(price - 100000) / (2000000 - 100000) * 100}%)`
                }}
              />
            </div>

            <p className="text-gray-400 text-sm">
              Assuming a 6% traditional listing agent commission versus our 1% service.
            </p>
          </div>

          {/* Right Side - Chart */}
          <div className="w-full lg:w-1/2 flex items-end justify-center lg:justify-start gap-8 h-[300px]">
            {/* Savings Bar */}
            <div className="flex flex-col justify-end w-40 h-full group">
              <div className="mb-3 transform transition-transform group-hover:-translate-y-1">
                <p className="text-3xl font-bold text-white">{formatCurrency(savings)}</p>
                <p className="text-gray-400 text-sm">Resolution saving*</p>
              </div>
              <div className="w-full bg-neon-400 rounded-sm shadow-md transition-all duration-500 ease-out" 
                   style={{ height: `${Math.max((savings / (2000000 * savingsPercentage)) * 100, 10)}%`, minHeight: '80px' }}>
              </div>
            </div>

            {/* Traditional Agent Bar */}
            <div className="flex flex-col justify-end w-40 h-full">
              <div className="mb-3">
                <p className="text-2xl font-bold text-white">$0</p>
                <p className="text-gray-400 text-sm">Traditional agent</p>
              </div>
              <div className="w-full h-[4px] bg-[#60a5fa] rounded-full"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
