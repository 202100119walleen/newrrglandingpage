const fs = require('fs');
const path = require('path');

const walkSync = (dir, filelist = []) => {
  if (!fs.existsSync(dir)) return filelist;
  fs.readdirSync(dir).forEach(file => {
    const dirFile = path.join(dir, file);
    if (fs.statSync(dirFile).isDirectory()) {
      filelist = walkSync(dirFile, filelist);
    } else {
      if (dirFile.endsWith('.tsx') || dirFile.endsWith('.ts')) filelist.push(dirFile);
    }
  });
  return filelist;
};

const replaceInFile = (filePath, replacements) => {
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf8');
  for (const [find, replace] of replacements) {
    // If find is a string or regex
    content = content.replace(find, replace);
  }
  fs.writeFileSync(filePath, content);
};

// 1. Navbar
replaceInFile('components/Navbar.tsx', [
  [/RESOLUTION REALTY REALTY GROUP/g, 'RESOLUTION_MFD'],
  [/RESOLUTION<span/g, 'RESOLUTION_MFD<span'],
  [/"Home"/g, '"UPLINK"'],
  [/"About"/g, '"SYSTEMS"'],
  [/"Featured Listings"/g, '"TELEMETRY"'],
  [/"Why Us"/g, '"PROTOCOLS"'],
  [/>Contact Us</g, '>INITIATE COMMS<']
]);

// 2. Hero
replaceInFile('components/Hero.tsx', [
  [/Find Your Dream Home with <br className="hidden md:block" \/>\s*<span className="text-neon-500">Resolution Realty Group<\/span>/g,
    'PILOT YOUR LISTING <br className="hidden md:block" />\n          <span className="text-neon-500">[ COCKPIT MODE ]</span>'],
  [/Expert guidance\. Proven results\. Luxury living\./g, 'Deploy listings faster, retain more equity, and run a guided workflow through a licensed brokerage.'],
  [/>Browse Listings</g, '>START YOUR MISSION<'],
  [/>Get a Free Home Valuation</g, '>EXPLORE THE SYSTEM<']
]);

// 3. About
replaceInFile('components/About.tsx', [
  [/About Resolution Realty Group/g, 'SYSTEM OVERVIEW'],
  [/A Legacy of Excellence in Texas Real Estate/g, 'A LICENSED BROKERAGE OPERATING AT MACH 2'],
  [/At Resolution Realty Group, we elevate the real estate experience\. We combine \s*deep local market knowledge with an uncompromising commitment to our clients\.\s*Whether you are acquiring a luxury estate or seeking the highest return on your \s*property, our expert guidance ensures unparalleled results\./g,
    'At Resolution MFD, we provide guided avionics for your real estate transactions. Run equity and fee checks before launch, track market context, and deploy with broker-backed navigation.'],
  [/Trust & Transparency/g, 'TARGET ACQUISITION'],
  [/Market Insight/g, 'NAVIGATION SYSTEM'],
  [/We prioritize your interests above all, acting as true fiduciaries\./g, 'Start your listing with guided property intake and broker-backed workflows.'],
  [/Data-driven strategies to navigate the luxury Texas market\./g, 'Track market context and active inventory on radar.']
]);

// 4. Calculator
replaceInFile('components/Calculator.tsx', [
  [/Estimate your savings with/g, 'CALCULATE FLIGHT EQUITY WITH'],
  [/Your selling price:/g, 'TARGET ASSET VALUE [-]'],
  [/Assuming a 6% traditional listing agent commission versus our 1% service\./g, 'CALCULATING FUEL BURN: STANDARD COMPONENT VS. MFD EFFICIENT VECTOR.'],
  [/Resolution saving\*/g, 'EQUITY RETAINED*'],
  [/Traditional agent/g, 'STANDARD BURN']
]);

// 5. Stats
replaceInFile('components/Stats.tsx', [
  [/Proven results\. Huge savings\. Hassle-free\./g, '[ MISSION TELEMETRY: OPTIMAL ]'],
  [/Properties closed/g, 'MISSIONS COMPLETED'],
  [/In commissions saved/g, 'EQUITY PRESERVED'],
  [/One of our properties is sold/g, 'ASSET DEPLOYED']
]);

// 6. Latest Deals
replaceInFile('components/LatestDeals.tsx', [
  [/Latest deals closed\./g, '[ TACTICAL EVENT LOG ]'],
  [/Sold on /g, 'DEPLOYED: '],
  [/Just sold with Resolution\./g, 'MISSION SUCCESS.']
]);

// 7. WhyChooseUs
replaceInFile('components/WhyChooseUs.tsx', [
  [/Our Edge/g, 'TACTICAL ADVANTAGE'],
  [/Why Choose Us/g, 'SYSTEM CAPABILITIES'],
  [/"Local Experts"/g, '"RADAR LOCK"'],
  [/"Strong Negotiation"/g, '"DEFENSIVE MANEUVERS"'],
  [/"Market Insights"/g, '"AEROSPACE METRICS"'],
  [/"Client-Focused"/g, '"PILOT-CENTRIC"']
]);

// 8. Contact
replaceInFile('components/Contact.tsx', [
  [/Start Your Real Estate Journey/g, 'INITIATE COMMUNICATIONS PROTOCOL'],
  [/Get In Touch/g, 'COMM LINK'],
  [/Send Us a Message/g, 'TRANSMIT SIGNAL']
]);

// 9. Globals CSS
const globalsPath = 'app/globals.css';
if (fs.existsSync(globalsPath)) {
  let css = fs.readFileSync(globalsPath, 'utf8');
  // Use monospace for headings to make it look like a HUD
  css = css.replace(/var\(--font-geist-sans\), sans-serif;/g, 'var(--font-geist-mono), monospace; text-transform: uppercase; letter-spacing: 0.05em;');
  // But maybe restore the body font normal
  css = css.replace(/font-family: var\(--font-body\);\s*background-color: var\(--color-dark-950\);\s*color: white;/g,
    `font-family: var(--font-body);
  background-color: var(--color-dark-950);
  color: #e5e5e5;
  text-transform: uppercase;
  letter-spacing: 0.05em;`);
  fs.writeFileSync(globalsPath, css);
}

console.log('Aviation theme applied.');
