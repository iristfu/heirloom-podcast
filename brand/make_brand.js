const { chromium } = require('playwright');
const fs=require('fs');const F = process.argv[2], OUT = process.argv[3];
const d=f=>'data:font/woff2;base64,'+fs.readFileSync(F+'/'+f).toString('base64');
const faces = `
@font-face{font-family:IS;src:url(${d('fontsource-instrument-serif/files/instrument-serif-latin-400-normal.woff2')})}
@font-face{font-family:IS;font-style:italic;src:url(${d('fontsource-instrument-serif/files/instrument-serif-latin-400-italic.woff2')})}
@font-face{font-family:Inter;src:url(${d('fontsource-inter/files/inter-latin-400-normal.woff2')})}`;
const word = `Heir<i>loom</i>`;
const base = (w,h,body,css='') => `<!doctype html><html><head><style>${faces}
*{margin:0;box-sizing:border-box} html,body{width:${w}px;height:${h}px;background:#111;color:#fff;overflow:hidden}
.w{font-family:IS;letter-spacing:-.02em;line-height:.9} .w i{font-style:italic}
${css}</style></head><body>${body}</body></html>`;
const s = 3000/420;
const assets = [
  ['cover-3000.jpg',3000,3000, base(3000,3000,
    `<div class="frame"></div><div class="w" style="position:absolute;left:${34*s}px;bottom:${34*s}px;font-size:${92*s}px">${word}</div>`,
    `.frame{position:absolute;inset:${18*s}px;border:${Math.round(s)}px solid rgba(255,255,255,.18);border-radius:${2*s}px}`)],
  ['avatar-1080.png',1080,1080, base(1080,1080,
    `<div class="c"><div class="w" style="font-size:330px">${word}</div></div>`,
    `.c{width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding-bottom:20px}`)],
  ['youtube-banner-2560x1440.jpg',2560,1440, base(2560,1440,
    `<div class="c"><div class="w" style="font-size:260px">${word}</div></div>`,
    `.c{width:100%;height:100%;display:flex;align-items:center;justify-content:center}`)],
  ['x-header-1500x500.jpg',1500,500, base(1500,500,
    `<div class="c"><div class="w" style="font-size:170px">${word}</div></div>`,
    `.c{width:100%;height:100%;display:flex;align-items:center;justify-content:center}`)],
  ['og-1200x630.jpg',1200,630, base(1200,630,
    `<div class="frame"></div><div class="in"><div class="w" style="font-size:150px">${word}</div><p>Conversations with the people building Silicon Valley about why they build, and who they build with.</p></div>`,
    `.frame{position:absolute;inset:28px;border:1px solid rgba(255,255,255,.18)} .in{position:absolute;left:84px;right:84px;bottom:80px} p{font-family:Inter;font-size:28px;line-height:1.35;color:rgba(255,255,255,.72);margin-top:28px;max-width:860px}`)],
];
(async()=>{
  const b = await chromium.launch();
  for (const [name,w,h,html] of assets) {
    const p = await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
    await p.setContent(html); await p.evaluate(()=>document.fonts.ready);
    await p.evaluate(async()=>{await document.fonts.load('40px IS');await document.fonts.load('italic 40px IS');await document.fonts.load('20px Inter')});
    const st=await p.evaluate(()=>[...document.fonts].map(f=>f.status).join(','));console.log(name,st);
    await p.waitForTimeout(200);
    await p.screenshot({path:`${OUT}/${name}`, type: name.endsWith('.png')?'png':'jpeg', quality: name.endsWith('.png')?undefined:95});
    console.log('ok', name);
  }
  await b.close();
})();
