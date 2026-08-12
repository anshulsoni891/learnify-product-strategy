const fs = require('fs');
const txt = fs.readFileSync('extracted_doc.txt', 'utf8');

console.log('Total document characters:', txt.length);

const messages = txt.split(/========================================\nMESSAGE \d+ - SENDER: /);

messages.forEach((m, idx) => {
  if (!m.trim()) return;
  const lines = m.split('\n');
  const header = lines[0];
  const body = lines.slice(1).join('\n');
  console.log(`\n--- PART ${idx} [${header}] ---`);
  console.log('Body length:', body.length);
  console.log('Preview:', body.slice(0, 500));
});
