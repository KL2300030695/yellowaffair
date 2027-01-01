import {mkdirSync,readFileSync,writeFileSync,copyFileSync,readdirSync} from 'node:fs';
const files = readdirSync('gallery',{withFileTypes:true})
  .filter(f=> f.isFile() && /\.(jpe?g|png|webp|mp4|webm)$/i.test(f.name))
  .map(f=>f.name).sort();
mkdirSync('dist/gallery',{recursive:true});
for(const file of files) copyFileSync('gallery/'+file,'dist/gallery/'+file);
copyFileSync('hero.webp','dist/hero.webp');
const html = readFileSync('index.html','utf8').replace('const events = [];',()=> 'const events = '+JSON.stringify(files).replaceAll('<','\\u003c')+';');
for(const script of html.matchAll(/<script>(.*?)<\/script>/gs)) new Function(script[1]);
writeFileSync('dist/index.html',html);
