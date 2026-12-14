'use strict';
function audit(csv){
 const rows=[];let row=[],v='',q=false;
 for(let i=0;i<csv.length;i++){let c=csv[i];if(c==='"'){if(q&&csv[i+1]==='"'){v+='"';i++}else q=!q}
 else if(!q&&c===','){row.push(v);v=''}
 else if(!q&&(c==='\n'||c==='\r')){row.push(v);if(row.some(x=>x.trim()))rows.push(row);row=[];v=''}
 else v+=c}
 if(q)throw Error('CSV 引号未闭合');
 row.push(v);if(row.some(x=>x.trim()))rows.push(row);
 const norm=x=>x.trim().toLowerCase().replace(/[ _-]/g,'');
 const headers=(rows.shift()||[]).map(norm);
 const keys=['视频链接|video id|url|id|编号','主题|topic|title|caption|视频标题','累计播放|播放量|视频播放量|views|video views','赞|点赞|likes','评|评论|comments','分享|shares','均看秒|平均观看时长|average watch time|avg watch seconds','完播|完播率|completion rate|watched full video','增粉|new followers|followers gained','发布日|发布日期|date|post time','流失点|drop point','3秒留存|3s retention','年播放|annual views'];
 const ix=keys.map(k=>k.split('|').map(t=>headers.indexOf(norm(t))).find(j=>j>=0));
 if(ix[2]==null||!rows.length||[0,1].every(i=>ix[i]==null))throw Error('需要视频标识或主题，以及播放量。请参考模板。');
 const plain=x=>/^(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?$/.test(x)?Number(x.replace(/,/g,'')):null;
 let approximate=0;
 const num=x=>{if(!/[km万]$/i.test(x))return plain(x);let n=plain(x.slice(0,-1));if(n==null)return null;approximate++;return n*({k:1000,m:1000000,'万':10000}[x.slice(-1).toLowerCase()])};
 const pct=x=>{let n=num(x.replace(/%$/,''));return n==null||n>100?null:n};
 let skipped=0,duplicates=0;const seen=new Set(),posts=[];
 for(const r of rows){
 const [id,title,a,b,c,d,e,f,g,date,drop,h,y]=ix.map(j=>(r[j]||'').trim());
 const views=num(a),likes=num(b),comments=num(c),shares=num(d),follows=num(g);
 if(views==null||r.length!==headers.length||(!id&&!title)){skipped++;continue}
 if(id&&seen.has(id)){duplicates++;continue}if(id)seen.add(id);
 posts.push({title:title||id,date,views,likes,comments,shares,watch:num(e.replace(/s$/,'')),completion:pct(f),follows,drop,retention:pct(h),annual:num(y),er:views&&[likes,comments,shares].every(n=>n!=null)?100*(likes+comments+shares)/views:null,conversion:views&&follows!=null?1000*follows/views:null})
 }
 if(!posts.length)throw Error('无可用数据，请检查播放量及列数。');
 const median=k=>{let a=posts.map(p=>p[k]).filter(Number.isFinite).sort((a,b)=>a-b),n=a.length;return {n,value:n?(a[Math.floor(n/2)]+a[Math.floor((n-1)/2)])/2:null}};
 const metrics=Object.fromEntries(['views','watch','completion','er','conversion','retention','annual'].map(k=>[k,median(k)]));
 const total=posts.reduce((s,p)=>s+p.views,0);
 posts.sort((a,b)=>b.views-a.views);
 return {approximate,rows:rows.length,skipped,duplicates,total,metrics,topShare:total?100*posts[0].views/total:null,posts}
}
if(typeof module!=='undefined'){module.exports=audit;if(require.main===module)console.log(JSON.stringify(audit(require('fs').readFileSync(process.argv[2],'utf8')),null,2))}
