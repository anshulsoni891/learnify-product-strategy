const fs = require('fs');

async function checkApi(path) {
  const url = `https://claude.ai/api/${path}`;
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/json, text/plain, */*'
      }
    });
    console.log(`Endpoint: ${path} -> status: ${res.status}`);
    if (res.status === 200) {
      const text = await res.text();
      fs.writeFileSync(`api_${path.replace(/[\/]/g, '_')}.json`, text);
      console.log(`Saved api_${path.replace(/[\/]/g, '_')}.json, length: ${text.length}`);
    }
  } catch (e) {
    console.log(`Endpoint ${path} failed:`, e.message);
  }
}

async function main() {
  const shareId = 'b52d2a44-e144-411f-ae60-b0c9438d09cd';
  const endpoints = [
    `shares/${shareId}`,
    `share/${shareId}`,
    `snapshot/${shareId}`,
    `share_snapshot/${shareId}`,
    `chat_snapshot/${shareId}`,
    `public/shares/${shareId}`,
    `organizations/share/${shareId}`
  ];
  for (const ep of endpoints) {
    await checkApi(ep);
  }
}

main();
