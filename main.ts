import{readdirSync,readFileSync,writeFileSync}from"node:fs";
const dir=process.env.MAKEFUN_INPUT_DIR||"/input";
const out=process.env.MAKEFUN_OUTPUT_DIR||"/output";
const name=readdirSync(dir)[0];
const text=readFileSync(dir+"/"+name);
const answer=Buffer.from(text);
for(let i=0;i<answer.length;i++){
  const byte=answer[i];
  if(byte>64&&byte<91)answer[i]=byte+32;
  else if(byte>96&&byte<123)answer[i]=byte-32;
}
writeFileSync(out+"/"+name.slice(0,-3)+".out",answer);
