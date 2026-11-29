const fs=require('node:fs'),path=require('node:path');
const data=JSON.parse(fs.readFileSync('dist/photography-data.js','utf8').replace(/^window.PHOTOS = /,'').replace(/;\s*$/,''));
const script=fs.readFileSync('scripts/prepare-photographs.py','utf8');
const sources={};
for(const match of script.matchAll(/\('([^']+)',\s*'[^']+',\s*'([^']+)'\)/g))sources[match[1]]=match[2].replace(/\\\\/g,'\\');
for(const n of [13,14,15,16,17,18,19,20])sources['azure-bloom-'+n]=`E:/FOTOS/Архив/Unbenannter Export/${n}.jpg`;
for(const n of [22,23,24,25,26])sources['white-silence-'+n]=`E:/FOTOS/Flowers/Pure Bloom Minimalist White Petals/Unbenannter Export/${n}.jpg`;
sources['white-silence-12']='E:/FOTOS/Архив/Unbenannter Export/12.jpg';
sources['young-green-branch']='E:/FOTOS/Flowers/Young green leaves/Young green leaves on a thin branch in spring forest.jpg';
sources['young-green-buds-28']='E:/FOTOS/Архив/Unbenannter Export/28.jpg';
sources['young-green-27']='E:/FOTOS/Flowers/Pure Bloom Minimalist White Petals/Unbenannter Export/27.jpg';
const pastel=['Tiny white spring flowers and bright green new leaves on a branch.jpg','Single branch of plum blossoms with dark leaves on a bright bokeh background.jpg','Soft pink cherry blossoms with brown leaves in gentle light.jpg','Intricate pattern of plum blossoms and branches in soft light.jpg','Wide angle of pink blossoms on a branch in warm evening light.jpg'];
pastel.forEach((name,i)=>sources['spring-pastel-'+(i+1)]='E:/FOTOS/Flowers/Shutterstock 2025/'+name);
sources['night-9']='dist/assets/photography/edited/night-9.png';
sources['bastei-20-gold']='E:/FOTOS/Basteiweg, 01824 Lohmen/Unbenannter Export/29.jpg';
sources['bastei-43']='E:/FOTOS/Basteiweg, 01824 Lohmen/Unbenannter Export/31.jpg';
sources['bastei-58']='E:/FOTOS/Basteiweg, 01824 Lohmen/Unbenannter Export/30.jpg';
sources['bastei-34']='E:/FOTOS/Basteiweg, 01824 Lohmen/Unbenannter Export/33.jpg';
sources['bastei-66']='E:/FOTOS/Basteiweg, 01824 Lohmen/Unbenannter Export/34.jpg';
for(const n of [32,35,36])sources['relief-export-'+n]=`E:/FOTOS/Basteiweg, 01824 Lohmen/Unbenannter Export/${n}.jpg`;
sources['relief-export-35']='E:/FOTOS/Basteiweg, 01824 Lohmen/Unbenannter Export/48.jpg';
sources['relief-export-47']='E:/FOTOS/Basteiweg, 01824 Lohmen/Unbenannter Export/47.jpg';
sources['night-9']='E:/FOTOS/552.jpg';
sources['exposure-tram-v2']='E:/FOTOS/551.jpg';
sources['lantern-fence']='E:/FOTOS/50.jpg';
sources['author-portrait']='E:/Новая папка/Unbenannter Export/16.jpg';
for (const n of [17,11,12,14,13,15,48,19,18,26,32,31,23,25,22,27,43,36,40,37,34,41,38,39,42,45,46]) {
  sources['autumn-' + n] = `H:/Новая папка/Unbenannter Export/${n}.jpg`;
}
sources['autumn-37']='H:/Unbenannter Export/37.jpg';
sources['autumn-38']='H:/Unbenannter Export/38.jpg';
sources['autumn-35']='H:/Unbenannter Export/35.jpg';
const authorOriginals=[{id:'author-portrait'}];
const audit=[...data,...authorOriginals].map(p=>{const source=sources[p.id];return {id:p.id,source:source||null,exists:!!source&&fs.existsSync(source),bytes:source&&fs.existsSync(source)?fs.statSync(source).size:0};});
if(require.main===module){fs.writeFileSync('photo-originals-audit.json',JSON.stringify(audit,null,2));console.log(JSON.stringify({count:audit.length,found:audit.filter(p=>p.exists).length,totalMiB:Math.round(audit.reduce((sum,p)=>sum+p.bytes,0)/1048576),missing:audit.filter(p=>!p.exists)},null,2));}
module.exports={data,authorOriginals,sources,audit};
