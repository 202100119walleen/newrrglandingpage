import Link from "next/link";
import { Share2, MessageCircle, Globe, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-900 text-white pt-20 pb-10 border-t border-dark-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="#" className="text-3xl font-bold tracking-tighter block mb-6">
              RESOLUTION<span className="text-neon-500">.</span>
            </Link>
            <p className="text-gray-400 max-w-sm mb-6 leading-relaxed">
              Premium luxury real estate services across Texas. Discretion, 
              excellence, and unparalleled market knowledge.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-dark-500 flex items-center justify-center text-gray-400 hover:text-white hover:bg-neon-500 transition-all">
                <Share2 size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-500 flex items-center justify-center text-gray-400 hover:text-white hover:bg-neon-500 transition-all">
                <MessageCircle size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-500 flex items-center justify-center text-gray-400 hover:text-white hover:bg-neon-500 transition-all">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-500 flex items-center justify-center text-gray-400 hover:text-white hover:bg-neon-500 transition-all">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link href="#" className="hover:text-neon-500 transition-colors">Home</Link></li>
              <li><Link href="#about" className="hover:text-neon-500 transition-colors">About Us</Link></li>
              <li><Link href="#listings" className="hover:text-neon-500 transition-colors">Featured Listings</Link></li>
              <li><Link href="#contact" className="hover:text-neon-500 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link href="#" className="hover:text-neon-500 transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-neon-500 transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-neon-500 transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-500 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Resolution Realty Group. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Designed for luxury.</p>
        </div>
      </div>
    </footer>
  );
}
