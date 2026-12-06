// 사용: OUT=/tmp/hero-frames node render.js && ffmpeg -framerate 30 -i $OUT/%04d.png ... (README는 PR 설명 참고)
const {chromium}=require('playwright');
const out=process.env.OUT||'/tmp/hero-frames';
require('fs').mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:800,height:800}});
await p.goto('file://'+__dirname+'/scene.html');const fps=30,n=8*fps;
for(let i=0;i<n;i++){await p.evaluate(t=>frame(t),i/fps);await p.locator('#c').screenshot({path:`${out}/${String(i).padStart(4,'0')}.png`});}
await b.close()})();
