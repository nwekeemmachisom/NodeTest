import fs from 'fs';

fs.writeFileSync('hello.txt','utf8')

const content = fs.readFileSync('hello.txt','utf-8')
console.log('File says:', content);