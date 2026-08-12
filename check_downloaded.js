const fs = require('fs');
const files = fs.readdirSync('.').filter(f => f.endsWith('.js'));

files.forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  const matches = [...content.matchAll(/["'`]\/api\/[^"']*snapshot[^"']*["'`]/gi)];
  if (matches.length > 0) {
    console.log(`Found in ${f}:`, matches.map(m => m[0]));
  }
  const shareMatches = [...content.matchAll(/["'`]\/api\/[^"']*share[^"']*["'`]/gi)];
  if (shareMatches.length > 0) {
    console.log(`Share matches in ${f}:`, shareMatches.map(m => m[0]));
  }
  if (content.includes('ShareSnapshot') || content.includes('share_snapshot')) {
    console.log(`ShareSnapshot present in ${f}`);
  }
});
