/* Clarke demo data, shared by the iPad sign-in page and the portal.
   Everything here is made up and is saved in this browser only. */
(()=>{
const PK='clarke-portal-demo',SK='clarke-signin-demo';
let store={};const clone=o=>JSON.parse(JSON.stringify(o));
/* ---------- the sample children, educators and sign-ins ---------- */
const F=['Emma','Liam','Ava','Noah','Olivia','Lucas','Mia','Ethan','Sophia','Jack','Chloe','Leo','Zoe','Owen','Lily','Mason','Aria','Logan','Nora','Elijah','Ella','James','Ruby','Henry','Isla','Theo','Hazel','Ryan','Maya','Adam','Layla','Kai','Sara','Eli','Ivy','Sam','Anna','Ben'];
const L=['Nguyen','Patel','Thompson','Kim','Singh','Martin','Chen','Brown','Lee','Wilson','Garcia','Ahmed','Tran','Park','Wong','Lopez','Silva','Clark','Shah','Novak','Rossi','Ito','Hall','King','Nguyen','Young','Reid','Fox','Khan','Diaz','Gill','Lam','Ross','Bell','Cho','Hart','Bauer','Dunn'];
for(let i=0;i<38;i++)store['children/k'+i]={first:F[i],last:L[i],room:i<12?1:i<24?2:3,fam:String(5100+i*7),active:true};
store['children/k2'].fam='1222';store['children/k24'].fam=store['children/k0'].fam;/* Emma and Isla are sisters */
const S=[['Priya Sharma','ECE-IT',1,'7:30-16:30','1222'],['Maria Lopez','ECE',1,'8:00-17:00','3691'],['Emily Wong','ECE',1,'8:30-17:30','1470'],['Hannah Park','ECE-IT',2,'7:30-16:30','7531'],['Grace Liu','ECE',2,'8:00-17:00','8642'],['Sofia Rossi','ECE',2,'8:30-17:30','9513'],['Leila Hosseini','ECE',3,'7:30-16:30','3579'],['Julia Novak','ECE',3,'8:30-17:30','4400']];
S.forEach((x,i)=>store['staff/s'+i]={name:x[0],role:x[1],shift:x[3],room:x[2],pin:x[4],temp:false,active:true,rate:[22,20,20,22,20,20,20,20][i]});
store['settings/main']={pin:'1222',lunch:60};
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const TI=[[7,32],[7,45],[7,52],[8,5],[8,12],[8,20],[8,31],[8,40],[8,47],[9,3],[7,38],[8,15],[8,26],[7,58],[9,10],[8,2]],TO=[[17,30],[17,25],[17,15],[17,1],[16,30],[17,22],[16,45],[17,28],[16,10],[17,18],[17,5],[16,55],[17,12],[17,29],[16,38],[17,8]];
const SH=[[7,24,16,34],[7,53,17,6],[8,26,17,37],[7,22,16,38],[7,56,17,3],[8,24,17,35],[7,25,16,33],[8,27,17,39]];const absent=[3,8,15,21,28,34];
function mk(off,full){const d=new Date();d.setDate(d.getDate()-off);const now=new Date();const at=(h,m)=>{const t=new Date(d);t.setHours(h,m,0,0);return t.toISOString()};const ok=iso=>full||new Date(iso)<=now;
  const kids={},staff={};let j=0;
  for(let i=0;i<38;i++){if(absent.includes(i))continue;if(!full&&[5,11,14,19,26,33,36,37].includes(i))continue;const a=TI[j%16],b=TO[(j*7)%16];j++;const r={name:F[i]+' '+L[i],room:i<12?1:i<24?2:3,in:at(...a)};if(!ok(r.in))continue;if(full)r.out=at(...b);kids['k'+i]=r}
  const note=(k,n,o)=>{if(kids[k]){kids[k].note=n;if(o)kids[k].noteOut=o}};
  note('k0','Grandma is picking up today');note('k9','Picking up early at 3:30 for a dentist appointment',full?'Away Friday':0);note('k2','Has a slight cough, please call if it gets worse');note('k12','Bottle in the bag, last fed at 7:00');note('k27','Dropping lunch off later today');note('k17','Dad is picking up today');
  if(full&&kids.k9)kids.k9.out=at(15,25);
  const by=(k,f,w,r)=>{if(kids[k]&&kids[k][f==='in'?'in':'out']){kids[k][f+'By']=w;kids[k][f+'Reason']=r}};
  by('k7','in','Priya Sharma','Parent forgot to sign in');by('k16','in','Hannah Park','Parent forgot to sign in');by('k30','in','Leila Hosseini','Parent forgot to sign in');
  if(full){by('k5','out','Maria Lopez','Parent forgot to sign out');by('k20','out','Grace Liu','Parent forgot to sign out');by('k32','out','Julia Novak','Parent forgot to sign out')}
  if(off===0)delete kids.k2;
  S.forEach((x,i)=>{const h=SH[i],v=((off*3+i*5)%5)-2;const r={name:x[0],role:x[1],shift:x[3],room:x[2],in:at(h[0],h[1]+v)};if(!ok(r.in))return;if(full)r.out=at(h[2],h[3]-v);staff['s'+i]=r});if(off===0)Object.keys(staff).forEach(k=>{if(staff[k].name==='Priya Sharma')delete staff[k]});
  store['days/'+key(d)]={date:key(d),kids,staff}}
mk(0,false);mk(1,true);mk(2,true);for(let o=3;o<=45;o++){const d=new Date();d.setDate(d.getDate()-o);if(d.getDay()%6)mk(o,true)}
{const T=new Date(),K=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');const Y=T.getFullYear();
 for(let i=0;i<38;i++){const c=store['children/k'+i];const age=c.room<3?1+(i%2):3+(i%2);const d=new Date(Y-age,(i*5)%12,1+(i*7)%27);c.bday=K(d)}
 const rel=(i,off,age)=>{const d=new Date(T);d.setDate(d.getDate()+off);d.setFullYear(d.getFullYear()-age);store['children/k'+i].bday=K(d)};rel(6,0,2);rel(10,9,2);rel(1,16,1);rel(20,5,2);rel(30,12,4);
 const wd=n=>{const d=new Date(T);let c=0;while(c<n){d.setDate(d.getDate()+1);if(d.getDay()%6)c++}return d};
 const put=(ds,kid,nid,by,text)=>{const a=ds[0],b=ds[ds.length-1];ds.forEach(x=>{const k='days/'+x;const doc=store[k]=store[k]||{date:x,kids:{},staff:{}};const kk=doc.kids[kid]=doc.kids[kid]||{name:store['children/'+kid].first+' '+store['children/'+kid].last,room:store['children/'+kid].room};kk.staffNotes=kk.staffNotes||{};kk.staffNotes[nid]={by,text,at:new Date().toISOString(),from:a,to:b,rep:''}})};
 const mon=wd(1);while(mon.getDay()!==1)mon.setDate(mon.getDate()+1);const wk=[];for(let i=0;i<5;i++){const d=new Date(mon);d.setDate(d.getDate()+i);wk.push(K(d))}
 put(wk,'k9','nv1','Priya Sharma','Away on vacation');put([K(wd(4))],'k2','nv2','Priya Sharma','Dentist appointment, arriving at 10:30');put([K(wd(8))],'k0','nv3','Admin','Grandma picking up');put([K(wd(3))],'k15','nv4','Hannah Park','Doctor appointment in the morning');
 {const byN=n=>Object.keys(store).find(k=>k.startsWith('children/')&&(store[k].first+' '+store[k].last)===n);const dd=(m,d)=>{const x=new Date(T.getFullYear(),T.getMonth()+m,d);return x};
  Object.keys(store).filter(k=>k.startsWith('children/')&&store[k].room<3).forEach(k=>{const c=store[k];if(!c.bday)return;const b=new Date(c.bday+'T12:00'),n3=new Date(b);n3.setFullYear(b.getFullYear()+3);if(n3-T>-864e5&&n3-T<200*864e5){b.setFullYear(b.getFullYear()+1);c.bday=K(b)}});
  const lu=byN('Lucas Martin');if(lu){const bx=dd(1,9);bx.setFullYear(bx.getFullYear()-3);store[lu].bday=K(bx);store[lu].moveOk=true;store[lu].moveDate=K(dd(1,1))}
  const lg=byN('Logan Clark');if(lg){Object.assign(store[lg],{first:'Lily',last:'Smith',room:1});const so=byN('Sophia Lee');if(so)store[so].room=2;Object.keys(store).filter(k=>k.startsWith('days/')).forEach(k=>{const d=store[k].kids||{};const li=lg.slice(9),si=so&&so.slice(9);if(d[li])Object.assign(d[li],{room:1,name:'Lily Smith'});if(si&&d[si])d[si].room=2});const bx=dd(3,2);bx.setFullYear(bx.getFullYear()-3);store[lg].bday=K(bx);store[lg].moveOk=false;store[lg].moveDate=''}};
 {const id=Object.keys(store).find(k=>k.startsWith('children/')&&store[k].first==='Chloe').slice(9);const d=new Date(T.getFullYear(),T.getMonth()+1,15);while(d.getDay()!==1)d.setDate(d.getDate()+1);const w=[];for(let i=0;i<5;i++){const x=new Date(d);x.setDate(x.getDate()+i);w.push(K(x))}put(w,id,'nv5','Priya Sharma','Away on vacation, back the following Monday')}
 {const id=Object.keys(store).find(k=>k.startsWith('children/')&&store[k].first==='Leo').slice(9);const d=new Date(T.getFullYear(),T.getMonth()+1,26);while(d.getDay()%6===0)d.setDate(d.getDate()+1);put([K(d)],id,'nv6','Admin','Photo day, please wear something nice')}}
{const K2=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');const T2=new Date();
 const inM=(m,dd)=>{const d=new Date(T2);d.setMonth(d.getMonth()+m);d.setDate(d.getDate()+(dd||0));return K2(d)};const ago=n=>{const d=new Date(T2);d.setDate(d.getDate()-n);return d.toISOString()};
 const PF=['Sarah','David','Amy','Jason','Mei','Ravi','Laura','Tom','Nadia','Chris','Hana','Omar'],GP=['Grandma','Grandpa','Auntie','Uncle'];
 Object.keys(store).filter(k=>k.startsWith('children/')).forEach((k,i)=>{const c=store[k];const ph=n=>'604-555-'+String(1000+((i*37+n*13)%9000)).padStart(4,'0');
  c.pickups=i%4===3?[]:[{name:PF[i%12]+' '+c.last,phone:ph(1)},{name:PF[(i+5)%12]+' '+c.last,phone:ph(2)}].concat(i%3===0?[{name:GP[i%4]+' '+['Rose','Peter','Joan','Frank'][i%4]+' '+c.last,phone:ph(3)}]:[]);
  c.docs={};if(![4,13,25].includes(i))c.docs.reg={name:'Registration Form.pdf',sample:true,title:'Registration Form',who:c.first+' '+c.last,at:ago(40+i)};if(![4,22,33].includes(i))c.docs.pol={name:'Daycare Policy.pdf',sample:true,title:'Daycare Policy (signed)',who:c.first+' '+c.last,at:ago(38+i)}});
 const al={k2:'Peanuts, tree nuts',k12:'Eggs',k20:'Dairy',k31:'Bee stings',k7:'Penicillin'};Object.entries(al).forEach(([id,t])=>{if(store['children/'+id])Object.assign(store['children/'+id],{allergy:true,allergyList:t})});
 const cr=(nm,t,exp)=>({name:t+'.pdf',sample:true,title:t,who:nm,at:ago(120),exp});
 Object.keys(store).filter(k=>k.startsWith('staff/')).forEach((k,i)=>{const p=store[k];p.creds={cert:cr(p.name,'Certification',inM(30+i)),fa:cr(p.name,'First Aid',inM(14+i*2)),crc:cr(p.name,'Criminal Record Check',inM(40+i))}});
 const sp=i=>store['staff/s'+i];sp(1).creds.fa.exp=inM(2,4);sp(4).creds.fa.exp=inM(0,-10);sp(6).creds.crc.exp=inM(5,-3);delete sp(7).creds.cert;}

/* one educator forgot to clock out, about a week ago */
{const d=new Date();d.setDate(d.getDate()-5);while(d.getDay()!==3)d.setDate(d.getDate()-1);const x=store['days/'+key(d)];if(x&&x.staff.s4)delete x.staff.s4.out}

/* today so far: some have gone home already, and one parent reported an absence */
{const now=new Date(),x=store['days/'+key(now)],at=(h,m)=>{const t=new Date(now);t.setHours(h,m,0,0);return t};
 Object.keys(x.kids).forEach((id,n)=>{const r=x.kids[id],t=id==='k9'?at(15,31):at(...TO[(n*7)%16]);if(r.in&&!r.out&&t<=now)r.out=t.toISOString()});
 Object.keys(x.staff).forEach(id=>{const h=SH[+id.slice(1)],t=at(h[2],h[3]);if(x.staff[id].in&&t<=now)x.staff[id].out=t.toISOString()});
 if(now.getDay()%6)x.kids.k3={name:'Noah Kim',room:1,staffNotes:{pq:{by:'Parent',text:'Home with a cold',at:at(6,50).toISOString(),from:key(now),to:key(now)}}}}

/* ---------- saved changes: only what someone really changed is kept, on top of the samples ---------- */
const base=clone(store),subs=[];
let ov={v:1,d:{}};
const readOv=()=>{try{const o=JSON.parse(localStorage.getItem(SK)||'null');if(o&&o.v===1)ov=o}catch(e){}};
const saveOv=()=>{try{localStorage.setItem(SK,JSON.stringify(ov));return true}catch(e){return false}};
const today=()=>key(new Date());
const isDay=p=>p.startsWith('days/');
const all=pre=>Object.keys(store).filter(k=>k.startsWith(pre+'/')).map(k=>({id:k.slice(pre.length+1),...store[k]}));
const kids=()=>all('children').filter(k=>k.active!==false).sort((a,b)=>(a.first+a.last).localeCompare(b.first+b.last));
const staff=()=>all('staff').filter(k=>k.active!==false).sort((a,b)=>a.name.localeCompare(b.name));
const easy=c=>/^(\d)\1{3}$/.test(c)||c==='1234';
const codeTaken=(c,ex)=>all('children').some(k=>k.active!==false&&String(k.fam||'')===c&&!(ex||[]).includes(k.id))||all('staff').some(x=>x.active!==false&&String(x.pin||'')===c&&!(ex||[]).includes(x.id));
const newCode=()=>{let c;do{c=String(Math.floor(1000+Math.random()*9000))}while(easy(c)||codeTaken(c));return c};
const codeCheck=(c,ex)=>!/^\d{4}$/.test(c)?'Codes are 4 numbers.':easy(c)?'That code is too easy to guess. Please choose another.':codeTaken(c,ex)?'That code is taken. Please choose a different one.':'';

function rebuild(){store=clone(base);
  Object.entries(ov.d).forEach(([p,d])=>{if(!isDay(p)){store[p]=clone(d);return}
    const x=store[p]=store[p]||{date:p.slice(5),kids:{},staff:{}};['kids','staff'].forEach(k=>{x[k]=x[k]||{};Object.entries(d[k]||{}).forEach(([id,r])=>{x[k][id]=Object.assign({},x[k][id],clone(r))})})});
  let P=null;try{P=JSON.parse(localStorage.getItem(PK)||'null')}catch(e){}sync(P,false)}

/* the director's Families list is the one list of children; the iPad follows it */
function sync(P,make){if(!P||!P.fam)return;const T=today();let ch=false;
  P.fam.forEach(f=>{const id=f.childId,p='children/'+id;let c=store[p];
    const first=f.childFirst||f.child.split(' ')[0],last=f.child.slice(first.length).trim(),active=!f.removed&&!(f.lastDay&&f.lastDay<T)&&!(f.start&&f.start>T);
    if(!c){c=store[p]={first,last,room:f.room,fam:'',active,pickups:[],docs:{}}}
    Object.assign(c,{first,last,room:f.room,active,moveOk:!!f.moveOk,moveDate:f.moveDate||''});if(f.bday)c.bday=f.bday;
    if(make&&!c.fam&&!f.removed){const mails=[f.email,f.email2].filter(Boolean),s=P.fam.find(x=>x!==f&&!x.removed&&(mails.includes(x.email)||(x.email2&&mails.includes(x.email2)))&&(store['children/'+x.childId]||{}).fam);c.fam=s?store['children/'+s.childId].fam:newCode();ov.d[p]=clone(c);ch=true}});
  /* absences parents report show on the room page for each day */
  (P.abs||[]).forEach(a=>{const c=store['children/'+a.childId];if(!c)return;(a.days||[]).forEach(x=>{const r=rec(x,'kids',a.childId);r.staffNotes=Object.assign({},r.staffNotes,{['pa'+a.id]:{by:'Parent',text:a.reason||'Away',at:a.at,from:a.days[0],to:a.days[a.days.length-1]}})})});
  if(ch)saveOv()}
function rec(d,kind,id){const x=store['days/'+d]=store['days/'+d]||{date:d,kids:{},staff:{}};x[kind]=x[kind]||{};if(!x[kind][id]){const c=kind==='kids'?store['children/'+id]:store['staff/'+id];x[kind][id]=c?(kind==='kids'?{name:c.first+' '+c.last,room:c.room}:{name:c.name,role:c.role||'',room:+c.room||0,shift:shiftFor(c,d)}):{}}return x[kind][id]}
const tell=()=>subs.forEach(f=>f());

/* write one child or educator, or their record for one day. null clears a field */
function setDoc(p,patch){const c=store[p]=store[p]||{};Object.assign(c,clone(patch));ov.d[p]=clone(c);const ok=saveOv();tell();return ok}
function setRec(d,kind,id,patch){const r=rec(d,kind,id);Object.assign(r,clone(patch));const p='days/'+d,o=ov.d[p]=ov.d[p]||{};o[kind]=o[kind]||{};o[kind][id]=clone(r);const ok=saveOv();tell();return ok}
const day=d=>store['days/'+d]||{date:d,kids:{},staff:{}};
/* coming in again after going home keeps the earlier visit */
const again=a=>a.in&&a.out?{out:null,inBy:null,outBy:null,editedIn:false,editedOut:false,prev:[...(a.prev||[]),{in:a.in,out:a.out}]}:{};

/* ---------- notes ---------- */
const WK=k=>{const w=new Date(k+'T12:00').getDay();return w===0||w===6};
const addD=(k,n)=>{const d=new Date(k+'T12:00');d.setDate(d.getDate()+n);return key(d)};
const noteDays=(a,b)=>{const o=[];for(let d=a;d<=b&&o.length<140;d=addD(d,1))if(!WK(d))o.push(d);return o.length?o:[a]};
function addNote(id,by,text,from,to){const ds=noteDays(from,to<from?from:to),nid='n'+Date.now(),at=new Date().toISOString();let ok=true;ds.forEach(d=>{const r=rec(d,'kids',id);ok=setRec(d,'kids',id,{staffNotes:Object.assign({},r.staffNotes,{[nid]:{by,text,at,from:ds[0],to:ds[ds.length-1]}})})&&ok});return ok}
function delNote(id,nid){Object.keys(store).filter(isDay).forEach(p=>{const r=(store[p].kids||{})[id];if(r&&r.staffNotes&&r.staffNotes[nid]){const n=Object.assign({},r.staffNotes);delete n[nid];setRec(p.slice(5),'kids',id,{staffNotes:n})}})}
/* everything written about a child on one day */
const isAdm=b=>b==='Admin';
function notesOf(r){if(!r)return[];const o=[];if(r.note)o.push({k:'in',l:'Drop-off note',t:r.note});
  Object.entries(r.staffNotes||{}).sort((a,b)=>a[1].at<b[1].at?-1:1).forEach(([nid,n])=>o.push({k:'n',nid,by:n.by,l:n.by==='Parent'?'Absence reported by parent':isAdm(n.by)?'Note from the director':'Note by '+n.by,t:n.text,from:n.from,to:n.to}));
  if(r.noteOut)o.push({k:'out',l:'Pick-up note',t:r.noteOut});return o}
const away=r=>!!r&&!r.in&&Object.values(r.staffNotes||{}).some(n=>n.by==='Parent'||/^away\b/i.test(n.text));
function upcoming(from,to){const m={};Object.keys(store).filter(p=>isDay(p)&&p.slice(5)>=from&&p.slice(5)<=to).forEach(p=>Object.entries(store[p].kids||{}).forEach(([kid,r])=>Object.entries(r.staffNotes||{}).forEach(([nid,n])=>{const k=kid+'|'+nid;m[k]=m[k]||{kid,nid,by:n.by,text:n.text,from:n.from||p.slice(5),to:n.to||p.slice(5)}})));
  return Object.values(m).filter(n=>(store['children/'+n.kid]||{}).active!==false).sort((a,b)=>a.from<b.from?-1:a.from>b.from?1:0)}
function birthday(c,d){if(!c||!c.bday||c.bday.slice(5)!==d.slice(5))return 0;return +d.slice(0,4)-+c.bday.slice(0,4)}

/* ---------- shifts and hours ---------- */
const SHIFTS=['7:30-16:30','8:00-17:00','8:30-17:30'];
const shf=v=>{if(!v)return '';const f=t=>{let[h,m]=t.split(':').map(Number);const ap=h>=12?' PM':' AM';h=h>12?h-12:h;return h+':'+String(m).padStart(2,'0')+ap};const[a,b]=v.split('-');return f(a)+' – '+f(b)};
const shS=v=>{if(!v)return 9999;const[h,m]=v.split('-')[0].split(':').map(Number);return h*60+m};
function shiftFor(p,d){if(!p)return '';const ym=(d||today()).slice(0,7),m=p.shifts||{};if(m[ym])return m[ym];const ks=Object.keys(m).filter(k=>k<ym).sort();return ks.length?m[ks[ks.length-1]]:(p.shift||'')}
const lunch=()=>(store['settings/main']||{}).lunch??60;
const mins=(a,b)=>a&&b?Math.max(0,Math.round((new Date(b)-new Date(a))/60000)):0;
const visits=r=>[...(r.prev||[]),r];
/* time at the centre, less lunch on a shift of 5 hours or more */
const worked=r=>{let m=visits(r).reduce((s,v)=>s+mins(v.in,v.out),0);return m>=300?m-lunch():m};
/* paid time: only the scheduled shift counts, less lunch */
function paidMin(r,d,id){if(!r||!r.in)return 0;const sh=r.shift||shiftFor(store['staff/'+id],d),toM=v=>{const[h,m]=v.split(':').map(Number);return h*60+m};let m=0;
  visits(r).forEach(v=>{if(!v.in||!v.out)return;let a=new Date(v.in),b=new Date(v.out);if(sh&&sh.includes('-')){const at=t=>{const x=new Date(d+'T00:00');x.setMinutes(toM(t));return x},[s,e]=sh.split('-'),A=at(s),B=at(e);if(a<A)a=A;if(b>B)b=B}m+=Math.max(0,Math.round((b-a)/60000))});
  if(m>=300)m-=lunch();return Math.max(0,m)}
/* undefined means there is no sign-in record for that day at all */
function paidHours(id,d){const x=store['days/'+d];if(!x||!Object.keys(x.staff||{}).length)return undefined;return Math.round(paidMin(x.staff[id],d,id)/60*100)/100}

/* ---------- files ---------- */
const KDOCS=[['reg','Registration Form'],['pol','Daycare Policy']],SDOCS=[['cert','Certification'],['fa','First Aid'],['crc','Criminal Record Check']];
const hasFile=f=>!!(f&&(f.data||f.sample));
const fYr=x=>new Date(x+'T12:00').toLocaleDateString('en-CA',{month:'short',day:'numeric',year:'numeric'});
/* warnings start 6 months ahead */
function expState(e){const T=today();if(!e)return '';if(e<T)return 'exp';const l=new Date(T+'T12:00');l.setMonth(l.getMonth()+6);return e<=key(l)?'soon':'ok'}
function docIssues(p){const c=(p&&p.creds)||{};return SDOCS.map(([id,lab])=>{const x=c[id];if(!hasFile(x))return{id,lab,s:'miss',t:lab+' missing'};const s=expState(x.exp);return s==='exp'?{id,lab,s,t:lab+' expired '+fYr(x.exp)}:s==='soon'?{id,lab,s,t:lab+' expires '+fYr(x.exp)}:null}).filter(Boolean)}
function samplePdf(f){const clean=s=>String(s||'').replace(/[^\x20-\x7e]/g,'').replace(/[()\\]/g,'');const lines=[f.title||'Document',f.who||'','Sample file for the Clarke demo. Not a real document.'];
  const tx=lines.map((l,i)=>`BT /F1 ${i?14:24} Tf 72 ${720-i*34} Td (${clean(l)}) Tj ET`).join('\n');
  const objs=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',`<< /Length ${tx.length} >>\nstream\n${tx}\nendstream`];
  let s='%PDF-1.4\n';const off=[];objs.forEach((o,i)=>{off.push(s.length);s+=`${i+1} 0 obj\n${o}\nendobj\n`});const x=s.length;
  s+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`+off.map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${objs.length+1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`;
  return new Blob([s],{type:'application/pdf'})}
function openFile(f){let b=null;if(f&&f.sample)b=samplePdf(f);else{const m=/^data:([^;,]*)(;base64)?,(.*)$/.exec((f&&f.data)||'');if(m){if(!m[2])b=new Blob([decodeURIComponent(m[3])],{type:m[1]});else{const t=atob(m[3]),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);b=new Blob([u],{type:m[1]||'application/octet-stream'})}}}
  if(!b)return false;const u=URL.createObjectURL(b),w=window.open(u,'_blank');if(!w){const a=document.createElement('a');a.href=u;a.download=(f&&f.name)||'file';document.body.appendChild(a);a.click();a.remove()}setTimeout(()=>URL.revokeObjectURL(u),120000);return true}
function pickFile(cb,err){const i=document.createElement('input');i.type='file';i.accept='.pdf,image/*,.doc,.docx';i.style.display='none';document.body.appendChild(i);
  i.onchange=()=>{const f=i.files[0];i.remove();if(!f)return;if(f.size>2e6){err('That file is too big for the demo. Please choose one under 2 MB.');return}const r=new FileReader();r.onload=()=>cb({name:f.name,type:f.type,data:r.result,at:new Date().toISOString()});r.readAsDataURL(f)};i.click()}

readOv();rebuild();
addEventListener('storage',e=>{if(e.key===SK||e.key===PK||e.key===null){if(e.key===null)ov={v:1,d:{}};readOv();rebuild();tell()}});
window.CLK={kids,staff,child:id=>store['children/'+id],person:id=>store['staff/'+id],settings:()=>store['settings/main'],day,rec,setDoc,setRec,again,sync:P=>sync(P,true),on:f=>subs.push(f),
  codeCheck,newCode,addNote,delNote,notesOf,away,upcoming,birthday,SHIFTS,shf,shS,shiftFor,worked,paidMin,paidHours,visits,mins,lunch,KDOCS,SDOCS,hasFile,fYr,expState,docIssues,openFile,pickFile,
  firstDay:()=>Object.keys(store).filter(isDay).sort()[0].slice(5)};
})();
