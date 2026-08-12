const fs = require('fs');

const content = fs.readFileSync('all_created_content.txt', 'utf8');

const stratMatch = content.match(/FILE: \/home\/claude\/learnify_product_strategy\.md[\s\S]*?(?===================================================\nFILE:)/);
const readmeMatch = content.match(/FILE: \/mnt\/user-data\/outputs\/00_README\.md[\s\S]*/);

if (stratMatch) fs.writeFileSync('extracted_strategy.md', stratMatch[0]);
if (readmeMatch) fs.writeFileSync('extracted_readme.md', readmeMatch[0]);

console.log('Saved extracted_strategy.md and extracted_readme.md');
