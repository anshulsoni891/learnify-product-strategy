const fs = require('fs');

const js = fs.readFileSync('index_bundle.js', 'utf8');

// Find occurrences of ShareSnapshotRoute or share/
const idx = js.indexOf('ShareSnapshotRoute');
if (idx !== -1) {
  console.log('Context around ShareSnapshotRoute:\n', js.slice(Math.max(0, idx - 500), idx + 1000));
}

// Search for snapshot api fetching
const match2 = [...js.matchAll(/fetch\s*\([^)]*snapshot[^)]*\)/gi)];
console.log('Fetch snapshot calls:', match2.map(m => m[0]));

// Search for api path with snapshot or share
const match3 = [...js.matchAll(/["'`]\/api\/[^"']*snapshot[^"']*["'`]/gi)];
console.log('Api snapshot paths:', match3.map(m => m[0]));

const match4 = [...js.matchAll(/["'`]\/api\/[^"']*share[^"']*["'`]/gi)];
console.log('Api share paths:', match4.map(m => m[0]));
