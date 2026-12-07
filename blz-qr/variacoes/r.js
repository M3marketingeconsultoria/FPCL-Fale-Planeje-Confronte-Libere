const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [n,w,h] of [['a',1320,834],['b',1320,834],['c',1080,1920]]){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:n=='c'?1:2});await p.goto('file://'+process.cwd()+'/'+n+'.html');await p.waitForTimeout(1500);await p.screenshot({path:{a:'variacao-A-foto-de-fundo',b:'variacao-B-escura',c:'variacao-C-stories'}[n]+'.png'});await p.close()}
await b.close()})()
