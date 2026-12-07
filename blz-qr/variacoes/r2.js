const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [n,o] of [['av','vertical-A-foto-de-fundo'],['bv','vertical-B-escura']]){const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file://'+process.cwd()+'/'+n+'.html');await p.waitForTimeout(1500);await p.screenshot({path:o+'.png'});await p.close()}
await b.close()})()
