const fs = require('fs');

const strat = fs.readFileSync('extracted_strategy.md', 'utf8');
const lines = strat.split('\n');

lines.forEach(l => {
  if (l.startsWith('#')) {
    console.log(l);
  }
});
