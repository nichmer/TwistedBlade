import sharp from 'sharp';
const root = process.argv[2];
const src = `${root}/src/assets/brand/logo-source-black.png`;
const { data, info } = await sharp(src).flatten({background:'#ffffff'}).trim({threshold: 30}).greyscale().raw().toBuffer({ resolveWithObject: true });
const { width, height } = info;
function make(r,g,b){ const out = Buffer.alloc(width*height*4); for (let i=0;i<width*height;i++){ const a = 255 - data[i]; out[i*4]=r; out[i*4+1]=g; out[i*4+2]=b; out[i*4+3]= a<12?0:a; } return out; }
const pad = 0;
await sharp(make(247,244,239), { raw: { width, height, channels: 4 } }).png().toFile(`${root}/src/assets/brand/logo-mark-reversed.png`);
console.log(width, height);
const white = await sharp(make(247,244,239), { raw: { width, height, channels: 4 } }).png().toBuffer();
async function icon(size, file, inset){ const inner = Math.round(size*inset); const m = await sharp(white).resize(inner, inner, {fit:'contain', background:{r:0,g:0,b:0,alpha:0}}).toBuffer(); await sharp({create:{width:size,height:size,channels:4,background:'#090909'}}).composite([{input:m, gravity:'center'}]).png().toFile(`${root}/public/${file}`); }
await icon(32,'favicon-32.png',0.86); await icon(180,'apple-touch-icon.png',0.72); await icon(512,'icon-512.png',0.7);
// OG
const markH = 400; const m = await sharp(white).resize(null, markH).toBuffer(); const mm = await sharp(m).metadata();
const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#090909"/>
<rect x="540" y="214" width="64" height="4" fill="#C51F35"/>
<text x="540" y="310" font-family="Helvetica Neue, Arial" font-weight="800" font-size="76" fill="#F7F4EF" letter-spacing="1">TWISTED BLADE</text>
<text x="540" y="372" font-family="Helvetica Neue, Arial" font-weight="500" font-size="26" fill="#B8B4B0" letter-spacing="6">BARBERSHOP · ARNOLD, MO</text></svg>`;
await sharp(Buffer.from(svg)).composite([{input:m, left: 290 - Math.round(mm.width/2), top: 115}]).jpeg({quality:88}).toFile(`${root}/public/og-image.jpg`);
