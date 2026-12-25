const RZ=(()=>{
 const key='vezenskyUtek.v2', read=()=>JSON.parse(localStorage.getItem(key)||'{"profiles":[]}');
 let db=read();
 if(!db.profiles.length)db.profiles.push({id:'rz1',name:'VĚZEŇ 1',outfit:'stripes',best:{},maxLevel:1,wins:0,cigs:0});
 if(!db.profiles.some(p=>p.id===db.active))db.active=db.profiles[0].id;
 localStorage.setItem(key,JSON.stringify(db));
 const id=db.active,slot='ruzyne.story.1.'+id;
 const current=()=>JSON.parse(localStorage.getItem(slot)||'{}');
 const save=o=>localStorage.setItem(slot,JSON.stringify(o));
 const story=location.search==='?pribeh';
 const home=()=>location.replace('index.html');
 const next=n=>location.replace(['index.html','cela.html?pribeh','bludiste.html?pribeh','chase.html?pribeh','index.html#4'][n]||'index.html');
 const sound=muted=>{const data=read();data.muted=!!muted;localStorage.setItem(key,JSON.stringify(data))};
 function slate(n,title,line,action,run,hint=''){
  document.getElementById('rzSlate')?.remove();
  const box=document.createElement('div');box.id='rzSlate';
  box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
  box.innerHTML='<div><small></small><strong></strong><p></p><span></span><footer><button></button><button>Hlavní menu</button></footer></div>';
  const labels=['','I   /   BLOK B','II   /   VÝCHODNÍ BRÁNA','III   /   EVROPSKÁ','HOTEL INTERNATIONAL   /   RÁNO'];
  for(const [k,v] of [['small','RUZYNĚ   •   '+labels[n]],['strong',title],['p',line],['span',hint],['button',action]])box.querySelector(k).textContent=v;
  const [yes,no]=box.querySelectorAll('button');
  function close(){box.remove();window.removeEventListener('keydown',keys,true)}
  function keys(e){if(!box.isConnected){close();return}if(e.key==='Tab')return;e.stopImmediatePropagation();e.preventDefault();if(!e.repeat&&['Enter',' ','Escape'].includes(e.key)) (document.activeElement===no&&e.key!=='Escape'?no:yes).click()}
  window.addEventListener('keydown',keys,true);
  if(n===4){no.textContent='Arkáda';no.onclick=()=>location.replace('index.html#arkada')}else no.onclick=home;
  yes.onclick=()=>{close();run()};
  document.body.append(box);yes.focus({preventScroll:true});
 }
 
 function finish(n,amount=0){
  const progress=current();
  if(progress.stage!==n)return;
  const data=read(),p=data.profiles.find(q=>q.id===id);
  if(!p)return home();
  const paid=p.ruzyneRewards ||= {};
  const bonus=Math.max(0,amount-(paid[n]||0));
  paid[n]=(paid[n]||0)+bonus;p.cigs=(p.cigs||0)+bonus;
  localStorage.setItem(key,JSON.stringify(data));
  save({stage:n+1,total:(progress.total||0)+bonus,bonus});
  if(n<3)next(n+1);
 }
 addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(console.warn);
 return {slate,sound,muted:!!db.muted,story,save,current,home,next,finish,id,profile:db.profiles.find(p=>p.id===id)};
})();
