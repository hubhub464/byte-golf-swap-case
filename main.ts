f=require('fs'),[n]=f.readdirSync('/input');
f.writeFileSync('/output/'+n.slice(0,-2)+'out',f.readFileSync('/input/'+n).map(c=>c>=65&&c<=90||c>=97&&c<=122?c^32:c))