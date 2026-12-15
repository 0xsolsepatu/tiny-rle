import fs from"fs"
let p="/input/",i=fs.readdirSync(p)[0],s=fs.readFileSync(p+i)+""
fs.writeFileSync(`/output/${i.slice(0,-2)}out`,s.replace(/.*\n/,"").replace(/(.)\1*/g,(m,c)=>m.length+c))