export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <p className="text-neon-500 font-bold uppercase tracking-widest text-sm mb-4">
              Get In Touch
            </p>
            <h2 className="text-4xl font-bold text-white mb-6">
              Start Your Real Estate Journey
            </h2>
            <p className="text-gray-400 text-lg mb-12 max-w-lg">
              Whether you are looking to acquire a new luxury home or seeking to sell 
              your current estate, our expert advisors are ready to assist you.
            </p>

            <div className="space-y-8">
              <div>
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Offices</h4>
                <p className="text-white font-medium text-lg">1450 Luxury Ave, Suite 300<br/>Austin, TX 78701</p>
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Contact</h4>
                <p className="text-white font-medium text-lg">+1 (800) 555-REAL</p>
                <p className="text-white font-medium text-lg">contact@resolutionrealty.com</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-dark-900 p-10 shadow-xl border border-neon-500/20 rounded-sm">
            <h3 className="text-2xl font-bold text-white mb-8">Send Us a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <input type="text" id="firstName" className="w-full px-4 py-3 border border-neon-500/20 rounded-sm focus:border-neon-500 focus:ring-1 focus:ring-neon-500 outline-none transition-colors" placeholder="John" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <input type="text" id="lastName" className="w-full px-4 py-3 border border-neon-500/20 rounded-sm focus:border-neon-500 focus:ring-1 focus:ring-neon-500 outline-none transition-colors" placeholder="Doe" />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input type="email" id="email" className="w-full px-4 py-3 border border-neon-500/20 rounded-sm focus:border-neon-500 focus:ring-1 focus:ring-neon-500 outline-none transition-colors" placeholder="john@example.com" />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input type="tel" id="phone" className="w-full px-4 py-3 border border-neon-500/20 rounded-sm focus:border-neon-500 focus:ring-1 focus:ring-neon-500 outline-none transition-colors" placeholder="(555) 123-4567" />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea id="message" rows={4} className="w-full px-4 py-3 border border-neon-500/20 rounded-sm focus:border-neon-500 focus:ring-1 focus:ring-neon-500 outline-none transition-colors" placeholder="How can we help you?"></textarea>
              </div>

              <button type="submit" className="w-full bg-dark-500 border border-neon-500 text-neon-400 hover:bg-neon-600 hover:text-white text-white px-6 py-4 rounded-sm font-bold text-lg transition-colors">
                Submit Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
