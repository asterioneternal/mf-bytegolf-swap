let{readFileSync:r,writeFileSync:w,readdirSync:d}=require('fs'),q='/input',[m]=d(q)
w('/output/'+m.slice(0,-2)+'out',r(q+'/'+m).map(b=>(b|32)-97>>>0<26?b^32:b))