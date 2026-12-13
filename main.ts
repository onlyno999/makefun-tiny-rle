const fs=require('fs'),f=fs.readdirSync('/input')[0]
let s=fs.readFileSync('/input/'+f,'utf8').trim().split('\n').slice(1)
fs.mkdirSync('/output',{recursive:true})
fs.writeFileSync('/output/'+f.slice(0,-3)+'.out',s.filter(x=>x).map(x=>x.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n'))
