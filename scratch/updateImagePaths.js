const fs = require('fs');
const files = ['components/Hero.tsx', 'components/Listings.tsx', 'components/LatestDeals.tsx'];
files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace(/av_hero_bg\.png/g, 'house_bg.png');
    content = content.replace(/av_property_/g, 'house_');
    fs.writeFileSync(file, content);
  }
});
console.log('done updating image paths');
