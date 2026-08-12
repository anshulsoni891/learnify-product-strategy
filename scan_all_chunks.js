const fs = require('fs');

const pageHtml = fs.readFileSync('page.html', 'utf8');
const jsUrls = [...pageHtml.matchAll(/https:\/\/[^"'\s]+\.js/g)].map(m => m[0]);

console.log(`Found ${jsUrls.length} JS assets.`);

async function main() {
  for (const url of jsUrls) {
    const filename = url.split('/').pop();
    if (!fs.existsSync(filename)) {
      console.log('Fetching', filename, '...');
      try {
        const res = await fetch(url);
        const text = await res.text();
        fs.writeFileSync(filename, text);
      } catch (e) {
        console.error('Failed to fetch', filename, e.message);
      }
    }
    const content = fs.readFileSync(filename, 'utf8');
    if (content.includes('ShareSnapshotRoute') || content.includes('snapshot') || content.includes('/api/')) {
      // Find api endpoints in this chunk
      const apiMatches = [...content.matchAll(/["'`]\/api\/[^"']+["'`]/g)].map(m => m[0]);
      if (apiMatches.length > 0) {
        console.log(`=== ${filename} ===`);
        console.log('APIs:', [...new Set(apiMatches)]);
      }
      if (content.includes('ShareSnapshotRoute')) {
        console.log(`Found ShareSnapshotRoute in ${filename}!`);
        const idx = content.indexOf('ShareSnapshotRoute');
        console.log(content.slice(Math.max(0, idx - 200), idx + 800));
      }
    }
  }
}

main().catch(console.error);
