const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const n of ['f1','f2','f3']){const p=await b.newPage({viewport:{width:1080,height:1080}});await p.goto('file://'+process.cwd()+'/'+n+'.html');await p.waitForTimeout(1500);await p.screenshot({path:'feed-'+n+'.png'});await p.close()}await b.close()})()
