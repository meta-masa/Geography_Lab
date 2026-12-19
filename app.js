// 地図と教材は配列の順番ではなく、2桁の都道府県コードで対応付ける。
const {regions,categories:groups}=materials
const db=[...materials.prefectures].sort((a,b)=>a.code.localeCompare(b.code))
const region=i=>regions.indexOf(db[i].region)
const all=db.map((_,i)=>i)
const products=i=>groups.flatMap(g=>db[i].industries[g]||[])
for(const [i,p] of db.entries()){
 if(p.code!==String(i+1).padStart(2,'0')||!shapes[p.code]?.path||region(i)<0||
    ![p.name,p.reading,p.capital,p.description].every(t=>typeof t==='string'&&t.trim())||
    ![p.populationThousands,p.areaKm2].every(n=>Number.isFinite(n)&&n>0)||
    ![p.officialUrl,p.farmUrl].every(u=>new URL(u).protocol==='https:')||
    !Object.values(p.industries).every(a=>Array.isArray(a)&&a.every(s=>typeof s==='string'&&s.trim())))
   throw Error('教材データを確認してください '+p.code)
}
if(db.length!==47)throw Error('47都道府県のデータが必要です')
const tags=[...new Set(all.flatMap(products))]
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const $=x=>document.getElementById(x),map=$('map'),dlg=$('dlg')
const icons={map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15',leaf:'M20 3C10 5 2 6 5 16c10 5 15-2 15-13ZM3 21l12-12',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6',next:'M9 6l6 6-6 6',back:'M15 6l-6 6 6 6',fit:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.5',out:'M11 5H4v15h15v-7m-8 0L21 3m-7 0h7v7',close:'M6 6l12 12M18 6L6 18'}
const ico=k=>'<svg class="ico" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'
const colors=['#8bbff6','#70d2c6','#f8b07d','#a7d979','#b7a1ef','#ff989b','#ffd15f','#69c3ea']


let mode=0,sel=-1,reg=-1,tag='',q='',external=1,scale=1,ox=0,oy=0,base=1,fold=innerWidth<701,w,h,left
const hot=i=>sel>=0?sel===i:tag?products(i).includes(tag):reg===region(i)
const bbox=i=>$( 'p'+i).getBBox()
function paint(){
 $('land').setAttribute('transform','translate('+ox+' '+oy+') scale('+scale+')')
 $('pct').textContent=Math.round(100*scale/base)+'%'
 let filter=tag||reg>=0||sel>=0,z=scale/base
 let size=Math.max(10.5,Math.min(15,scale*20)),ruby=$('kana').checked
 let labels='',lines='',placed=[]
 all.forEach(i=>{
  let p=$('p'+i),active=hot(i)
  p.style.fill=filter&&!active?'#c0d8de':colors[region(i)]
  p.style.stroke=active?'#136573':'#fff';p.style.strokeWidth=active?2.4:1.25
  if(!$('names').checked)return
  let [x,y]=shapes[db[i].code].center,[tx,ty]=shapes[db[i].code].label,f=Math.min(1,Math.max(0,(2.3-z)/1.3))
  if(i===0)f=0
  let cx=ox+x*scale,cy=oy+y*scale,X=cx+(tx-x)*scale*f,Y=cy+(ty-y)*scale*f
  if(cx < -125||cy < -125||cx>w+125||cy>h+125)return
  let half=Math.max(db[i].name.length*size,ruby?db[i].reading.length*Math.max(8,size*.7):0)/2+3
  let dy=ruby?size*1.55+6:size+5
  let startX=X,startY=Y,minimum=Infinity
  for(let shift=0;shift<18;shift++){
   for(let dir of [-1,1]){
    let y=startY+dir*shift*dy*.48
    if(!placed.some(t=>Math.abs(startX-t.x)<half+t.half&&Math.abs(y-t.y)<dy)&&shift<minimum){
      Y=y;minimum=shift
    }
   }
   if(minimum<Infinity)break
  }
  placed.push({x:X,y:Y,half})
  if(Math.hypot(X-cx,Y-cy)>size*1.5)lines+='<path d="M'+cx+' '+cy+'L'+X+' '+Y+'" pointer-events="none" stroke="#507789" stroke-width=".9" opacity=".7"/><circle pointer-events="none" cx="'+cx+'" cy="'+cy+'" r="2.3" fill="#365b70"/>'
  let name=db[i].name
  labels+='<g data-i="'+i+'" class="place '+(active?'hot':'')+'" transform="translate('+X+' '+Y+')"><rect x="'+(-name.length*size/2-4)+'" y="'+(ruby?-18:-11)+'" width="'+(name.length*size+8)+'" height="'+(ruby?31:22)+'" fill="transparent"/><text y="'+size*.34+'" font-size="'+size+'">'+esc(name)+'</text>'+(ruby?'<text y="'+(-size*.7)+'" font-size="'+Math.max(8,size*.7)+'">'+esc(db[i].reading)+'</text>':'')+'</g>'
 })
 $('labels').innerHTML=lines+labels
}
function extent(){w=map.clientWidth;h=map.clientHeight;left=document.body.classList.contains('fold')||innerWidth<=700?0:document.querySelector('aside').offsetWidth+22;base=Math.max(.1,Math.min((w-left-64)/950,(h-53)/950))}
function fit(){extent();scale=base;ox=(w+left)/2-470*scale;oy=h/2-478*scale;paint()}
function focus(ids){
 extent();let bs=ids.map(bbox),x=Math.min(...bs.map(b=>b.x)),y=Math.min(...bs.map(b=>b.y)),W=Math.max(...bs.map(b=>b.x+b.width))-x,H=Math.max(...bs.map(b=>b.y+b.height))-y
 scale=Math.max(base,Math.min(base*9,(w-left-105)/W,(h-120)/H))
 ox=(w+left)/2-(x+W/2)*scale;oy=h/2-(y+H/2)*scale;paint()
}
function zoom(r,x=(w+left)/2,y=h/2,dx=0,dy=0){
 let s=Math.max(base*.7,Math.min(base*16,scale*r))
 ox=Math.min(w-50,Math.max(left+50-915*s,x+dx+(ox-x)*s/scale))
 oy=Math.min(h-50,Math.max(50-910*s,y+dy+(oy-y)*s/scale))
 scale=s;paint()
}
function entry(title,color,sub,action){return '<button class="entry" onclick="'+action+'"><i style="background:'+color+'"></i>'+esc(title)+'<span>'+esc(sub)+'</span>'+ico('next')+'</button>'}
function chip(t){return '<button class="tag" onclick="product('+tags.indexOf(t)+')">'+esc(t)+'</button>'}
function item(i){return entry(db[i].name,colors[region(i)],db[i].capital,'choose('+i+')')}
function list(){
 const match=(s)=>s.includes(q.trim().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)))
 let body=''
 if(q){
  let ids=all.filter(i=>match([db[i].name,db[i].reading,db[i].capital,...products(i)].join(' '))),tt=tags.filter(match)
  body=tt.map(chip).join('')+ids.map(item).join('')||'<small>見つかりません。別の言葉で試してみよう。</small>'
 }else if(tag){body='<small>この教材で紹介している地域です。生産量の順位ではありません。</small>'+all.filter(hot).map(item).join('')}
 else if(reg>=0)body=all.filter(hot).map(item).join('')
 else if(mode===1)body=groups.map((g,k)=>'<h3>'+esc(g)+'</h3>'+[...new Set(db.flatMap(d=>(d.industries[g]||[])))].filter(t=>t!='-').map(chip).join('')).join('')
 else body=regions.map((r,j)=>entry(r+(j>0&&j<7?'地方':''),colors[j],all.filter(i=>region(i)===j).length+'件','area('+j+')')).join('')+'<h3>名産品から探す</h3>'+materials.featured.filter(t=>tags.includes(t)).map(chip).join('')
 $('body').innerHTML=body
}
function panel(){
 let d=db[sel],title=d?d.name:tag||regions[reg]||(mode?'産業・名産品':'日本の都道府県')
 $('tabs').innerHTML=['都道府県','産業・名産品'].map((s,i)=>'<button class="'+(mode===i?'active':'')+'" onclick="home('+i+')">'+ico(i?'leaf':'map')+s+'</button>').join('')
 $('top').innerHTML='<div class="row">'+(d||tag||reg>=0?'<button class="back" onclick="back()">'+ico('back')+'戻る</button>':'<h2>'+esc(title)+'</h2>')+'<button id="fold" aria-label="パネルを閉じる" onclick="collapse(true)">'+ico('close')+'</button></div>'+(d||tag||reg>=0?'<h2>'+esc(title)+'</h2>':'<small>'+(mode?'品目を選んで産地を見てみよう。':'地図か地方を選んで調べよう。')+'</small><div class="row search">'+ico('search')+'<input type="search" placeholder="県名・都市名・名産品" id="query" aria-label="検索"></div>')
 if(!d){list();if($('query')){$('query').value=q;$('query').oninput=e=>{q=e.target.value;list()}}}
 else{
 $('top').innerHTML+='<small>'+esc(d.reading)+'　／　'+esc(regions[region(sel)])+'</small>'
 $('body').innerHTML='<div class="facts"><div class="row">庁所在地<b>'+esc(d.capital)+'</b></div><div class="row">人口（'+materials.populationYear+'年）<b>約 '+(d.populationThousands/10).toLocaleString()+'万人</b></div><div class="row">面積（'+materials.areaYear+'年）<b>約 '+d.areaKm2.toLocaleString()+' km²</b></div></div><p class="note">'+esc(d.description)+'</p>'+groups.map((g,k)=>!d.industries[g]?.length?'':'<h3>'+esc(g)+'</h3>'+(d.industries[g]||[]).map(chip).join('')).join('')+'<small>品目を押すと、ほかの産地も探せます。</small><button class="more" onclick="focusMap()">この地域を拡大 '+ico('fit')+'</button>'+(external===2?'':'<h3>もっと調べる</h3>'+['Wikipedia',d.name+'公式サイト','農林水産省の資料（PDF）'].map((s,i)=>'<button class="more" onclick="visit('+i+')">'+s+ico('out')+'</button>').join(''))
 }
 $('body').scrollTop=0
}
function collapse(b){document.body.classList.toggle('fold',b);extent();paint()}
function focusMap(){if(innerWidth<=700)collapse(true);focus([sel])}
function home(m=0){mode=m;sel=reg=-1;q=tag='';collapse(false);panel();fit()}
function area(i){sel=-1;reg=i;tag=q='';panel();focus(all.filter(hot))}
function product(i){mode=1;sel=reg=-1;q='';tag=tags[i];panel();fit()}
function back(){if(sel<0)return home(mode);sel=-1;panel();reg>=0?focus(all.filter(hot)):fit()}
function choose(i){
 let was=document.body.classList.contains('fold')
 sel=i;collapse(false);panel()
 let [x,y]=shapes[db[i].code].center
 if(was||ox+x*scale<left+30||ox+x*scale>w-30||oy+y*scale<40||oy+y*scale>h-40)focus([i])
 else paint()
}
function visit(i){let d=db[sel],u=['https://ja.wikipedia.org/wiki/'+encodeURIComponent(d.name),d.officialUrl,d.farmUrl][i]
 if(external===2)return
 if(!external||confirm('外部サイトを新しいタブで開きますか？\n'+new URL(u).hostname))window.open(u,'_blank','noopener,noreferrer')
}
function settings(){
 dlg.innerHTML='<h2>設定と出典</h2><p class="note">地理ラボは、個人の学習用に作成した日本地理の教材です。</p><h3>もっと調べる</h3><select id="ext"><option>外部サイトをそのまま開く</option><option>開く前に確認する</option><option>外部リンクを表示しない</option></select><h3>地図の使い方</h3><p>ドラッグで移動。ピンチやホイールで拡大・縮小。県をダブルタップすると拡大します。右下の四隅マークで全国に戻ります。</p><h3>地図について</h3><small>Natural Earth 1:10m Admin 1（パブリックドメイン）を簡略化して描画。沖縄は別枠で、一部の離島は省略しています。国境・領土の学習用ではありません。三重県は近畿地方に分類しています。</small><h3>資料と加工内容</h3><small>'+esc(materials.sourceNote)+'</small><div id="sources"></div><div class="row"><button class="go" onclick="dlg.close()">閉じる</button></div>'
 $('ext').selectedIndex=external
 function sources(){$('sources').innerHTML=external===2?'':materials.sources.map(([t,u])=>'<a href="'+u+'" target="_blank" rel="noopener noreferrer">'+esc(t)+' ↗</a>').join('　');$('sources').onclick=e=>{if(e.target.tagName==='A'&&external===1&&!confirm('外部資料を開きますか？'))e.preventDefault()}}
 sources();$('ext').onchange=e=>{external=e.target.selectedIndex;sources();panel()};dlg.showModal()
}
$('land').innerHTML='<rect x="40" y="73" width="315" height="260" rx="24" fill="#ffffff25" stroke="#83b4c2" stroke-width="1.6" stroke-dasharray="7 6"/><text x="197" y="112" font-size="16" fill="#42758c">沖縄地方（位置・縮尺は別）</text><text x="370" y="394" font-size="20" fill="#77aabc" letter-spacing="8">日本海</text><text x="774" y="786" font-size="20" fill="#77aabc" letter-spacing="8">太平洋</text>'+db.map((d,i)=>'<path id="p'+i+'" data-i="'+i+'" d="'+shapes[d.code].path+'"><title>'+d.name+'</title></path>').join('')
$('settings').innerHTML=ico('info');$('settings').onclick=settings
$('fit').innerHTML=ico('fit');$('fit').onclick=fit;$('plus').onclick=()=>zoom(1.4);$('minus').onclick=()=>zoom(1/1.4)
$('open').onclick=()=>collapse(false)
$('names').onchange=()=>{if(!$('names').checked)$('kana').checked=false;paint()}
$('kana').onchange=()=>{if($('kana').checked)$('names').checked=true;paint()}
let pts=new Map(),tap,last=0,lastId=-1
const pair=()=>{let [[x,y],[a,b]]=[...pts.values()];return [(x+a)/2,(y+b)/2,Math.max(1,Math.hypot(x-a,y-b))]}
map.onpointerdown=e=>{if(pts.size>=2)return
 let id=e.target.closest('[data-i]')?.dataset.i
 map.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);tap=pts.size===1?[e.clientX,e.clientY,id]:null}
map.onpointermove=e=>{if(!pts.has(e.pointerId))return
 let p=pts.get(e.pointerId),x=e.clientX,y=e.clientY
 if(tap&&Math.hypot(x-tap[0],y-tap[1])<5)return
 tap=null;let prev=pts.size===2?pair():null;pts.set(e.pointerId,[x,y])
 if(prev){let [a,b,d]=pair();zoom(d/prev[2],prev[0],prev[1]-map.getBoundingClientRect().top,a-prev[0],b-prev[1])}
 else zoom(1,0,0,x-p[0],y-p[1])
}
map.onpointerup=map.onpointercancel=e=>{pts.delete(e.pointerId)
 if(tap&&e.type==='pointerup'){
 let i=Number(tap[2])
 if(Number.isInteger(i)){choose(i);if(lastId===i&&Date.now()-last<400)focusMap();lastId=i;last=Date.now()}
 else if(sel>=0)back()
 }tap=null}
map.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.002),e.clientX,e.clientY-map.getBoundingClientRect().top)}
window.onresize=fit
window.onkeydown=e=>{if(e.key==='Escape'&&!dlg.open)back()}
panel();collapse(fold);fit()
$('loadError').remove()
