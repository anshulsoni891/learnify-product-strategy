const fs = require('fs');

const files = JSON.parse(fs.readFileSync('created_files_summary.json', 'utf8'));

let out = '';

// Also get the human prompt in Message 1
const snapshot = JSON.parse(fs.readFileSync('snapshot_result.json', 'utf8'));
out += '==================================================\n';
out += 'PROMPT 1 (HUMAN):\n';
out += '==================================================\n';
out += JSON.stringify(snapshot.chat_messages[0].content, null, 2) + '\n\n';

out += '==================================================\n';
out += 'PROMPT 2 (HUMAN):\n';
out += '==================================================\n';
out += JSON.stringify(snapshot.chat_messages[2].content, null, 2) + '\n\n';

files.forEach(f => {
  out += '==================================================\n';
  out += `FILE: ${f.path || f.filename}\n`;
  out += `DESCRIPTION: ${f.description}\n`;
  out += '==================================================\n';
  out += (f.file_text || f.content || 'N/A') + '\n\n';
});

fs.writeFileSync('all_created_content.txt', out);
console.log('Saved all_created_content.txt! Length:', out.length);
