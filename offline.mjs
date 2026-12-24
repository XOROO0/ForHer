// Pack the static build so the whole site also opens directly from a local file.
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
const types={webp:'image/webp',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',mp3:'audio/mpeg'}
const files={}
for(const dir of ['art','photos','sounds']){
  for(const f of readdirSync('dist/'+dir)){
    const type=types[f.split('.').pop().toLowerCase()]
    if(type)files[dir+'/'+f]='data:'+type+';base64,'+readFileSync('dist/'+dir+'/'+f).toString('base64')
  }
}
const read=url=>readFileSync('dist/'+url,'utf8')
let page=read('index.html').replace(/<script id="local-entry">[\s\S]*?<\/script>/,'')
const licenses=read('credits.txt').replace(/--/g,'—')
page=page.replace('</html>',()=>'</html>\n<!--\n'+licenses+'\n-->')
const entry=page.match(/<script [^>]*src="([^"]+)"[^>]*><\/script>/)
if(!entry)throw Error('Missing script')
page=page.replace(entry[0],'').replace(/<link [^>]*href="([^"]+\.css)"[^>]*>/g,(_,src)=>'<style>'+read(src)+'</style>')
const payload='<script>window.letterFiles='+JSON.stringify(files).replace(/</g,'\\u003c')+';</script><script type="module">'+read(entry[1]).replace(/<\/script/gi,'<\\/script')+'</script>'
writeFileSync('For Kanmanii.html',page.replace('</body>',()=>payload+'</body>'))
console.log('Saved For Kanmanii.html for offline reading.')
