const fs = require('fs');
const data = JSON.parse(fs.readFileSync('snapshot_result.json', 'utf8'));

let filesCreated = [];
let fullTextOutput = [];

data.chat_messages.forEach((msg, mIdx) => {
  console.log(`\n=== Message ${mIdx + 1} (${msg.sender}) ===`);
  if (Array.isArray(msg.content)) {
    msg.content.forEach((block) => {
      if (block.type === 'text') {
        fullTextOutput.push({ msg: mIdx + 1, text: block.text });
      } else if (block.type === 'tool_use') {
        console.log(`Tool: ${block.name}`);
        if (block.name === 'create_file' || block.name === 'write_file') {
          console.log(`File created: ${block.input.path || block.input.filename || block.input.file_path}`);
          filesCreated.push(block.input);
        }
      }
    }
  );
  }
});

fs.writeFileSync('created_files_summary.json', JSON.stringify(filesCreated, null, 2));
console.log(`\nTotal files created in conversation: ${filesCreated.length}`);
filesCreated.forEach(f => console.log('-', f.path || f.filename, f.description));
