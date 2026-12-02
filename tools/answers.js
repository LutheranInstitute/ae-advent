// node tools/answers.js SEED → JSON {day:[p1,p2]} (test helper, spoilers)
const AE=require("../solutions/load.js");const s=process.argv[2];const o={};
for(let n=1;n<=12;n++){const i=AE.input(n,s);o[n]=[AE.days[n].p1(i),AE.days[n].p2(i)]}console.log(JSON.stringify(o));
