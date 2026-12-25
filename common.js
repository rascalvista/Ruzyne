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
 const next=n=>location.replace('index.html#'+n);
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
  next(n+1);
 }
 addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(console.warn);
 return {story,save,current,home,next,finish,id,profile:db.profiles.find(p=>p.id===id)};
})();
