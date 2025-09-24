import { URL } from 'url';

const website = new URL('https://example.com:3000/page?name=JohnDoe');

console.log('Hostname:', website.hostname);
console.log('Pathname:', website.pathname);
console.log('Query Param "name":', website.searchParams.get('name'));