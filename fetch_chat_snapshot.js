const fs = require('fs');

async function main() {
  const uuid = 'b52d2a44-e144-411f-ae60-b0c9438d09cd';
  const url = `https://claude.ai/api/chat_snapshots/${uuid}?rendering_mode=messages&render_all_tools=true`;
  console.log('Fetching:', url);

  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'application/json, text/plain, */*'
    }
  });

  console.log('Status:', res.status);
  const text = await res.text();
  fs.writeFileSync('snapshot_result.json', text);
  console.log('Saved snapshot_result.json, length:', text.length);

  try {
    const json = JSON.parse(text);
    console.log('Keys:', Object.keys(json));
    if (json.chat_messages) {
      console.log(`Number of messages: ${json.chat_messages.length}`);
      json.chat_messages.forEach((m, idx) => {
        console.log(`--- Message ${idx} (${m.sender}) ---`);
        console.log(m.text ? m.text.slice(0, 300) : (m.content ? JSON.stringify(m.content).slice(0, 300) : 'no text'));
      });
    }
  } catch (e) {
    console.error('Parse error:', e.message);
  }
}

main();
