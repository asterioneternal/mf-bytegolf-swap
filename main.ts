let{readFileSync:r,writeFileSync:w,readdirSync:d}=require('fs'),pp='/input',[nn]=d(pp)
w('/output/'+nn.slice(0,-2)+'out',r(pp+'/'+nn).map(b=>(b|32)-97>>>0<26?b^32:b))