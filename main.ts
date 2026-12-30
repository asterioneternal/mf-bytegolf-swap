let{readFileSync:r,writeFileSync:w,readdirSync:d}=require('fs'),p='/input',[n]=d(p)
w('/output/'+n.slice(0,-2)+'out',r(p+'/'+n).map(b=>26>(b|32)-97>>>0?b^32:b))