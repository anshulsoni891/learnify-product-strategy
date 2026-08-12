const fs = require('fs');

async function main() {
  const url = 'https://claude.ai/share/b52d2a44-e144-411f-ae60-b0c9438d09cd';
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
    }
  });
  const html = await res.text();
  fs.writeFileSync('page.html', html);
  console.log('Saved page.html, size:', html.length);

  // Look for next data or JSON blobs
  const nextDataMatch = html.match(/<script id="__NEXT_DATA__" type="application\/json">(.*?)<\/script>/s);
  if (nextDataMatch) {
    fs.writeFileSync('nextdata.json', nextDataMatch[1]);
    console.log('Found __NEXT_DATA__!');
  } else {
    console.log('__NEXT_DATA__ not found');
  }

  // Look for any standard window.__DATA__ or similar script tags
  const scripts = [...html.matchAll(/<script[^>]*>(.*?)<\/script>/gs)];
  console.log(`Found ${scripts.length} script tags.`);
  let scriptData = [];
  scripts.forEach((s, idx) => {
    if (s[1].includes('chat') || s[1].includes('snapshot') || s[1].includes('document') || s[1].includes('message')) {
      scriptData.push(`--- Script ${idx} ---\n` + s[1].slice(0, 2000));
    }
  });
  fs.writeFileSync('script_matches.txt', scriptData.join('\n\n'));
}

main().catch(console.error);
