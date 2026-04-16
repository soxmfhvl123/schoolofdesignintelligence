const fs = require('fs');
const file = 'i:/school of design movement/gallery.html';
let content = fs.readFileSync(file, 'utf8');

// Match <strong> and <br> across newlines too using [\s\S]*?
content = content.replace(/<strong>[\s\S]*?<\/strong>\s*<br>\s*/g, '');

fs.writeFileSync(file, content);
console.log('done');
