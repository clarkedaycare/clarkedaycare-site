/* Clarke demo data, shared by the iPad sign-in page and the portal.
   Everything here is made up and is saved in this browser only. */
(()=>{
const PK='clarke-portal-demo',SK='clarke-signin-demo';
let store={};const clone=o=>JSON.parse(JSON.stringify(o));
/* ---------- when the centre is open: BC holidays, and the closures and events set in the portal ---------- */
const keyOf=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
let PC={};const readP=()=>{try{return JSON.parse(localStorage.getItem(PK)||'null')}catch(e){return null}};PC=readP()||{};
const statHols=(()=>{const key=keyOf;const HC={};
function statHols(y){if(HC[y])return HC[y];const nth=(m,wd,n)=>{let d=new Date(y,m-1,1);while(d.getDay()!==wd)d.setDate(d.getDate()+1);d.setDate(d.getDate()+7*(n-1));return key(d)};
  const vic=(()=>{let d=new Date(y,4,24);while(d.getDay()!==1)d.setDate(d.getDate()-1);return key(d)})();
  const gf=(()=>{const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;const t=new Date(y,mo-1,da);t.setDate(t.getDate()-2);return key(t)})();
  return HC[y]={[y+'-01-01']:"New Year's Day",[nth(2,1,3)]:'Family Day',[gf]:'Good Friday',[vic]:'Victoria Day',[y+'-07-01']:'Canada Day',[nth(8,1,1)]:'B.C. Day',[nth(9,1,1)]:'Labour Day',[y+'-09-30']:'Truth and Reconciliation Day',[nth(10,1,2)]:'Thanksgiving',[y+'-11-11']:'Remembrance Day',[y+'-12-25']:'Christmas Day'}}return statHols})();
const closures=()=>{if(PC.closures)return PC.closures;const y=new Date().getFullYear();return[{id:'c1',name:'Winter break',from:y+'-12-24',to:(y+1)+'-01-01'},{id:'c2',name:'Summer break',from:(y+1)+'-08-23',to:(y+1)+'-08-27'}]};
const holName=d=>statHols(+d.slice(0,4))[d]||'',brk=d=>closures().find(c=>c.from<=d&&d<=c.to),wkend=d=>{const w=new Date(d+'T12:00').getDay();return w===0||w===6};
const open=d=>!wkend(d)&&!holName(d)&&!brk(d);
const sampleEvents=()=>{const T=keyOf(new Date());const Y=+T.slice(0,4)-(+T.slice(5,7)<7?1:0),D=Y+'-12-',J=(Y+1)+'-01-';
  const events=[{id:'e1',date:D+'18',title:'Pyjama Day',details:'Wear your cosiest PJs',to:'all'},{id:'e2',date:D+'21',title:'Santa pictures',details:'Photos with Santa in the morning',to:'all'},{id:'e3',date:D+'24',title:'Winter break begins',details:'Centre closed',to:'all'},{id:'e4',date:J+'04',title:'Back to Clarke',details:'The centre reopens at 7:30 a.m.',to:'all'},{id:'e5',date:J+'12',title:'Picture day',details:'Class and individual photos',to:'all'},{id:'e6',date:J+'22',title:'Cookie day',details:'Decorating cookies together',to:'all'}];[['01-15','Crazy hair day','Come with your silliest hairdo'],['01-27','Family Literacy Day','Bring a favourite book to share'],['02-02','Groundhog Day','Shadow games and crafts'],['02-05','Lunar New Year celebration','Lanterns, music and red envelopes'],['02-12',"Valentine's party",'Making and sharing cards with friends'],['02-19','Teddy bear picnic','Bring a favourite stuffed friend'],['02-24','Pink Shirt Day','Wear pink for kindness']].forEach(([d,title,details],i)=>events.push({id:'ex'+i,date:(Y+1)+'-'+d,title,details,to:d==='01-27'?'1,2':d==='02-19'?1:'all'}));events.forEach(e=>{if(e.id==='e6')e.to=3});return events.filter(e=>e.id!=='e3')};
/* ---------- the sample children, educators and sign-ins ---------- */
const F=['Emma','Liam','Ava','Noah','Olivia','Lucas','Mia','Ethan','Sophia','Jack','Chloe','Leo','Zoe','Owen','Lily','Mason','Aria','Logan','Nora','Elijah','Ella','James','Ruby','Henry','Isla','Theo','Hazel','Ryan','Maya','Adam','Layla','Kai','Sara','Eli','Ivy','Sam','Anna','Ben'];
const L=['Nguyen','Patel','Thompson','Kim','Singh','Martin','Chen','Brown','Lee','Wilson','Garcia','Ahmed','Tran','Park','Wong','Lopez','Silva','Clark','Shah','Novak','Rossi','Ito','Hall','King','Nguyen','Young','Reid','Fox','Khan','Diaz','Gill','Lam','Ross','Bell','Cho','Hart','Bauer','Dunn'];
for(let i=0;i<38;i++)store['children/k'+i]={first:F[i],last:L[i],room:i<12?1:i<24?2:3,fam:String(5100+i*7),active:true};
store['children/k2'].fam='1222';store['children/k24'].fam=store['children/k0'].fam;/* Emma and Isla are sisters */
const S=[['Priya Sharma','ECE-IT',1,'7:30-16:30','1222'],['Maria Lopez','ECE',1,'8:00-17:00','3691'],['Emily Wong','ECE',1,'8:30-17:30','1470'],['Hannah Park','ECE-IT',2,'7:30-16:30','7531'],['Grace Liu','ECE',2,'8:00-17:00','8642'],['Sofia Rossi','ECE',2,'8:30-17:30','9513'],['Leila Hosseini','ECE',3,'7:30-16:30','3579'],['Julia Novak','ECE',3,'8:30-17:30','4400']];
S.forEach((x,i)=>store['staff/s'+i]={name:x[0],role:x[1],shift:x[3],room:x[2],pin:x[4],temp:false,active:true,email:x[0].toLowerCase().replace(' ','.')+'@example.com',rate:[22,20,20,22,20,20,20,20][i]});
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
 const wd=n=>{const d=new Date(T);let c=0;while(c<n){d.setDate(d.getDate()+1);if(open(K(d)))c++}return d};
 const put=(ds,kid,nid,by,text)=>{ds=ds.filter(open);if(!ds.length)return;const a=ds[0],b=ds[ds.length-1];ds.forEach(x=>{const k='days/'+x;const doc=store[k]=store[k]||{date:x,kids:{},staff:{}};const kk=doc.kids[kid]=doc.kids[kid]||{name:store['children/'+kid].first+' '+store['children/'+kid].last,room:store['children/'+kid].room};kk.staffNotes=kk.staffNotes||{};kk.staffNotes[nid]={by,text,at:new Date().toISOString(),from:a,to:b,rep:''}})};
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

/* a sample swap: Maria opens for Priya on a Friday soon */
{const d=new Date();d.setDate(d.getDate()+2);let i=0;while((d.getDay()!==5||!open(key(d)))&&i++<60)d.setDate(d.getDate()+1);store['staff/s0'].dayS={[key(d)]:{s:'8:30-17:30'}};store['staff/s1'].dayS={[key(d)]:{s:'7:30-16:30'}}}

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
  Object.entries(ov.d).forEach(([p,d])=>{if(!isDay(p)){store[p]=clone(d);if(p.startsWith('staff/')&&d.email===undefined&&(base[p]||{}).email)store[p].email=base[p].email;return}
    const x=store[p]=store[p]||{date:p.slice(5),kids:{},staff:{}};['kids','staff'].forEach(k=>{x[k]=x[k]||{};Object.entries(d[k]||{}).forEach(([id,r])=>{x[k][id]=Object.assign({},x[k][id],clone(r))})})});
  sync(readP(),false)}

/* the director's Families list is the one list of children; the iPad follows it */
function sync(P,make){if(!P||!P.fam)return;PC={closures:P.closures||PC.closures,events:P.events,off:P.off,enr:P.enr,fam:P.fam.filter(f=>f.start&&!f.removed).map(f=>({id:f.id,child:f.child,childFirst:f.childFirst||f.child.split(' ')[0],room:f.room,start:f.start}))};const T=today();let ch=false;
  /* start from no parent absences, so one that was cancelled is gone everywhere */
  const strip=o=>Object.values(o||{}).forEach(r=>{if(r&&r.staffNotes)Object.keys(r.staffNotes).forEach(n=>{if(n.startsWith('pa'))delete r.staffNotes[n]})});
  Object.keys(store).filter(isDay).forEach(p=>strip(store[p].kids));Object.keys(ov.d).filter(isDay).forEach(p=>strip(ov.d[p].kids));
  P.fam.forEach(f=>{const id=f.childId,p='children/'+id;let c=store[p];
    const first=f.childFirst||f.child.split(' ')[0],last=f.child.slice(first.length).trim(),active=!f.removed&&!(f.lastDay&&f.lastDay<T)&&!(f.start&&f.start>T);
    if(!c){c=store[p]={first,last,room:f.room,fam:'',active,pickups:[],docs:{}}}
    Object.assign(c,{first,last,room:f.room,active,moveOk:!!f.moveOk,moveDate:f.moveDate||'',parents:[[f.parent,f.phone],[f.parent2,f.phone2]].filter(x=>x[0]).map(([name,phone])=>({name,phone:phone||''}))});if(f.bday)c.bday=f.bday;
    if(make&&!c.fam&&!f.removed){const mails=[f.email,f.email2].filter(Boolean),s=P.fam.find(x=>x!==f&&!x.removed&&(mails.includes(x.email)||(x.email2&&mails.includes(x.email2)))&&(store['children/'+x.childId]||{}).fam);c.fam=s?store['children/'+s.childId].fam:newCode();ov.d[p]=clone(c);ch=true}});
  P.fam.forEach(f=>{if(!f.removed&&!f.start)return;Object.keys(store).filter(isDay).forEach(p=>{const d=p.slice(5),K=store[p].kids||{};if(K[f.childId]&&(f.removed?d>=T:d<f.start)&&!(((ov.d[p]||{}).kids||{})[f.childId]))delete K[f.childId]})});
  /* absences parents report show on the room page for each day */
  (P.abs||[]).forEach(a=>{const c=store['children/'+a.childId];if(!c)return;(a.days||[]).forEach(x=>{const r=rec(x,'kids',a.childId);r.staffNotes=Object.assign({},r.staffNotes,{['pa'+a.id]:{by:'Parent',text:a.reason||'Away',at:a.at,from:a.days[0],to:a.days[a.days.length-1]}})})});
  if(ch)saveOv()}
function rec(d,kind,id){const x=store['days/'+d]=store['days/'+d]||{date:d,kids:{},staff:{}};x[kind]=x[kind]||{};if(!x[kind][id]){const c=kind==='kids'?store['children/'+id]:store['staff/'+id];x[kind][id]=c?(kind==='kids'?{name:c.first+' '+c.last,room:c.room}:{name:c.name,role:c.role||'',room:roomFor(c,d),shift:shiftFor(c,d)}):{}}return x[kind][id]}
const tell=()=>subs.forEach(f=>f());

/* write one child or educator, or their record for one day. null clears a field */
function setDoc(p,patch){const c=store[p]=store[p]||{};Object.assign(c,clone(patch));ov.d[p]=clone(c);const ok=saveOv();tell();return ok}
function setRec(d,kind,id,patch){const r=rec(d,kind,id);Object.assign(r,clone(patch));const p='days/'+d,o=ov.d[p]=ov.d[p]||{};o[kind]=o[kind]||{};o[kind][id]=clone(r);const ok=saveOv();tell();return ok}
const day=d=>store['days/'+d]||{date:d,kids:{},staff:{}};
/* coming in again after going home keeps the earlier visit */
const again=a=>a.in&&a.out?{out:null,inBy:null,outBy:null,editedIn:false,editedOut:false,prev:[...(a.prev||[]),{in:a.in,out:a.out}]}:{};

/* ---------- notes ---------- */
const addD=(k,n)=>{const d=new Date(k+'T12:00');d.setDate(d.getDate()+n);return key(d)};
const nextOpen=d=>{let i=0;while(!open(d)&&i++<120)d=addD(d,1);return d};
const noteDays=(a,b)=>{const o=[];for(let d=a;d<=b&&o.length<140;d=addD(d,1))if(open(d))o.push(d);if(!o.length)o.push(nextOpen(a));return o};
function addNote(id,by,text,from,to){const ds=noteDays(from,to<from?from:to),nid='n'+Date.now(),at=new Date().toISOString();let ok=true;ds.forEach(d=>{const r=rec(d,'kids',id);ok=setRec(d,'kids',id,{staffNotes:Object.assign({},r.staffNotes,{[nid]:{by,text,at,from:ds[0],to:ds[ds.length-1]}})})&&ok});return ok}
function delNote(id,nid){Object.keys(store).filter(isDay).forEach(p=>{const r=(store[p].kids||{})[id];if(r&&r.staffNotes&&r.staffNotes[nid]){const n=Object.assign({},r.staffNotes);delete n[nid];setRec(p.slice(5),'kids',id,{staffNotes:n})}})}
/* everything written about a child on one day */
const isAdm=b=>b==='Admin';
function notesOf(r){if(!r)return[];const o=[];if(r.note)o.push({k:'in',l:'Drop-off',t:r.note});
  Object.entries(r.staffNotes||{}).sort((a,b)=>a[1].at<b[1].at?-1:1).forEach(([nid,n])=>o.push({k:'n',nid,by:n.by,l:n.by==='Parent'||/^away\b/i.test(n.text)?'Away':isAdm(n.by)?'Note from Fara':'Note by '+n.by,t:n.text,from:n.from,to:n.to}));
  if(r.noteOut)o.push({k:'out',l:'Pick-up',t:r.noteOut});return o}
const away=r=>!!r&&!r.in&&Object.values(r.staffNotes||{}).some(n=>n.by==='Parent'||/^away\b/i.test(n.text));
function upcoming(from,to){const m={};Object.keys(store).filter(p=>isDay(p)&&p.slice(5)>=from&&p.slice(5)<=to).forEach(p=>Object.entries(store[p].kids||{}).forEach(([kid,r])=>Object.entries(r.staffNotes||{}).forEach(([nid,n])=>{const k=kid+'|'+nid;m[k]=m[k]||{kid,nid,by:n.by,text:n.text,at:n.at,from:n.from||p.slice(5),to:n.to||p.slice(5)}})));
  return Object.values(m).filter(n=>(store['children/'+n.kid]||{}).active!==false).sort((a,b)=>a.from<b.from?-1:a.from>b.from?1:0)}
/* what everyone should know on one day, each child once: notes from the iPad first, then birthdays, who is away and who is away next */
const LOW=new Set("we we're we’ll we'll home on at visiting family sick going in out doctor doctor's dentist vacation trip appointment not has he she they feeling travelling traveling staying with her his our my the a an for to back taking fever cold flu spring summer winter beach swimming skiing camping no had having picking dropping".split(' '));
const lowF=t=>{const w=(t.match(/^[A-Za-z’']+/)||[''])[0];return LOW.has(w.toLowerCase())?w[0].toLowerCase()+t.slice(1):null};
const join=(a,t)=>{t=String(t||'').replace(/^away\b[\s,.:]*/i,'').trim();if(!t)return a;const l=lowF(t);return l?a+', '+l:a+'. '+t[0].toUpperCase()+t.slice(1)};
const fS=k=>new Date(k+'T12:00').toLocaleDateString('en-CA',{month:'short',day:'numeric'}),wDay=k=>new Date(k+'T12:00').toLocaleDateString('en-CA',{weekday:'long'});
const isAway=n=>n.by==='Parent'||/^away\b/i.test(n.text);
function dayNotes(d,room){const T=today(),nx=nextOpen(addD(d,1)),D=day(d).kids||{},N=day(nx).kids||{},O=['bday','note','away','soon','move'],when=d===T?' today':d<T?' that day':' '+wDay(d);
  return kids().filter(k=>!room||+k.room===room).map(k=>{const L=[],r=D[k.id]||{},q=N[k.id]||{},add=(t,x)=>L.push({t,x}),b=birthday(k,d);
    if(b)add('bday',yrs(b)+(d===T?' old today':d<T?when:' on'+when));
    const aw=Object.values(r.staffNotes||{}).filter(isAway);if(aw.length&&!r.in){const n=aw.sort((x,y)=>(y.to||'')<(x.to||'')?-1:1)[0];add('away',join(n.to&&n.to>d?'Away until '+fS(n.to):'Away'+when,n.text))}
    else{const s=Object.values(q.staffNotes||{}).find(n=>isAway(n)&&(n.from||nx)>d);if(s)add('soon',join(nx===addD(d,1)&&d===T?'Away tomorrow':'Away from '+wDay(nx),s.text))}
    if(k.moveOk&&k.moveDate&&k.room!==3&&k.moveDate>=d&&k.moveDate<=addD(d,7))add('move','Moving to Preschool, Room 3'+(k.moveDate===d?when:' on '+fS(k.moveDate)));
    if(r.note)add('note',r.note);Object.values(r.staffNotes||{}).filter(n=>!isAway(n)).sort((x,y)=>x.at<y.at?-1:1).forEach(n=>add('note',n.text+(n.to&&n.to>d?' (until '+fS(n.to)+')':'')));if(r.noteOut)add('note','At pick-up: '+r.noteOut);
    L.sort((x,y)=>O.indexOf(x.t)-O.indexOf(y.t));return{id:k.id,name:k.first+' '+k.last,room:+k.room,L,o:L.length?O.indexOf(L[0].t):9}}).filter(x=>x.L.length).sort((a,b)=>a.o-b.o||a.room-b.room||a.name.localeCompare(b.name))}
/* birthdays in one month (YYYY-MM), with the age they turn */
const bdays=m=>kids().filter(k=>k.bday&&k.bday.slice(5,7)===m.slice(5,7)&&k.bday.slice(0,4)<m.slice(0,4)).map(k=>({k,d:m+'-'+k.bday.slice(8),n:+m.slice(0,4)-+k.bday.slice(0,4)})).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
const nextBday=k=>{if(!k||!k.bday)return null;const T=today();let y=+T.slice(0,4),md=k.bday.slice(5);if(y+'-'+md<T)y++;return{d:y+'-'+md,n:y-+k.bday.slice(0,4)}};
const yrs=n=>n+(n===1?' year':' years'),bdayText=k=>{const b=nextBday(k);return b&&b.n>0?`${yrs(b.n)} ${b.d===today()?'today':'on '+new Date(b.d+'T12:00').toLocaleDateString('en-CA',{month:'long',day:'numeric'})}`:''};
const ageText=k=>{if(!k||!k.bday)return'';const T=today();let m=(+T.slice(0,4)-+k.bday.slice(0,4))*12+ +T.slice(5,7)-+k.bday.slice(5,7);if(T.slice(8)<k.bday.slice(8))m--;return m<0?'':m<12?m+(m===1?' month':' months')+' old':Math.floor(m/12)+(m<24?' year':' years')+' old'};
/* who can pick up: parents first, then the people on the list */
const contacts=k=>{const P=(k.parents||[]),L=(k.pickups||[]).filter(p=>p.name),o=P.map(p=>({name:p.name,rel:'Parent',phone:p.phone||(L.find(x=>x.name===p.name)||{}).phone||''}));L.filter(p=>!P.some(x=>x.name===p.name)).forEach(p=>{const m=/^(Grandma|Grandpa|Nana|Auntie|Aunt|Uncle)\s+(.+)$/.exec(p.name);o.push(m?{name:m[2],rel:m[1],phone:p.phone}:{name:p.name,rel:'Authorized pickup',phone:p.phone})});return o};
/* the calendar staff see: closures and special days, never tours or enrolment */
const kGuess=t=>{t=(t||'').toLowerCase();return /party|celebrat|birthday|valentine|new year|santa|christmas|halloween|easter|diwali|graduation/.test(t)?'pa':/back to|picture|photo|meeting|deadline|due|reopen|interview|registration/.test(t)?'im':'ev'};
const evT=t=>(t||'').replace(/[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’]*/g,(x,i)=>i&&/^(a|an|and|the|for|to|of|in|on|at|by|or|with|per)$/.test(x)?x:x[0].toUpperCase()+x.slice(1));
/* tours, for staff: when, and which program. never the family's name. before the portal has been opened, the same two samples */
function tours(){const T=today(),P={inf:'Infant',tod:'Toddler',pk:'Preschool'},t12=t=>{const[h,m]=t.split(':').map(Number);return(h%12||12)+':'+String(m).padStart(2,'0')},nth=w=>{let d=T;while(!open(d)||new Date(d+'T12:00').getDay()!==w)d=addD(d,1);return d},
  pg=e=>{if(e.prog)return e.prog;if(!e.bday)return 'tod';const B=new Date(e.bday+'T12:00'),S=new Date((e.start&&e.start>T?e.start:T)+'T12:00'),m=(S.getFullYear()-B.getFullYear())*12+S.getMonth()-B.getMonth()-(S.getDate()<B.getDate()?1:0);return m<18?'inf':m<36?'tod':'pk'};
  return(PC.enr||[{stage:'inq',prog:'inf',tour:{date:nth(2),time:'10:00'}},{stage:'inq',prog:'tod',tour:{date:nth(5),time:'15:30'}}]).filter(e=>e.tour&&e.tour.date>=T&&e.tour.time&&!e.toured&&['inq','wait'].includes(e.stage)).map(e=>({d:e.tour.date,end:e.tour.date,at:e.tour.time,t:'Tour',n:'Tour '+t12(e.tour.time),x:t12(e.tour.time)+(+e.tour.time.slice(0,2)>=12?' p.m.':' a.m.')+', '+P[pg(e)],k:'to',to:pg(e)==='pk'?3:e.tour.room||'1,2'})).sort((a,b)=>a.d+a.at<b.d+b.at?-1:1)}
/* who an event is for: 'all', a room, or a few rooms ('1,2'). short for the calendar, in full for lists */
const roomsOf=t=>String(t||'').split(',').map(Number).filter(Boolean),
  progOf=(t,full)=>{const L=roomsOf(t),it=L.filter(r=>r<3),nm=a=>((a.length>1?'Rooms ':'Room ')+a.join(' & ')).replace(/ /g,'\u00a0');return !L.length?'':!full?nm(L):[it.length?'Infant & Toddler '+nm(it):'',L.includes(3)?'Preschool '+nm([3]):''].filter(Boolean).join(', ')};
/* a child's first day at Clarke: the first open day on or after their start date */
const startDay=f=>{let d=f.start,i=0;while(!open(d)&&i++<60)d=addD(d,1);return d};
/* first days, by date. a few on one day share one box */
function starts(L){const G={};L.filter(f=>f.start&&!f.removed).forEach(f=>{const d=startDay(f);(G[d]=G[d]||[]).push(f)});
  return Object.keys(G).sort().map(d=>{const F=G[d].sort((a,b)=>a.room-b.room||(a.child<b.child?-1:1)),R=[...new Set(F.map(f=>+f.room))],n=F.length,N=F.map(f=>f.childFirst),nm=n>5?N.slice(0,4).join(', ')+' and '+(n-4)+' more':N.join(', ').replace(/, ([^,]*)$/,' and $1');
    return{d,F,n,lab:n>1?n+' First Days':N[0]+"'s First Day",full:n>1?n+' First Days':F[0].child,x:n>1?nm:'First day at Clarke',to:R.length===3?'all':R.length===1?R[0]:R.join(',')}})}
/* before the portal has been opened, the same two samples it has */
const sampleStarts=()=>{const mon=n=>{let d=addD(today(),n);while(new Date(d+'T12:00').getDay()!==1||!open(d))d=addD(d,1);return d},a=mon(10);return[{childId:'k34',child:'Ivy Cho',childFirst:'Ivy',room:3,start:a},{childId:'k19',child:'Elijah Novak',childFirst:'Elijah',room:2,start:mon(Math.round((new Date(a+'T12:00')-new Date(today()+'T12:00'))/864e5)+1)}]};
const startEvs=r=>starts((PC.fam||sampleStarts()).filter(f=>!r||+f.room===+r)).map(g=>({d:g.d,end:g.d,k:'fd',t:g.full,n:g.lab,x:g.x,to:g.to}));
/* the calendar an educator sees: closures, tours, and the events for everyone or for their own room */
const calFor=r=>calEvents().filter(e=>{const L=roomsOf(e.to);return !r||e.k==='cl'||e.k==='to'||!L.length||L.includes(+r)}).concat(startEvs(r)).sort((a,b)=>a.d<b.d?-1:1);
function calEvents(){const y=+today().slice(0,4),o=[];[y-1,y,y+1].forEach(q=>Object.entries(statHols(q)).forEach(([d,n])=>o.push({d,end:d,t:n,k:'cl',stat:1})));closures().forEach(c=>o.push({d:c.from,end:c.to,t:evT(c.name),k:'cl'}));
  (PC.events||sampleEvents()).filter(e=>e.to!=='tour').forEach(e=>o.push({d:e.date,end:e.date,t:evT(e.title),x:e.details||'',to:e.to,k:['ev','im','pa'].includes(e.kind)?e.kind:kGuess(e.title)}));return o.concat(tours()).sort((a,b)=>a.d<b.d?-1:1)}
const shutOn=(e,d)=>e.d<=d&&d<=e.end&&(!!e.stat||(!wkend(d)&&!holName(d)));
function birthday(c,d){if(!c||!c.bday||c.bday.slice(5)!==d.slice(5))return 0;return +d.slice(0,4)-+c.bday.slice(0,4)}

/* ---------- shifts and hours ---------- */
const SHIFTS=['7:30-16:30','8:00-17:00','8:30-17:30'];
const shf=v=>{if(!v)return '';const f=t=>{let[h,m]=t.split(':').map(Number);const ap=h>=12?' PM':' AM';h=h>12?h-12:h;return h+':'+String(m).padStart(2,'0')+ap};const[a,b]=v.split('-');return f(a)+' – '+f(b)};
const shS=v=>{if(!v)return 9999;const[h,m]=v.split('-')[0].split(':').map(Number);return h*60+m};
/* a regular shift can start in a month (2027-02) or on a day (2027-02-08). dayS holds changes for a single day */
function regShift(p,d){d=d||today();const m=p.shifts||{},st=k=>k.length===7?k+'-01':k,ks=Object.keys(m).filter(k=>st(k)<=d).sort((a,b)=>st(a)<st(b)?-1:1);return ks.length?m[ks[ks.length-1]]:(p.shift||'')}
const dayS=(p,d)=>((p&&p.dayS)||{})[d||today()]||null;
const offWhy=(p,d)=>{d=d||today();const x=dayS(p,d);if(x&&x.off)return'off';const o=(PC.off||[]).find(o=>o.sid===p.id&&o.from<=d&&d<=o.to);return o?o.type:''};
function shiftFor(p,d){if(!p)return '';const x=dayS(p,d);return x&&x.s?x.s:regShift(p,d)}
const roomFor=(p,d)=>{const x=dayS(p,d);return +(x&&x.room||p.room)||0};
const shiftMin=v=>{if(!v)return 0;const[a,b]=v.split('-').map(t=>{const[h,m]=t.split(':').map(Number);return h*60+m});const m=Math.max(0,b-a);return m>=300?m-lunch():m};
/* fix the shift on sign-ins already recorded, so paid hours follow the change */
const reShift=(id,from,to)=>{const p=store['staff/'+id];Object.keys(store).filter(k=>isDay(k)&&k.slice(5)>=from&&k.slice(5)<=to&&((store[k].staff||{})[id]||{}).in).forEach(k=>{const d=k.slice(5);setRec(d,'staff',id,{shift:shiftFor(p,d)})})};
function setDayShift(id,d,x){const p=store['staff/'+id],m=Object.assign({},p.dayS);if(x)m[d]=x;else delete m[d];const ok=setDoc('staff/'+id,{dayS:m});reShift(id,d,d);return ok}
function setShiftFrom(id,d,v){const p=store['staff/'+id],st=k=>k.length===7?k+'-01':k,m={},q=Object.assign({},p.dayS);Object.entries(p.shifts||{}).forEach(([k,x])=>{if(st(k)<d)m[k]=x});m[d]=v;delete q[d];const ok=setDoc('staff/'+id,{shifts:m,dayS:q});reShift(id,d,today());return ok}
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
/* planned time on a day with no sign-ins yet */
const planHours=(id,d)=>{const p=store['staff/'+id];if(!p)return 8;const x=dayS(p,d);return x&&x.off?0:(shiftMin(shiftFor(p,d))||480)/60};
function paidHours(id,d){const x=store['days/'+d];if(!x||!Object.keys(x.staff||{}).length)return undefined;return Math.round(paidMin(x.staff[id],d,id)/60*100)/100}

/* ---------- files ---------- */
const KDOCS=[['reg','Registration Form'],['pol','Daycare Policy']],SDOCS=[['cert','Certification'],['fa','First Aid'],['crc','Criminal Record Check']];
const hasFile=f=>!!(f&&(f.data||f.sample));
const fYr=x=>new Date(x+'T12:00').toLocaleDateString('en-CA',{month:'short',day:'numeric',year:'numeric'});
/* warnings start 6 months ahead */
function expState(e){const T=today();if(!e)return '';if(e<T)return 'exp';const l=new Date(T+'T12:00');l.setMonth(l.getMonth()+6);return e<=key(l)?'soon':'ok'}
function docIssues(p){const c=(p&&p.creds)||{};return SDOCS.map(([id,lab])=>{const x=c[id];if(!hasFile(x))return{id,lab,s:'miss',t:lab+' missing'};const s=expState(x.exp);return s==='exp'?{id,lab,s,t:lab+' expired '+fYr(x.exp)}:s==='soon'?{id,lab,s,t:lab+' expires '+fYr(x.exp)}:null}).filter(Boolean)}
function samplePdf(f){const clean=s=>String(s||'').replace(/[^\x20-\x7e]/g,'').replace(/[()\\]/g,'');const lines=[f.title||'Document',f.who||''].concat(f.lines||[],'Sample file for the Clarke demo. Not a real document.');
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
/* the last hour of the day: whoever is on the last shift sees every child who hasn't been picked up, from all rooms */
const endM=x=>{const v=(shiftFor(x,today())||'').split('-')[1];if(!v)return 0;const[h,m]=v.split(':').map(Number);return h*60+m};
function lastShift(id){const T=today(),D=day(T),R=D.staff||{},on=staff().filter(x=>!offWhy(x,T)&&shiftFor(x,T)&&(!x.start||x.start<=T)&&!(R[x.id]||{}).out),p=on.find(x=>x.id===id);
  if(!p||!Object.values(D.kids||{}).some(k=>k&&k.in))return false;
  const inn=on.filter(x=>(R[x.id]||{}).in),last=Math.max(...(inn.length?inn:on).map(endM)),n=new Date();return endM(p)>=last&&n.getHours()*60+n.getMinutes()>=last-60}
const stillHere=()=>{const K=day(today()).kids||{};return kids().filter(k=>(K[k.id]||{}).in&&!K[k.id].out).sort((a,b)=>a.room-b.room)};
window.CLK={starts,startDay,sampleStarts,calFor,progOf,roomsOf,tours,lastShift,stillHere,kids,staff,child:id=>store['children/'+id],person:id=>store['staff/'+id],settings:()=>store['settings/main'],day,rec,setDoc,setRec,again,sync:P=>sync(P,true),on:f=>subs.push(f),
  codeCheck,newCode,addNote,delNote,notesOf,away,upcoming,birthday,SHIFTS,shf,shS,shiftFor,worked,paidMin,paidHours,visits,mins,lunch,regShift,dayS,offWhy,roomFor,shiftMin,setDayShift,setShiftFrom,planHours,dayNotes,bdays,nextBday,bdayText,yrs,ageText,contacts,calEvents,shutOn,open,nextOpen,addD,today,holName,brk,KDOCS,SDOCS,hasFile,fYr,expState,docIssues,openFile,pickFile,
  firstDay:()=>Object.keys(store).filter(isDay).sort()[0].slice(5)};
})();

/* ---------- the look both pages share: headings, note rows, tables and the month ---------- */
(()=>{
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const svg=(p,s,w)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${w||1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const CX='<rect x="4" y="5.500" width="16" height="15" rx="2.500"/><path d="M4 10.200h16M8.400 3.500v4M15.600 3.500v4m-5.400 6 3.600 3.600m0-3.600-3.600 3.600"/>',NT='<path d="M6 4.500h12A1.500 1.500 0 0 1 19.500 6v9l-4.500 4.500H6A1.500 1.500 0 0 1 4.500 18V6A1.500 1.500 0 0 1 6 4.500zM8 9h8M8 12.700h5M19.500 15H15v4.500"/>',MV='<path d="M4.500 12h14M13 6.500 18.500 12 13 17.500"/>';
const tile=t=>t==='bday'?'<span class="qt b"><img src="/img/bear-party.webp" alt=""></span>':t==='away'||t==='soon'?`<span class="qt a">${svg(CX,26)}</span>`:`<span class="qt n">${svg(t==='move'?MV:NT,26)}</span>`;
const mon=d=>new Date(d+'T12:00').toLocaleDateString('en-CA',{month:'short'}),long=d=>new Date(d+'T12:00').toLocaleDateString('en-CA',{weekday:'long'}),short=d=>new Date(d+'T12:00').toLocaleDateString('en-CA',{month:'short',day:'numeric'});
/* every date icon has the weekday on top. the month is in the heading or the words beside it */
const date=(d,c)=>wkDate(d,c);
const GO='<svg class="qgo" viewBox="0 0 10 16" width="9" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 2l6 6-6 6"/></svg>';
const CH=d=>`<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d<0?'M14.500 5.500 8 12l6.500 6.500':'M9.500 5.500 16 12l-6.500 6.500'}"/></svg>`;
const h2=(a,b,x)=>`<div class="qh"><h2>${a} <em>${b}</em></h2>${x||''}</div>`;
const CAKE='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20.500h16M5 20.500V13a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7.500M5 16c1.200 0 1.200 1 2.300 1s1.200-1 2.300-1 1.200 1 2.400 1 1.200-1 2.300-1 1.200 1 2.400 1 1.200-1 2.300-1M12 11V8.200M12 5.600c.9-.7.9-1.500 0-2.600-.9 1.100-.9 1.900 0 2.600z"/></svg>',ENV='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.500" y="5.500" width="17" height="13.500" rx="2.500"/><path d="M4.500 7.500 12 13l7.500-5.500"/></svg>';
const ln=l=>typeof l==='string'?`<small>${esc(l)}</small>`:`<small class="${l[0]}">${l[0]==='inv'?ENV:''}${esc(l[1])}</small>`;
/* a child's next birthday, on the right of a list */
const bd=k=>{const b=CLK.nextBday(k);return b&&b.n>0?{h:`<span class="qbd"><b>${CAKE}${esc(b.d===CLK.today()?'Today':short(b.d))}</b><small>${b.d===CLK.today()?CLK.yrs(b.n):'Turns '+b.n}</small></span>`}:''};
/* the same birthday in words, with the cake */
const bdt=k=>{const t=CLK.bdayText(k);return t?`<b class="bdt">${CAKE}<span>${esc(t)}</span></b>`:''};
/* one row: a tile, a name in bold, then quiet lines. it opens something when it has an attribute */
const item=(t,name,lines,o={})=>`<${o.at?`button type="button" ${o.at}`:'div'} class="qe">${t}<span class="qx"><b>${esc(name)}</b>${lines.filter(Boolean).map(ln).join('')}</span>${o.tag?`<span class="rmt">${esc(o.tag)}</span>`:''}${o.right?`<span class="qs">${esc(o.right)}</span>`:''}${o.at&&!o.noGo?GO:''}</${o.at?'button':'div'}>`;
const notes=(N,at)=>N.map(n=>item(tile(n.L[0].t),n.name,n.L.map(l=>l.x),{at:at?`${at}="${esc(n.id)}"`:'',noGo:1})).join('');
const box=(big,lines,rows)=>`<div class="qb"><div class="qbt"><span class="qok">${svg('<path d="M5 12.500 10 17 19 7"/>',28,3)}</span><span><b>${esc(big)}</b>${lines.filter(Boolean).map(l=>`<small>${esc(l)}</small>`).join('')}</span></div>${rows&&rows.length?`<div class="qbr">${rows.map(([a,b,c,at])=>{const t=at?'button type="button" '+at:'div';return `<${t}><span>${esc(a)}${c?`<small class="rmsub">${esc(c)}</small>`:''}</span><b>${esc(b)}</b>${at?svg('<path d="M9 5l7 7-7 7"/>',20,2.6):''}</${at?'button':'div'}>`}).join('')}</div>`:''}</div>`;
const tabs=(L,on,at,lab)=>`<div class="qtb" role="group" aria-label="${esc(lab||'View')}">${L.map(([k,t])=>`<button type="button" ${at}="${esc(k)}" aria-pressed="${String(on)===String(k)}">${esc(t)}</button>`).join('')}</div>`;
const head=(t,a,b)=>`<div class="qth"><b>${esc(t)}</b><span>${esc(a||'')}</span><span>${esc(b||'')}</span></div>`;
/* name, in and out */
const row=(at,name,lines,a,b,c)=>`<${at?`button type="button" ${at}`:'div'} class="qr"><span><b>${esc(name)}</b>${lines.filter(Boolean).map(ln).join('')}</span><span class="qv">${esc(a)}</span><span class="qv ${c||''}">${esc(b)}</span></${at?'button':'div'}>`;
/* a plain list line: name on the left, one thing on the right */
const line=(at,name,lines,r,rc)=>`<${at?`button type="button" ${at}`:'div'} class="ql${r&&r.h?' bd':''}"><span><b>${esc(name)}</b>${lines.filter(Boolean).map(ln).join('')}</span>${r&&r.h?r.h:r?`<span class="qv ${rc||''}">${esc(r)}</span>`:''}</${at?'button':'div'}>`;
const bar=(t,at,lo,hi,w,bear)=>`${bear?'<div class="qmbear"><img src="/img/bear-party.webp" alt=""></div>':''}<div class="qm"><button type="button" ${at}="-1" aria-label="Earlier ${w}" ${lo?'disabled':''}>${CH(-1)}</button><b>${t}</b><button type="button" ${at}="1" aria-label="Later ${w}" ${hi?'disabled':''}>${CH(1)}</button></div>`;
const monthName=m=>new Date(m+'-15T12:00').toLocaleDateString('en-CA',{month:'long',year:'numeric'}),monAdd=(m,n)=>{const d=new Date(m+'-15T12:00');d.setMonth(d.getMonth()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
const KO=['cl','fd','pa','im','ev','to'],KN={cl:'Closed',ev:'Event',to:'Tour'};
/* the same month with room for words: names sit under the dates and a break is one bar, like the portal's calendar */
/* a long word gets slightly smaller letters, so names are never split */
const fit=()=>document.querySelectorAll('.qnw i').forEach(i=>{i.style.fontSize='';if(!i.offsetWidth)return;const g=document.createRange();g.selectNodeContents(i);for(let z=parseFloat(getComputedStyle(i).fontSize);z>10.5&&g.getBoundingClientRect().right>i.getBoundingClientRect().right-5;)i.style.fontSize=(z-=.5)+'px'});
addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);
function named(m,E){requestAnimationFrame(fit);const T=CLK.today(),[y,mo]=m.split('-').map(Number),n=new Date(y,mo,0).getDate(),f=new Date(y,mo-1,1).getDay();let h='';
  for(let w=0;w<Math.ceil((f+n)/7);w++){let num='';const B=[];
    for(let c=0;c<7;c++){const d=w*7+c-f+1;if(d<1||d>n){num+='<span></span>';continue}
      const k=m+'-'+String(d).padStart(2,'0');num+=`<span class="${k===T?'t':c%6===0?'w':''}">${d}</span>`;
      E.filter(e=>e.k==='cl'?CLK.shutOn(e,k):e.d===k).sort((a,b)=>KO.indexOf(a.k)-KO.indexOf(b.k)).forEach(e=>{const l=e.k==='cl'&&B.find(b=>b.e===e&&b.c+b.s===c);if(l){l.s++;l.k=k}else B.push({e,c,s:1,k})})}
    h+=`<div class="qnw">${num}${B.map(b=>`<i class="${b.e.k}${b.s>1?' wd':''}" style="grid-column:${b.c+1}/span ${b.s}">${b.e.k==='cl'?'<u>Closed</u> ':''}${esc(b.e.n||b.e.t)}${b.e.k==='cl'?'':`<small>${esc(CLK.progOf(b.e.to)||'All rooms')}</small>`}</i>`).join('')}</div>`}
  return `<div class="qnm"><div class="qnh">${['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].map(x=>`<span>${x}</span>`).join('')}</div>${h}</div>`}
/* a whole month, first day to last. every day keeps its colour. phones get the small one, tablets the one with names */
function month(m,room){const T=CLK.today(),E=CLK.calFor(room),[y,mo]=m.split('-').map(Number),n=new Date(y,mo,0).getDate();let c='<i></i>'.repeat(new Date(y,mo-1,1).getDay());
  for(let d=1;d<=n;d++){const k=m+'-'+String(d).padStart(2,'0'),D=E.filter(e=>e.k==='cl'?CLK.shutOn(e,k):e.d===k),top=KO.find(x=>D.some(e=>e.k===x)),w=new Date(k+'T12:00').getDay();c+=`<span class="${top?'k '+top:w%6?'':'w'}${k===T?' t':''}"${D.length?` title="${esc(D.map(e=>e.t).join(', '))}"`:''}>${d}</span>`}
  return `<div class="qcal">${bar(esc(monthName(m)),'data-qm',m<=monAdd(T.slice(0,7),-6),m>=monAdd(T.slice(0,7),12),'month')}<div class="qcg"><em>Sun</em><em>Mon</em><em>Tue</em><em>Wed</em><em>Thu</em><em>Fri</em><em>Sat</em>${c}</div>${named(m,E)}</div><div class="qkey">${Object.keys(KN).map(k=>`<span><i class="${k}"></i>${KN[k]}</span>`).join('')}${E.some(e=>e.k==='fd'&&e.d.startsWith(m))?'<span><i class="fd"></i>First day</span>':''}</div>`}
const wkDate=(d,c)=>`<span class="qt d wk ${c||''}"><i>${esc(new Date(d+'T12:00').toLocaleDateString('en-CA',{weekday:'short'}).replace('.',''))}</i><b>${+d.slice(8)}</b></span>`;
const closedTx=e=>e.end===e.d?'Centre closed '+long(e.d):'Centre closed until '+long(e.end)+', '+short(e.end);
/* the same list as the portal: this month, then what's next until there are four. a break that ends on a holiday names the holiday */
function coming(m,room){const T=CLK.today(),E=CLK.calFor(room).filter(e=>e.end>=T),brk=e=>e.k==='cl'&&!e.stat,inB=e=>e.stat&&E.some(b=>brk(b)&&b.d<=e.d&&e.d<=b.end),
  inM=e=>{if(e.d.startsWith(m))return true;if(!brk(e)||e.d>m)return false;for(let d=m+'-01';d<=e.end&&d.startsWith(m);d=CLK.addD(d,1))if(CLK.shutOn(e,d))return true;return false},
  A=E.filter(e=>!inB(e)),M0=A.filter(inM),M=M0.concat(E.filter(e=>inB(e)&&e.d.startsWith(m)&&!M0.some(b=>brk(b)&&b.d<=e.d&&e.d<=b.end))).sort((a,b)=>a.d<b.d?-1:1),L=M.concat(A.filter(e=>!M.includes(e)&&e.d>m+'-31').slice(0,Math.max(0,4-M.length)));
  const ds=L.map(e=>e.d<T?T:e.d),many=new Set(ds.map(d=>d.slice(0,7))).size>1;
  return L.map((e,i)=>(many&&(!i||ds[i].slice(0,7)!==ds[i-1].slice(0,7))?`<div class="wkm">${esc(monthName(ds[i].slice(0,7)).split(' ')[0])}</div>`:'')+item(wkDate(ds[i],e.k),e.t,[e.k!=='cl'?(e.x||'').replace(/ ([ap]\.m\.)/g,'\u00a0$1'):e.end>ds[i]&&!e.stat?'Centre closed until '+long(e.end)+', '+short(e.end):ds[i]===T?'Centre closed today':'Centre closed'],{tag:e.k==='cl'?'':CLK.progOf(e.to)||'All rooms'})).join('')||'<p class="qno">Nothing planned this month.</p>'}
/* birthdays, month by month */
const bdays=(m,at,extra,room)=>CLK.bdays(m).filter(x=>!room||+x.k.room===room).map(({k,d,n})=>item(date(d,'bd'),k.first+' '+k.last,[CLK.yrs(n)+(d===CLK.today()?' old today':''),extra?extra(k,d,n):''],{at:at?`${at}="${esc(k.id)}"`:'',noGo:1,right:room?'':'Room '+k.room})).join('')||`<p class="qno">No birthdays${room?' in Room '+room:''} this month.</p>`;
const algOf=k=>k&&k.allergy&&(k.allergyList||'').trim()?k.allergyList.trim():'';
/* facts about one child, in a pop-up */
const kid=k=>{const b=bdt(k),g=algOf(k);return `<div class="qf">${b?`<div><span>Birthday</span>${b}</div>`:''}<div><span>Allergies</span><b${g?' class="bad"':''}>${esc(g||'None')}</b></div></div>`};
const picks=k=>{const L=CLK.contacts(k);return `<div class="qp"><h3>Who can pick up</h3>${L.map(p=>`<div><span><b>${esc(p.name)}</b><small>${esc(p.rel)}</small></span>${p.phone?`<a href="tel:${esc(p.phone.replace(/[^\d+]/g,''))}">${esc(p.phone)}</a>`:''}</div>`).join('')||'<p>Parents only. No one else is on the list.</p>'}</div>`};
/* children from every room who haven't been picked up, for the last shift */
const still=at=>{const L=CLK.stillHere(),nm=p=>/^(Parent|Authorized pickup)$/.test(p.rel)?p.name:p.rel+' '+p.name;return L.length?h2('Still','Here.',`<span class="qv">${L.length} ${L.length===1?'child':'children'}</span>`)+L.map(k=>line(`${at}="${esc(k.id)}"`,k.first+' '+k.last,[algOf(k)&&['bad','Allergy: '+algOf(k)],'Pick-up: '+(CLK.contacts(k).map(nm).join(', ')||'parents only')],'Room '+k.room)).join(''):`<div class="qall">${box('Everyone has been picked up',['No children are here now'])}</div>`};
/* a tour today, at the top of the day's notes, so the rooms are tidy and ready */
const tourNote=d=>CLK.tours().filter(e=>e.d===d).map(e=>item(date(d,'to'),'Tour'+(d===CLK.today()?' Today':''),[e.x,'Please have the rooms tidy and ready'],{tag:CLK.progOf(e.to)})).join('');
window.CLKUI={tourNote,bd,bdt,still,esc,tile,date,h2,item,notes,box,tabs,head,row,line,bar,month,coming,bdays,monthName,monAdd,kid,picks,algOf,GO,closedTx};
})();
