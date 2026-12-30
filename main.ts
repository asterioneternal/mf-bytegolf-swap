import{readFileSync as r,writeFileSync as w,readdirSync as d}from'fs'
let n=d('/input')[0]
w('/output/'+n.slice(0,-2)+'out',r('/input/'+n).map(b=>(b|32)-97>>>0<26?b^32:b))
