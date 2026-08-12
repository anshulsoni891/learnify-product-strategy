const fs = require('fs');

async function main() {
  const jsUrl = 'https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/index-Da9HCDe-.js';
  console.log('Fetching JS bundle...');
  const res = await fetch(jsUrl);
  const code = await res.text();
  fs.writeFileSync('index_bundle.js', code);
  console.log('Saved index_bundle.js, length:', code.length);

  // Search for share regex in js bundle
  const matches = [...code.matchAll(/\/api\/[a-zA-Z0-9_\/:-]+/g)];
  console.log('Found /api/ routes:', [...new Set(matches.map(m => m[0]))].slice(0, 30));

  // Search for snapshot or share keywords
  const shareMatches = [...code.matchAll(/["']([^"']*share[^"']*)["']/gi)];
  console.log('Found share strings:', [...new Set(shareMatches.map(m => m[1]))].filter(s => s.length < 60).slice(0, 30));
}

main().catch(console.error);
