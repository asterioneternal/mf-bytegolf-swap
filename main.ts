let{readFileSync:r,writeFileSync:w,readdirSync:d}=require('fs'),p='/input',[n]=d(p)
w('/output/'+n.slice(0,-2)+'out',r(p+'/'+n).map(b=>(b|32)-97>>>0<26?b^32:b))