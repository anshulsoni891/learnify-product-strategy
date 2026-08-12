const fs = require('fs');
const html = fs.readFileSync('page.html', 'utf8');

console.log('Title:', html.match(/<title>(.*?)<\/title>/)?.[1]);
console.log('Meta tags:');
const metas = [...html.matchAll(/<meta\s+[^>]*>/gi)];
metas.forEach(m => console.log(m[0]));

// Search for any JSON blobs or json-like data in html
const jsonRegex = /\{"props":.*?\}/g;
let m = jsonRegex.exec(html);
if (m) console.log('Found props json:', m[0].slice(0, 500));

// Search for any share uuid or api endpoints
const apiMatches = [...html.matchAll(/https:\/\/[^"'\s]+/g)];
console.log('URLs in page:', [...new Set(apiMatches.map(a => a[0]))].filter(u => u.includes('claude') || u.includes('api')));
