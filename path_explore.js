import path from 'path';

const fullPath = path.join('/home', 'students', 'note.txt')
console.log('Full Path:', fullPath);


console.log('File Name:', path.basename(fullPath));
console.log('Extension:', path.extname(fullPath))
