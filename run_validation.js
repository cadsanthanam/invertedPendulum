// Usage: node run_validation.js [balance_lab_v2.html]   (exit code 1 on any failure)
const fs=require('fs');const h=fs.readFileSync(process.argv[2]||'balance_lab_v2.html','utf8');
const m=h.match(/<script type="text\/plain" id="core-src">\n([\s\S]*?)\n<\/script>/);if(!m){console.error('core-src not found');process.exit(2)}
const C=new Function(m[1])();const rows=C.runValidationAll();let f=0,n=0;
for(const r of rows){const s=r.pass===null?'NOT RUN':r.pass?'PASS':'FAIL';if(r.pass===false)f++;if(r.pass===null)n++;console.log(`[${s.padEnd(7)}] #${r.id} ${r.name} | ${r.val} | tol ${r.tol}`)}
console.log(`\n${rows.length-f-n} pass, ${f} fail, ${n} not run`);process.exit(f?1:0);
