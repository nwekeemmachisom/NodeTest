import os from 'os';

console.log('OS Type:', os.type());
console.log('Platform:', os.platform());
console.log('CPU Count:', os.cpus().length);
console.log('Free Memory:', os.freemem());