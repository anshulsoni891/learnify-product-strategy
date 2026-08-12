const fs = require('fs');

const data = JSON.parse(fs.readFileSync('snapshot_result.json', 'utf8'));

console.log('Snapshot Name:', data.snapshot_name);
console.log('Total Messages:', data.chat_messages.length);

let fullDoc = '';

data.chat_messages.forEach((msg, index) => {
  fullDoc += `\n========================================\n`;
  fullDoc += `MESSAGE ${index + 1} - SENDER: ${msg.sender.toUpperCase()}\n`;
  fullDoc += `========================================\n\n`;

  if (Array.isArray(msg.content)) {
    msg.content.forEach((block, bIdx) => {
      if (block.type === 'text') {
        fullDoc += block.text + '\n';
      } else if (block.type === 'tool_use') {
        fullDoc += `\n[TOOL USE: ${block.name}]\n` + JSON.stringify(block.input, null, 2) + '\n';
      } else {
        fullDoc += `\n[BLOCK TYPE: ${block.type}]\n` + JSON.stringify(block, null, 2) + '\n';
      }
    });
  } else if (msg.text) {
    fullDoc += msg.text + '\n';
  }

  if (msg.attachments && msg.attachments.length) {
    fullDoc += `\n[ATTACHMENTS]:\n` + JSON.stringify(msg.attachments, null, 2) + '\n';
  }
  if (msg.files && msg.files.length) {
    fullDoc += `\n[FILES]:\n` + JSON.stringify(msg.files, null, 2) + '\n';
  }
});

fs.writeFileSync('extracted_doc.txt', fullDoc);
console.log('Saved extracted_doc.txt! Total length:', fullDoc.length);
