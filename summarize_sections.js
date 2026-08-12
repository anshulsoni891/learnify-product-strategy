const fs = require('fs');
const content = fs.readFileSync('all_created_content.txt', 'utf8');

const sections = content.split('==================================================\n');

sections.forEach(sec => {
  if (!sec.trim()) return;
  const lines = sec.trim().split('\n');
  console.log('HEADER:', lines[0]);
  if (lines[1] && lines[1].startsWith('DESCRIPTION:')) console.log(lines[1]);
  console.log('Length:', sec.length);
  console.log('Snippet:\n', lines.slice(0, 15).join('\n'));
  console.log('---');
});
