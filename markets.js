// Public spot data only. No orders, wallet, or points.
const Live=(()=>{
 const apiRoot='https://data-api.binance.vision/api/v3/'
 let span=300000
 const assets=['BTC','ETH'],pool={},checked=new Set()
 const labels=['상승','하락'],key='qpred.spot.v1.'
 const pad=n=>String(n).padStart(2,'0')
 const clock=(t,date=false)=>new Date(t+32400000).toISOString().slice(date?0:11,19).replace('T',' ')
 const range=(t,span)=>clock(t).slice(0,5)+' – '+clock(t+span).slice(0,5)
 const money=n=>Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:8})
 const valid=a=>Array.isArray(a)&&a.length>=7&&Number.isSafeInteger(a[0])&&a.slice(1,5).every(v=>/^\d+(\.\d+)?$/.test(v)&&Number.isFinite(+v)&&+v>0)&&+a[2]>=Math.max(+a[1],+a[4])&&+a[3]<=Math.min(+a[1],+a[4])
 const endpoint=(s,t,span,minute=false)=>apiRoot+'klines?symbol='+s+'USDT&interval='+(minute||span===60000?'1m':'5m')+'&startTime='+t+'&endTime='+(t+span-1)+'&limit='+(minute?span/60000:1)
 async function get(url){
  let response=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(9000)})
  if(!response.ok)throw Error('Binance '+response.status)
  return response.json()
 }
 let base=0,stamp=0,loading=false,offline=false,selected='BTC',error='',records=[]
 function load(){
  records=[]
  try{
   for(let k of Object.keys(localStorage).filter(k=>k.startsWith(key))){
    try{
     let b=JSON.parse(localStorage[k])
     b.span??=300000; b.a??=0; const span=b.span
     if([60000,300000].includes(span)&&Number.isInteger(b.a)&&b.a>=0&&b.a<=1000&&assets.includes(b.s)&&[0,1].includes(b.d)&&Number.isSafeInteger(b.t)&&b.t%span===0&&Number.isSafeInteger(b.at)&&b.at<b.t&&b.t-b.at<=span&&k===key+id(b)&&(!b.result||good(b.result,b.t,span)))records.push(b)
    }catch{}
   }
   records.sort((a,b)=>b.at-a.at)
  }catch{error='기록을 저장하려면 브라우저 저장소를 허용해 주세요.'}
 }
 function save(b){localStorage.setItem(key+id(b),JSON.stringify(b));load()}
 function good(data,t,span){
  if(!data||!valid(data.c)||data.c[0]!==t||data.c[6]!==t+span-1||data.m?.length!==span/60000)return false
  return data.m.every((v,i)=>valid(v)&&v[0]===t+i*60000&&v[6]===v[0]+59999)&&data.m[0][1]===data.c[1]&&data.m.at(-1)[4]===data.c[4]&&Math.max(...data.m.map(x=>+x[2]))===+data.c[2]&&Math.min(...data.m.map(x=>+x[3]))===+data.c[3]
 }
 const now=()=>base+Math.floor(performance.now()-stamp)
 const next=()=>Math.floor(now()/span)*span+span
 const synced=()=>base&&!offline&&performance.now()-stamp<25000
 async function serverTime(){
  let start=performance.now(),r=await get(apiRoot+'time')
  if(!Number.isSafeInteger(r.serverTime)||performance.now()-start>6000)throw Error('time')
  return r.serverTime
 }
 async function fetchResult(s,t,span){
  const [[c],m]=span===60000?await get(endpoint(s,t,span)).then(rows=>[rows,rows]):await Promise.all([get(endpoint(s,t,span)),get(endpoint(s,t,span,true))])
  if(!good({c,m},t,span))throw Error('incomplete')
  return {c,m}
 }
 const direction=({c})=>+c[4]>+c[1]?0:+c[4]<+c[1]?1:2
 const verdict=b=>direction(b.result)===2?'동일가 · 무효':direction(b.result)===b.d?'적중':'미적중'
 const id=b=>b.s+b.t+(b.span===60000?'m':'')
 const payout=b=>!b.result?0:direction(b.result)===2?b.a:direction(b.result)===b.d?Math.floor(b.a*19/10):0
 const delta=()=>records.reduce((n,b)=>n+payout(b)-b.a,0)
 const receipt=b=>!b.a?'':'<p>참여 '+fmt(b.a)+(b.result?' · 지급 '+fmt(payout(b)):' · 적중 시 '+fmt(Math.floor(b.a*19/10)))+'</p>'
 function reset(){results=[];cursor=0;for(const b of records)localStorage.removeItem(key+id(b));load()}
 function period(n){span=n*60000;paint()}
 let results=[],cursor=0
 function showResult(){
  if(!results.length||pop.open||ai.open||document.hidden)return
  const b=results[cursor]
  proof(b.s,b.t,b.result,b,b.span)
  const counter=document.createElement('strong')
  counter.id='progressCount'
  counter.setAttribute('aria-live','polite')
  pop.firstElementChild.insertBefore(counter,pop.firstElementChild.lastElementChild)
  pop.insertAdjacentHTML('beforeend','<div class="row resultActions"><button id="skipResults">모두 닫기</button><button id="nextResult" class="primary"></button></div>')
  $('#skipResults').onclick=()=>{results=[];cursor=0;pop.close()}
  $('#nextResult').onclick=()=>pop.close()
  updateActions()
 }
 function updateActions(){
  if(!pop.open||!$('#progressCount'))return
  $('#progressCount').textContent=(cursor+1)+'/'+results.length
  $('#nextResult').textContent=cursor+1<results.length?'다음 결과 보기 →':'확인 완료'
  $('#skipResults').hidden=cursor+1>=results.length
 }
 pop.addEventListener('close',()=>{
  if(pop.open)return
  if($('#progressCount')){
   $('#progressCount').remove()
   if(++cursor>=results.length){results=[];cursor=0}
  }
  showResult()
 })
 ai.addEventListener('close',showResult)
 document.addEventListener('visibilitychange',showResult)
 async function settleDue(){
  if(checked.size)return
  const due=records.filter(b=>!b.result&&base>=b.t+b.span+2500)
   .sort((a,b)=>a.t+a.span-b.t-b.span||a.at-b.at||id(a).localeCompare(id(b))).slice(0,4)
  if(!due.length)return
  const batch=await Promise.all(due.map(async b=>{
   checked.add(id(b))
   try{
    const result=await fetchResult(b.s,b.t,b.span)
    if(!records.some(r=>id(r)===id(b)&&!r.result))return
    const settled={...b,result}
    save(settled)
    return settled
   }catch{error='가격 자료 확인 중 · 다음 조회에서 다시 검증합니다.'}
   finally{checked.delete(id(b))}
  }))
  results.push(...batch.filter(b=>b&&records.some(r=>id(r)===id(b))))
  if(page===1&&!initialTabPending())tab=1
  paint()
  updateActions()
  showResult()
 }
 async function refresh(){
  if(loading||document.hidden)return
  loading=true
  try{
   base=await serverTime();stamp=performance.now();offline=false;error=''
   settleDue()
   await Promise.all(assets.map(async s=>{
    try{
     let bars=await get(apiRoot+'klines?symbol='+s+'USDT&interval=1m&limit=30')
     if(bars.length!==30||!bars.every((r,i)=>valid(r)&&r[0]===bars[0][0]+60000*i&&r[6]===r[0]+59999)||Math.abs(base-bars.at(-1)[0]-30000)>36000)throw Error()
     pool[s]={bars,updated:now()}
    }catch{delete pool[s]}
   }))
  }catch{offline=true}
  finally{loading=false;paint()}
 }
 function chart(bars){
  let hi=Math.max(...bars.map(a=>+a[2])),lo=Math.min(...bars.map(a=>+a[3]))
  const y=v=>10+((hi-v)/(hi-lo||1))*76
  const gap=230/bars.length,w=Math.min(16,gap*.67)
  let svg='<svg role="img" aria-label="바이낸스 현물 1분봉 차트" viewBox="0 0 320 114" class="candles">'
  for(let i=0;i<3;i++)svg+='<path d="M0 '+(10+38*i)+'h238" stroke="#dae5f2" stroke-dasharray="3 3"/><text x="318" y="'+(14+38*i)+'" text-anchor="end">'+money(hi-(hi-lo)*i/2).replace(/(\.\d{2})\d+$/,'$1')+'</text>'
  bars.forEach((a,i)=>{
   let x=gap*(i+.5),col=+a[4]>=+a[1]?'#009b8e':'#e44c56'
   svg+='<g fill="'+col+'"><title>'+clock(a[0])+' · '+money(a[4])+'</title><path stroke="'+col+'" d="M'+x+' '+y(a[2])+'V'+y(a[3])+'"/><rect x="'+(x-w/2)+'" y="'+Math.min(y(a[1]),y(a[4]))+'" width="'+w+'" height="'+Math.max(1.4,Math.abs(y(a[1])-y(a[4])))+'"/></g>'
   if(bars.length<=5||i%10===0)svg+='<text x="'+(bars.length<=5?x:x-3)+'" y="108" text-anchor="'+(bars.length<=5?'middle':'start')+'">'+clock(a[0]).slice(0,5)+'</text>'
  })
  return svg+'</svg>'
 }
 function live(s){
  let data=pool[s],ok=synced()&&data&&now()-data.updated<25000,t=next()
  const b=records.find(x=>x.s===s&&x.t===t&&x.span===span)
  return '<article class="spot"><div class=row><b class=badge>'+badge(s==='BTC'?0:3)+s+'/USDT</b><small class="source">'+(ok?'● Binance Spot':'시세 연결 확인 중')+'</small></div>'+
   (ok?'<div class=price>'+money(data.bars.at(-1)[4])+' <small>USDT</small></div><small>최근 30분 · 1분봉　'+clock(data.updated)+' KST 조회</small>'+chart(data.bars):
   '<p>'+(loading?'거래소 데이터를 불러오고 있어요.':'최신 시세를 확인할 수 없어 참여를 잠시 멈췄어요.')+'</p><button onclick="Live.refresh()">다시 조회</button>')+
   '<div class=row><b>다음 '+span/60000+'분봉 예측</b><small data-remaining="'+t+'"></small></div><div class=interval>'+(synced()?range(t,span)+' KST · ':'')+'시가 대비 종가</div>'+
   (b?'<button class=primary onclick="go(1)">'+labels[b.d]+' 예측 완료 · 포트폴리오 보기</button>':'<div class=row>'+labels.map((v,d)=>'<button class="'+(d?'no':'yes')+' pick" '+(!ok||t-now()<3000?'disabled':'')+' onclick="Live.choose(\''+s+'\','+t+','+d+')">'+(d?'▼ ':'▲ ')+v+'</button>').join('')+'</div>')+
   '<div class=row><small>데모 MQP · 적중 1.90배</small><button class=verify '+(!synced()?'disabled':'')+' onclick="Live.last(\''+s+'\','+span+')">직전 '+span/60000+'분봉 확인 ↗</button></div></article>'
 }
 function initialTabPending(){return records.some(b=>!b.result)||all().some(b=>b.p==null)}
 function initialTab(){return !initialTabPending()&&(records.length||all().length)?1:0}
 function position(b){
  const status=b.result?verdict(b):'<span data-start="'+b.t+'" data-end="'+(b.t+b.span)+'"></span>'
  const detail=b.result?
   (b.a?'<p>순손익 '+signed(payout(b)-b.a)+'</p>':'')+
   '<button class=primary onclick="Live.review(\''+id(b)+'\')">결과와 근거 보기</button>':
   '<small>접수 '+clock(b.at)+' KST</small>'
  return '<article class=spot><div class=row><b class=badge>'+badge(b.s==='BTC'?0:3)+b.s+'/USDT · '+labels[b.d]+'</b><small class=active>'+status+'</small></div><p>'+clock(b.t,true).slice(0,10)+' · '+range(b.t,b.span)+' KST · '+b.span/60000+'분</p>'+(b.a?receipt(b):'<p>무료 예측 · MQP 변동 없음</p>')+detail+'</article>'
 }
 function panel(){
  const rows=records.map(b=>({done:!!b.result,amount:b.a,paid:payout(b),hit:b.result&&direction(b.result)===b.d,voided:b.result&&direction(b.result)===2,view:()=>position(b)}))
  for(const i of Object.keys(B)){
   const b=B[i]
   rows.push({done:b.p!=null,amount:b.a,paid:b.p,hit:b.p>0,view:()=>card(i)})
  }
  const open=rows.filter(r=>!r.done),closed=rows.filter(r=>r.done)
  const counted=closed.filter(r=>!r.voided)
  const rate=counted.length?Math.round(100*counted.filter(r=>r.hit).length/counted.length)+'%':'—'
  const net=closed.reduce((v,r)=>v+r.paid-r.amount,0)
  const tabs=['진행 중','정산 완료'].map((name,i)=>'<button aria-pressed="'+(tab===i)+'" class="'+(tab===i?'on':'')+'" onclick="tab='+i+';render()">'+name+' '+[open,closed][i].length+'</button>').join('')
  return '<article>진행 중 '+fmt(open.reduce((v,r)=>v+r.amount,0))+'<p>정산 순손익 '+signed(net)+' · 적중률 '+rate+'</p><small>전체 종목 · 무효는 적중률에서 제외</small></article><div class=row>'+tabs+'</div>'+
   ((tab?closed:open).map(r=>r.view()).join('')||'<article>'+(tab?'정산이 완료된 내역이 없어요.':'진행 중인 예측이 없어요.')+'</article>')
 }
 function tick(){
  document.querySelectorAll('[data-start]').forEach(n=>{
   const start=+n.dataset.start,end=+n.dataset.end,t=now(),waiting=t<start
   const left=Math.ceil(((waiting?start:end)-t)/1000)
   n.textContent=!synced()?'시각 확인 중':t>=end?'가격 검증 중':(waiting?'시작까지 ':'종료까지 ')+pad(Math.floor(left/60))+':'+pad(left%60)
  })
  document.querySelectorAll('[data-remaining]').forEach(n=>{
   let left=Math.ceil((Number(n.dataset.remaining)-now())/1000)
   n.textContent=synced()?(left>3?'마감까지 '+pad(Math.floor(left/60))+':'+pad(left%60):'마감 중'):''
   if(left<=3||!synced())n.closest('article').querySelectorAll('.pick').forEach(b=>b.disabled=true)
  })
 }
 function paint(){
  const balance=$('#available')
  if(balance)balance.textContent=fmt(cash())
  const node=$('#real')
  if(node){
   node.innerHTML=(error?'<p>'+error+'</p>':'')+(page===1?panel():'<div class=row style="margin:14px 0">'+[1,5].map(n=>'<button aria-pressed="'+(span===n*60000)+'" class="'+(span===n*60000?'on':'')+'" onclick="Live.period('+n+')">'+n+'분 예측</button>').join('')+'</div>'+assets.map(live).join(''))
   tick()
  }
 }
 function dialog(html){
  pop.innerHTML='<div class="row"><b>Binance Spot · 데모 MQP</b><button style="flex:none" aria-label="닫기" onclick="pop.close()">✕</button></div>'+html
  if(!pop.open)pop.showModal()
  pop.scrollTop=0
 }
 function choose(s,t,d,span=selectedSpan(),initial=50){
  const title='<h2>'+s+' · '+labels[d]+' · '+span/60000+'분</h2>'+range(t,span)+' KST'
  const max=Math.min(cash(),1000)
  if(max<10)return dialog('데모 잔액이 부족해요.')
  dialog(art(0)+'<div class=say>어떻게 베팅할 거야?</div>'+title+'<p>사용 가능 '+fmt(cash())+'</p><input aria-label="참여 MQP" type=number inputmode=numeric min=10 max="'+max+'" value="'+Math.min(initial,max)+'"><div class=row>'+[10,50,100,500].map(v=>'<button data-value="'+v+'" '+(v>max?'disabled':'')+'>'+v+'</button>').join('')+'</div><p id=quote></p><small>데모 고정 1.90배 · 원금 포함, 소수점 버림<br>미적중 시 참여액 손실 · 동일가 전액 반환</small><button class=primary id=nextStep>금액 확인</button>')
  const field=$('#pop input'),btn=$('#nextStep')
  function update(){
   const a=Number(field.value)
   btn.disabled=!Number.isInteger(a)||a<10||a>max
   $('#quote').textContent=btn.disabled?'10~'+max+' MQP 정수 입력':'적중 시 총 지급 '+fmt(Math.floor(a*19/10))
   pop.querySelectorAll('[data-value]').forEach(n=>n.classList.toggle('on',+n.dataset.value===a))
  }
  pop.querySelectorAll('[data-value]').forEach(n=>n.onclick=()=>{field.value=n.dataset.value;update()})
  field.oninput=update;update()
  btn.onclick=()=>{
   update();if(btn.disabled)return
   const a=+field.value
   dialog(art(1)+'<div class=say>진짜 이만큼으로 할 거지?</div>'+title+'<h2>데모 '+fmt(a)+'</h2><p>남을 잔액 '+fmt(cash()-a)+' · 적중 시 지급 '+fmt(Math.floor(a*19/10))+'</p><p>시가와 종가 비교 · 확정 후 취소 불가</p><button id=edit>금액 수정</button><button class=primary id=accept>베팅 확정</button>')
   $('#edit').onclick=()=>choose(s,t,d,span,a)
   accept(s,t,d,span,a)
  }
 }
 function selectedSpan(){return span}
 function accept(s,t,d,span,a){
  $('#accept').onclick=async e=>{
   const button=e.currentTarget
   button.disabled=true;button.textContent='거래소 시각 확인 중…'
   try{
    let at=await serverTime()
    if(!pop.open||!button.isConnected)return
    if(at>=t-1500||at<t-span||now()>=t-500)throw Error('deadline')
    load()
    if(cash()<a)return dialog('잔액이 부족해요.')
    const b={s,t,d,at,span,a}
    if(localStorage.getItem(key+id(b)))throw Error('duplicate')
    save(b);paint()
    pop.close();completed()
   }catch(err){
    if(button.isConnected&&pop.open)dialog('<p>'+(err.message==='deadline'?'마감됐어요. 다음 구간을 확인해 주세요.':err.message==='duplicate'?'이미 참여한 구간이에요.':'거래소 시각이나 저장소를 확인하지 못해 예측을 저장하지 않았어요.')+'</p>')
    refresh()
   }
  }
 }
 function proof(s,t,result,b,span){
  const {c,m}=result,d=direction(result),diff=+c[4]-+c[1],sign=diff>0?'+':''
  const title=b?span/60000+"분 · "+verdict({...b,result}):'직전 '+span/60000+'분봉'
  const talk=(b&&d!==2?(b.d===d?'맞혔어! ':'이번에는 예상과 달랐어. '):'')+(d===2?'시가와 종가가 같아.':s+'가 '+money(Math.abs(diff))+' USDT '+(d?'내렸어.':'올랐어.'))
  dialog('<div class=evidence>'+art(!b||d===2?0:b.d===d?2:3)+'<div class=say>'+talk+'</div><h2>'+s+'/USDT · '+title+'</h2>'+
  '<small>'+clock(t,true).slice(0,10)+' · 한국 시간 · 구간 내 1분봉 ' +m.length+'개</small>'+chart(m)+
  (b?receipt({...b,result})+'<div class=row><small>내 예측 · '+clock(b.at)+' 접수</small><b>'+labels[b.d]+'</b></div>':'')+
  '<div class=row><span>시가 · '+clock(t)+'</span><b>'+money(c[1])+'</b></div><div class=row><span>종가 · '+clock(t+span)+' 직전</span><b>'+money(c[4])+'</b></div><div class=row><span>변동</span><b>'+sign+money(diff)+' USDT ('+sign+(diff/+c[1]*100).toFixed(3)+'%)</b></div><p>종가가 시가보다 높으면 상승, 낮으면 하락, 같으면 무효. 원본 배열의 2번째 값은 시가, 5번째 값은 종가야.</p>'+
  '<a href="'+endpoint(s,t,span)+'" target="_blank" rel="noopener">바이낸스 '+span/60000+'분봉 원본 ↗</a>'+(span===60000?'':'<a href="'+endpoint(s,t,span,true)+'" target="_blank" rel="noopener">1분봉 ' +m.length+'개 원본 ↗</a>')+'<a href="https://www.binance.com/en/trade/'+s+'_USDT?type=spot" target="_blank" rel="noopener">바이낸스 현물 차트 ↗</a></div>')
 }
 async function last(s,span){
  let t=next()-2*span
  dialog('<p id=checking>종료된 '+span/60000+'분봉을 확인하고 있어요.</p>')
  let node=$('#checking')
  try{
   if(await serverTime()<t+span+2000)throw Error()
   const result=await fetchResult(s,t,span)
   if(node.isConnected&&pop.open)proof(s,t,result,null,span)
  }catch{node.textContent='아직 종가를 검증하지 못했어요. 잠시 후 다시 확인해 주세요.'}
 }
 function review(k){let b=records.find(x=>id(x)===k);if(b?.result)proof(b.s,b.t,b.result,b,b.span)}
 load()
 let lastBucket=0
 setInterval(()=>{if(document.hidden)return;if(lastBucket!==next()){lastBucket=next();paint()}tick()},1000)
 setInterval(refresh,10000)
 window.addEventListener('storage',()=>{load();paint()})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){paint();refresh()}})
 refresh()
 return {initialTab,period,reset,delta,paint,choose,review,last,refresh}
})()
