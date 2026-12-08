import { firebaseConfig } from './firebase-config.js';

/* ---------- content ---------- */
const IC={
 coffee:'<path d="M4 8h10v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM14 10h1.5a2 2 0 0 1 0 4H14M7 3v2.5M10.5 3v2.5"/>',
 food:'<path d="M5 2v7a2 2 0 0 0 2 2v7M3 2v5M7 2v5M15 18V2c-2.2 1-3.5 4-3.5 7.5H15"/>',
 clean:'<path d="M7 3 3 6l2 3 2-1v10h6V8l2 1 2-3-4-3a3 3 0 0 1-6 0z"/>',
 errand:'<path d="M3 6.5 10 3l7 3.5v7L10 17l-7-3.5zM3 6.5l7 3.5 7-3.5M10 10v7"/>',
 home:'<path d="M3 10 10 3l7 7M5 8.5V17h10V8.5M8 17v-5h4v5"/>',
 car:'<path d="M3 13v-3l2-4h10l2 4v3zM3 13v2h3v-2M14 13v2h3v-2M6 10.5h.01M14 10.5h.01"/>',
 shop:'<path d="M4 7h12l-1 10H5zM7 7a3 3 0 0 1 6 0"/>',
 care:'<path d="M10 17s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 17 8c0 4.7-7 9-7 9z"/>',
 date:'<path d="M10 17s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 17 8c0 4.7-7 9-7 9z"/>',
 game:'<path d="M5 7h10a3 3 0 0 1 3 3v2a3 3 0 0 1-5 2H7a3 3 0 0 1-5-2v-2a3 3 0 0 1 3-3zM6 9v3M4.5 10.5h3M13 10h.01M15 11.5h.01"/>',
 flame:'<path d="M10 18c3.3 0 6-2.3 6-5.8 0-3.7-3-5.2-4-9.2-2 1.5-3 3.5-3 5.5-1-.5-1.8-1.5-2-2.5C5.6 7.5 4 9.5 4 12.2 4 15.7 6.7 18 10 18z"/>',
 other:'<path d="m10 2 2.4 5 5.4.6-4 3.7 1.1 5.4L10 14l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z"/>'};
const icon=k=>`<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k]||IC.other}</svg>`;

/* Pay is roughly what you'd pay someone in Melbourne to do it (Airtasker, delivery fees, café prices) */
const QCATS=[['coffee','Food & drink'],['errand','Errands'],['home','Home'],['car','Car & lifts'],['care','Looking after her'],['shop','Shopping']];
const LIB=[
 ['coffee','Bring her coffee',8],['coffee','Breakfast in bed',25],['coffee','Pick up takeaway',12],['coffee','Cook dinner tonight',40],['coffee','Bake something sweet',25],['coffee','Pack her lunch',12],['coffee','Make her a smoothie',8],['coffee','Hot chocolate delivery',8],
 ['errand','Pick up her dry cleaning',15],['errand','Post office run',12],['errand','Pharmacy run',12],['errand','Return a parcel',12],['errand','Collect a parcel',12],['errand','Drop off library books',10],['errand','Book her an appointment',8],
 ['home','Build furniture',80],['home','Do the dishes',15],['home','Do a load of laundry',15],['home','Fold and put away laundry',15],['home','Vacuum the house',25],['home','Clean the bathroom',35],['home','Change the sheets',15],['home','Take out the bins',5],['home','Hang a picture or shelf',30],['home','Fix something broken',40],['home','Mow the lawn',40],['home','Deep clean the kitchen',50],['home','Kill the spider',5],['home','Water the plants',8],
 ['car','Pick her up',20],['car','Airport drop-off',60],['car','Fill up the car',15],['car','Wash the car',30],['car','Be the designated driver',40],
 ['care','Foot rub (15 min)',20],['care','Run her a bath',10],['care','Plan a date night',40],['care','Write her a love note',10],['care','Tech support',10],['care','Sit through her show with her',15],['care','Carry the shopping bags',8],
 ['shop','Buy her flowers',15],['shop','Snack run',10],['shop','Get her favourite chocolate',8],['shop','Grocery run',20],['shop','Find her a gift for someone',30]];

/* Rewards are priced against the quests above. A busy week earns about $100–150 */
const RCATS=[['care','Sweet'],['game','Freedom'],['date','Treats'],['flame','Spicy']];
const SHOP=[
 ['care','Head scratches during a movie',15],['care','You pick the movie',10],['care','You pick dinner, no veto',20],['care','Breakfast in bed from Blaise',25],['care','Lazy sleep-in, she does the morning',30],['care','She cooks your favourite dinner',40],['care','Back massage (30 min)',60],
 ['game','Skip one chore',15],['game','Guilt-free gaming night',40],['game','Win one argument',50],['game','Boys\' night pass',60],['game','Full day off from quests',100],
 ['date','She shouts you lunch',30],['date','She pays for dinner out',80],['date','She plans a surprise date',90],['date','Weekend away, she plans it',300],
 ['flame','Shower together',40],['flame','A spicy photo, just for you',50],['flame','Full-body massage, no clothes',90],['flame','Wake-up surprise',120],['flame','Lingerie of your choice',120],['flame','You call the shots tonight',150],['flame','Try something new (agreed together)',200]];
const FINE=.25,BOOT=Date.now(),MELB=[-37.8136,144.9631];

/* ---------- helpers ---------- */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const pay=q=>q.pay??((q.hearts||1)*10);
const money=n=>'$'+Math.round(n).toLocaleString('en-AU');
const hasLL=o=>typeof o.lat==='number'&&typeof o.lng==='number';
function km(a,b){const R=6371,r=x=>x*Math.PI/180,dl=r(b[0]-a[0]),dn=r(b[1]-a[1]);const h=Math.sin(dl/2)**2+Math.cos(r(a[0]))*Math.cos(r(b[0]))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
const fmtDist=k=>k<1?Math.round(k*1000/10)*10+' m':(k<10?k.toFixed(1):Math.round(k))+' km';

/* ---------- game code (kept in the URL so a home-screen icon keeps it) ---------- */
const params=new URLSearchParams(location.search);
let game=params.get('g')||ls.get('sq-game',null);
if(params.get('r')==='blaise'||params.get('r')==='angus')ls.set('sq-role',params.get('r'));
if(game){ls.set('sq-game',game);history.replaceState(null,'',location.pathname+'?g='+encodeURIComponent(game))}
const inviteLink=()=>location.origin+location.pathname+'?g='+encodeURIComponent(game)+'&r='+(role==='angus'?'blaise':'angus');

/* ---------- state ---------- */
let role=ls.get('sq-role','angus'),tab=null,spicy=ls.get('sq-spicy',false);
let D={quests:[],orders:[],shop:[]},store=null,selId=null,prev=null,me=null,picking=false,fitted=false;
let seen=new Set(ls.get('sq-seen',[]));
let F={lc:'coffee',pick:null,cat:'coffee',title:'',note:'',place:'',lat:null,lng:null,q:'',results:[],when:'Whenever',pay:8};
let R={cat:'care',title:'',cost:''};

/* ---------- map ---------- */
const dark=matchMedia('(prefers-color-scheme: dark)').matches;
/* Custom vector map style, in the spirit of an open-world game's pause map:
   lavender city blocks, pale streets, bright parks and water, bold caps labels. */
function gtaStyle(night){
 const c=night?{bg:'#1d2240',res:'#222848',bld:'#2b3360',park:'#1f4a3f',water:'#0e2c52',minor:'#3a4377',major:'#58639f',motor:'#8b7cc9',rail:'#4b5590',road:'#c3c9ee',place:'#e6e9ff',halo:'#1d2240'}
  :{bg:'#a5afd9',res:'#9daad6',bld:'#8d99cb',park:'#8cc785',water:'#6c9ff0',minor:'#dde2f3',major:'#f4f5fb',motor:'#ffffff',rail:'#7c87bd',road:'#2c335e',place:'#1c2148',halo:'#dde2f3'};
 const cls=v=>['match',['get','class'],v,true,false];
 const w=(a,b,c2)=>['interpolate',['exponential',1.6],['zoom'],10,a,15,b,18,c2];
 return{version:8,glyphs:'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources:{omt:{type:'vector',url:'https://tiles.openfreemap.org/planet'}},
  layers:[
   {id:'bg',type:'background',paint:{'background-color':c.bg}},
   {id:'res',type:'fill','source':'omt','source-layer':'landuse',filter:cls(['residential','suburb','neighbourhood']),paint:{'fill-color':c.res}},
   {id:'park',type:'fill','source':'omt','source-layer':'park',paint:{'fill-color':c.park}},
   {id:'green',type:'fill','source':'omt','source-layer':'landcover',filter:cls(['grass','wood','farmland']),paint:{'fill-color':c.park,'fill-opacity':.85}},
   {id:'pitch',type:'fill','source':'omt','source-layer':'landuse',filter:cls(['pitch','stadium','cemetery','playground']),paint:{'fill-color':c.park,'fill-opacity':.7}},
   {id:'water',type:'fill','source':'omt','source-layer':'water',paint:{'fill-color':c.water}},
   {id:'waterway',type:'line','source':'omt','source-layer':'waterway',paint:{'line-color':c.water,'line-width':w(1,3,8)}},
   {id:'bld',type:'fill','source':'omt','source-layer':'building',minzoom:14,paint:{'fill-color':c.bld,'fill-opacity':['interpolate',['linear'],['zoom'],14,0,15.5,.9]}},
   {id:'rail',type:'line','source':'omt','source-layer':'transportation',filter:cls(['rail','transit']),paint:{'line-color':c.rail,'line-width':w(.5,1.5,3),'line-dasharray':[3,2]}},
   {id:'minor',type:'line','source':'omt','source-layer':'transportation',filter:cls(['minor','service','tertiary']),layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':c.minor,'line-width':w(.4,4,14)}},
   {id:'major',type:'line','source':'omt','source-layer':'transportation',filter:cls(['primary','secondary','trunk']),layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':c.major,'line-width':w(1.2,7,22)}},
   {id:'motor',type:'line','source':'omt','source-layer':'transportation',filter:cls(['motorway']),layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':c.motor,'line-width':w(1.6,9,26)}},
   {id:'roadname',type:'symbol','source':'omt','source-layer':'transportation_name',minzoom:14,filter:cls(['primary','secondary','tertiary','minor','trunk']),
    layout:{'symbol-placement':'line','text-field':['get','name'],'text-font':['Noto Sans Bold'],'text-size':['interpolate',['linear'],['zoom'],14,9,18,13],'text-transform':'uppercase','text-letter-spacing':.08,'text-max-angle':30},
    paint:{'text-color':c.road,'text-halo-color':c.halo,'text-halo-width':1.4}},
   {id:'area',type:'symbol','source':'omt','source-layer':'place',filter:cls(['suburb','neighbourhood','town','village','city']),
    layout:{'text-field':['get','name'],'text-font':['Noto Sans Bold'],'text-size':['interpolate',['linear'],['zoom'],10,11,15,17],'text-transform':'uppercase','text-letter-spacing':.2,'text-max-width':8},
    paint:{'text-color':c.place,'text-halo-color':c.halo,'text-halo-width':2,'text-opacity':.85}}]};
}
const ML=window.maplibregl;
const map=new ML.Map({container:'map',style:gtaStyle(dark),center:[MELB[1],MELB[0]],zoom:14,attributionControl:{compact:true},dragRotate:false,pitchWithRotate:false,touchPitch:false});
map.touchZoomRotate.disableRotation();
if(dark)document.getElementById('map').classList.add('night');
const go=(ll,z)=>map.flyTo({center:[ll[1],ll[0]],zoom:z,speed:1.4});
let pins=[],meMarker=null;
function pinEl(q,cls,onClick){const el=document.createElement('div');el.innerHTML=`<div class="qpin ${cls}"><span class="ring"></span><span class="drop">${icon(q.cat)}</span>${q.pay!=null||q.hearts?`<span class="hb">${money(pay(q))}</span>`:''}</div>`;
 if(onClick)el.addEventListener('click',e=>{e.stopPropagation();onClick()});return el}
const addPin=(lat,lng,el,z)=>{el.style.zIndex=z||1;const m=new ML.Marker({element:el,anchor:'bottom'}).setLngLat([lng,lat]).addTo(map);pins.push(m)};

map.on('click',async e=>{
 if(!picking)return;
 picking=false;$('pickHint').hidden=true;
 const lat=+e.lngLat.lat.toFixed(6),lng=+e.lngLat.lng.toFixed(6);
 F.lat=lat;F.lng=lng;F.place='Dropped pin';render();
 const name=await reverse(lat,lng);if(name&&F.lat===lat){F.place=name;render()}
});

function startLocate(){
 if(!navigator.geolocation){toast('No location','This browser can\'t share your location');return}
 $('locate').classList.add('on');
 navigator.geolocation.watchPosition(p=>{
  const first=!me;me=[p.coords.latitude,p.coords.longitude];ls.set('sq-loc',true);
  if(!meMarker){const el=document.createElement('div');el.className='me';el.style.zIndex=5;meMarker=new ML.Marker({element:el}).setLngLat([me[1],me[0]]).addTo(map)}else meMarker.setLngLat([me[1],me[0]]);
  if(first&&!fitted)go(me,15);
  renderCard();
 },e=>{$('locate').classList.remove('on');toast('Location is off','Allow location for Side Quests in Settings')},{enableHighAccuracy:true,maximumAge:15000});
}
$('locate').onclick=()=>{if(me)go(me,16);else startLocate()};
if(ls.get('sq-loc',false))startLocate();

/* ---------- place search (OpenStreetMap Nominatim) ---------- */
async function search(q){
 const b=map.getBounds();
 const u=`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&countrycodes=au&addressdetails=1&q=${encodeURIComponent(q)}&viewbox=${b.getWest()},${b.getNorth()},${b.getEast()},${b.getSouth()}`;
 const r=await fetch(u,{headers:{'Accept-Language':'en-AU'}});if(!r.ok)throw new Error('search failed');
 return (await r.json()).map(x=>({name:short(x),lat:+(+x.lat).toFixed(6),lng:+(+x.lon).toFixed(6)}));
}
function short(x){const a=x.address||{};const first=x.name||[a.house_number,a.road].filter(Boolean).join(' ');const area=a.suburb||a.city_district||a.town||a.city||'';return [first,area].filter(Boolean).join(', ')||x.display_name.split(',').slice(0,2).join(',')}
async function reverse(lat,lng){try{const r=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&addressdetails=1&lat=${lat}&lon=${lng}`);if(!r.ok)return null;return short(await r.json())}catch(e){return null}}

/* ---------- economy ---------- */
function ledger(){
 const earned=D.quests.filter(q=>q.status==='done').reduce((s,q)=>s+pay(q),0);
 const fines=D.quests.filter(q=>q.status==='wasted').reduce((s,q)=>s+Math.round(pay(q)*FINE),0);
 const spent=D.orders.filter(o=>o.status!=='declined').reduce((s,o)=>s+(+o.cost||0),0);
 return{earned,fines,spent,bal:earned-fines-spent};
}

/* ---------- storage: Firebase when configured, this phone otherwise ---------- */
const local={
 put(c,o){D[c]=D[c].filter(x=>x.id!==o.id).concat(o);this.save()},
 patch(c,id,p){D[c]=D[c].map(x=>x.id===id?{...x,...p}:x);this.save()},
 del(c,id){D[c]=D[c].filter(x=>x.id!==id);this.save()},
 save(){ls.set('sq-local-'+game,D);onData()}};
const put=(c,o)=>Promise.resolve(store.put(c,o)).catch(err);
const patch=(c,id,p)=>Promise.resolve(store.patch(c,id,p)).catch(err);
const del=(c,id)=>Promise.resolve(store.del(c,id)).catch(err);
function err(e){setSync('Couldn\'t save: '+(e&&e.message||'try again'))}
function setSync(t){$('sync').innerHTML=`<span>${esc(t)}</span>${game?`<button id="invite">Invite ${role==='angus'?'Blaise':'Angus'}</button>`:''}`}

async function connect(){
 if(!firebaseConfig){store=local;D={quests:[],orders:[],shop:[],...ls.get('sq-local-'+game,{})};setSync('Test mode: saved on this phone only');onData();return}
 setSync('Connecting…');
 const V='10.12.2',base=`https://www.gstatic.com/firebasejs/${V}/`;
 const [{initializeApp},{getAuth,signInAnonymously},fs]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
 const app=initializeApp(firebaseConfig);
 await signInAnonymously(getAuth(app));
 const db=fs.initializeFirestore(app,{localCache:fs.persistentLocalCache()});
 const col=c=>fs.collection(db,'games',game,c);
 store={
  put:(c,o)=>fs.setDoc(fs.doc(col(c),o.id),o),
  patch:(c,id,p)=>fs.updateDoc(fs.doc(col(c),id),p),
  del:(c,id)=>fs.deleteDoc(fs.doc(col(c),id))};
 const got=new Set();
 for(const c of ['quests','orders','shop']){
  fs.onSnapshot(col(c),snap=>{D[c]=snap.docs.map(d=>({...d.data(),id:d.id}));got.add(c);
   if(got.size===3)setSync(snap.metadata.fromCache?'Offline: changes will sync later':'Synced with both phones');onData()},
   e=>setSync('Sync problem: '+(e&&e.message||'reopen the app')));
 }
}

/* ---------- reacting to the other phone ---------- */
function onData(){
 const now={};D.quests.forEach(q=>now['q'+q.id]=q.status);D.orders.forEach(o=>now['o'+o.id]=o.status);
 if(prev){
  for(const q of D.quests){const was=prev['q'+q.id];if(was&&was!==q.status){
   if(q.status==='wasted'&&role==='angus')over('dead','Wasted',q.title+' · −'+money(pay(q)*FINE));
   if(q.status==='done'&&role==='blaise')toast('Mission passed',q.title);}}
  for(const o of D.orders){const was=prev['o'+o.id];
   if(!was&&role==='blaise'&&o.createdAt>BOOT)toast('Angus bought a favour',o.title+' · '+money(o.cost));
   if(was&&was!==o.status&&role==='angus'){if(o.status==='delivered')toast('Favour delivered',o.title);if(o.status==='declined')toast('Favour declined, refunded',o.title)}}
 }
 if(role==='angus'){const fresh=D.quests.filter(q=>q.status==='new'&&!seen.has(q.id));
  if(fresh.length){const q=fresh.sort((a,b)=>b.createdAt-a.createdAt)[0];toast('New quest',q.title+' · '+money(pay(q)));selId=q.id;fresh.forEach(f=>seen.add(f.id));ls.set('sq-seen',[...seen]);if(hasLL(q))go([q.lat,q.lng],15)}}
 const n=D.quests.filter(q=>q.status==='new').length;document.title=(role==='angus'&&n?`(${n}) `:'')+'Side Quests';
 prev=now;render();
}

/* ---------- rendering ---------- */
const STL={new:'New',active:'Accepted',done:'Passed',wasted:'Wasted',pending:'To deliver',delivered:'Delivered',declined:'Declined'};
const ago=t=>{const m=Math.round((Date.now()-t)/60000);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'};
const openQ=()=>D.quests.filter(q=>q.status==='new'||q.status==='active').sort((a,b)=>b.createdAt-a.createdAt);
function qItem(q,acts){
 const amt=q.status==='wasted'?`<span class="price neg">−${money(pay(q)*FINE)}</span>`:`<span class="price">${money(pay(q))}</span>`;
 const dist=me&&hasLL(q)&&(q.status==='new'||q.status==='active')?' · '+fmtDist(km(me,[q.lat,q.lng])):'';
 return `<div class="item${q.id===selId?' sel':''}" data-k="quests" data-id="${esc(q.id)}"><div class="ico">${icon(q.cat)}</div><div>
 <p class="it hud" data-sel="${esc(q.id)}">${esc(q.title)}</p>
 <p class="meta"><span class="st-chip c-${esc(q.status)}">${STL[q.status]||''}</span>${esc(q.when||'Whenever')}${q.place?' · '+esc(q.place):''}${dist} · ${ago(q.createdAt)}</p>
 ${q.note?`<p class="note">${esc(q.note)}</p>`:''}${acts?`<div class="acts">${acts}</div>`:''}</div>${amt}</div>`}
function oItem(o,acts){
 return `<div class="item" data-k="orders" data-id="${esc(o.id)}"><div class="ico">${icon(o.cat)}</div><div>
 <p class="it hud">${esc(o.title)}</p><p class="meta"><span class="st-chip c-${esc(o.status)}">${STL[o.status]||''}</span>${o.custom?'Custom request · ':''}${ago(o.createdAt)}</p>
 ${acts?`<div class="acts">${acts}</div>`:''}</div><span class="price${o.status==='declined'?'':' neg'}">${o.status==='declined'?'refunded':'−'+money(o.cost)}</span></div>`}
const none=t=>`<div class="none">${t}</div>`;

const TABS={angus:[['log','Quest log'],['shop','Rewards shop'],['orders','My favours']],blaise:[['post','Post a quest'],['mine','Her quests'],['deliver','Favours to deliver'],['rewards','Shop items']]};
function renderTabs(){
 const badge={log:D.quests.filter(q=>q.status==='new').length,deliver:D.orders.filter(o=>o.status==='pending').length};
 $('tabs').innerHTML=TABS[role].map(([k,n])=>`<button class="tab" role="tab" data-tab="${k}" aria-selected="${tab===k}">${n}${badge[k]?`<span class="n">${badge[k]}</span>`:''}</button>`).join('');
}
function renderMap(){
 pins.forEach(m=>m.remove());pins=[];
 const open=openQ();
 for(const q of open){if(!hasLL(q))continue;
  addPin(q.lat,q.lng,pinEl(q,(q.id===selId?'sel ':'')+(q.status==='active'?'act':''),()=>{selId=q.id;if(role==='angus')tab='log';render()}),q.id===selId?3:1);
 }
 if(role==='blaise'&&tab==='post'&&F.lat!=null)addPin(F.lat,F.lng,pinEl({cat:F.pick?F.cat:F.lc},'draft'),4);
 if(!fitted&&open.some(hasLL)){fitted=true;const pts=open.filter(hasLL).map(q=>[q.lng,q.lat]);if(me)pts.push([me[1],me[0]]);
  const b=pts.reduce((b,p)=>b.extend(p),new ML.LngLatBounds(pts[0],pts[0]));map.fitBounds(b,{padding:70,maxZoom:15,duration:0})}
}
function renderCard(){
 const s=openQ().find(q=>q.id===selId);
 if(!s){$('qcard').innerHTML=`<div class="empty-map"><span class="hud">${role==='angus'?'No quests. Free roam':'No open quests. Give him something to do'}</span></div>`;return}
 const d=me&&hasLL(s)?`<span class="dist">${fmtDist(km(me,[s.lat,s.lng]))}</span>`:'';
 const dir=hasLL(s)?`<a href="https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}" target="_blank" rel="noopener">Directions</a>`:'';
 $('qcard').innerHTML=`<div class="qcard">${s.status==='new'?'<span class="tag hud">New quest</span>':''}<div class="qhead"><div class="ini hud">B</div><p class="qt hud">${esc(s.title)}</p></div>
  <p class="qa"><span>+${money(pay(s))}</span> · Blaise will appreciate this</p>${s.note?`<p class="qn">${esc(s.note)}</p>`:''}
  <div class="qp">${d}<span>${esc(s.place||'Anywhere')} · ${esc(s.when||'Whenever')}</span>${dir}</div></div>`;
}

function vLog(open,fin){
 return `<h2 class="hud">Quest log</h2><p class="sub">Accept a quest, do it, then mark it passed to get paid. A wasted quest costs you a quarter of its pay.</p>
 <div class="list">${open.length?open.map(q=>qItem(q,q.status==='new'?`<button class="btn" data-do="accept">Accept quest</button>`:`<button class="btn cashb" data-do="pass">Mission passed</button>`)).join(''):none('No active quests. Enjoy the free roam.')}</div>
 <h3 class="hud">Finished</h3><div class="list">${fin.length?fin.map(q=>qItem(q,'')).join(''):none('Nothing finished yet.')}</div>`;
}
const allShop=()=>SHOP.map(([cat,title,cost],i)=>({id:'s'+i,cat,title,cost})).concat(D.shop.map(s=>({...s,custom:true})));
function shopCards(items,bal){
 return items.map(it=>`<div class="item" data-shop="${esc(it.id)}"><div class="ico">${icon(it.cat)}</div><div><p class="it hud">${esc(it.title)}</p>
 ${it.custom?'<p class="meta">Added by Blaise</p>':''}<div class="acts"><button class="btn cashb" data-do="buy" ${bal<it.cost?'disabled':''}>${bal<it.cost?'Need '+money(it.cost-bal)+' more':'Buy'}</button></div></div><span class="price">${money(it.cost)}</span></div>`).join('');
}
function vShop(L){
 const items=allShop();
 let h=`<h2 class="hud">Rewards shop</h2><p class="sub">Spend what you've earned on favours from Blaise. She delivers them and marks them done.</p>
 <div class="ledger"><div><b class="price">${money(L.bal)}</b><span>to spend</span></div><div><b>${money(L.earned)}</b><span>earned</span></div><div><b>${money(L.spent+L.fines)}</b><span>spent and fined</span></div></div>`;
 for(const [k,n] of RCATS){
  if(k==='flame'){h+=`<div class="spice"><span class="hud"><b>Spicy</b> · 18+, for the two of you</span><button class="btn ${spicy?'ghost':''}" style="${spicy?'color:#fff;border-color:#fff6':''}" data-do="spice">${spicy?'Hide':'Show'}</button></div>`;if(!spicy)continue}
  else h+=`<h3 class="hud">${n}</h3>`;
  h+=`<div class="list">${shopCards(items.filter(i=>i.cat===k),L.bal)}</div>`;
 }
 h+=`<h3 class="hud">Request a custom favour</h3><form class="box" id="customForm"><div><label for="cT">What do you want?</label><input type="text" id="cT" maxlength="70" required placeholder="Watch the footy with me, no complaints"></div>
 <div><label for="cC">What you'll pay</label><div class="money"><input type="number" id="cC" min="1" max="5000" inputmode="numeric" required placeholder="40"></div><p class="hint">Blaise can turn it down, and you'll get the cash back.</p></div>
 <div><button class="btn cashb" type="submit">Send request</button></div></form>`;
 return h;
}
function vOrders(){
 const os=[...D.orders].sort((a,b)=>b.createdAt-a.createdAt);
 return `<h2 class="hud">My favours</h2><p class="sub">Favours you've bought. Blaise marks them delivered.</p><div class="list">${os.length?os.map(o=>oItem(o,'')).join(''):none('Nothing bought yet. Do some quests, then hit the shop.')}</div>`;
}
function vPost(){
 const lib=LIB.filter(l=>l[0]===F.lc);
 const res=F.results.length?`<div class="results">${F.results.map((r,i)=>`<button type="button" data-res="${i}">${esc(r.name)}</button>`).join('')}</div>`:'';
 const picked=F.lat!=null?`<div class="picked"><span>📍 ${esc(F.place)}</span><button type="button" data-do="clearplace">Change</button></div>`:'';
 return `<h2 class="hud">Post a quest for Angus</h2><p class="sub">Pick one from the list or write your own. Pay is roughly what you'd pay someone to do it.</p>
 <div class="chips" style="margin-bottom:12px">${QCATS.map(([k,n])=>`<button class="chip" data-lc="${k}" aria-pressed="${F.lc===k}">${icon(k)}${n}</button>`).join('')}</div>
 <div class="lib">${lib.map(([c,t,p])=>`<button data-lib="${esc(t)}" aria-pressed="${F.pick===t}"><span>${esc(t)}</span><span class="price">${money(p)}</span></button>`).join('')}<button data-lib="" aria-pressed="${F.pick===''}"><span>Write your own…</span><span class="price">$?</span></button></div>
 <form class="box" id="qform" autocomplete="off">
  <div><label for="fT">Quest</label><input type="text" id="fT" maxlength="60" required placeholder="Bring her coffee" value="${esc(F.title)}"></div>
  <div><label for="fN">Note for Angus</label><textarea id="fN" maxlength="200" placeholder="Iced americano please. I'm so tired">${esc(F.note)}</textarea></div>
  <div><label for="fQ">Where</label>
   ${F.lat==null?`<div class="where"><input type="search" id="fQ" maxlength="80" placeholder="Café, shop or address" value="${esc(F.q)}" enterkeyhint="search"><button type="button" class="btn ghost" data-do="find">Find</button></div>
   <div class="acts" style="margin-top:8px"><button type="button" class="btn ghost" data-do="droppin">Tap on map</button><button type="button" class="btn ghost" data-do="here">Where I am</button></div>${res}
   <p class="hint">Optional. Leave it empty for jobs at home.</p>`:picked}
  </div>
  <div class="row2"><div><label for="fM">Pay</label><div class="money"><input type="number" id="fM" min="1" max="2000" inputmode="numeric" required value="${esc(F.pay)}"></div></div>
  <div><span class="lbl">When</span><div class="chips">${['Whenever','Today','Tonight','ASAP'].map(w=>`<button type="button" class="chip" data-when="${w}" aria-pressed="${F.when===w}">${w}</button>`).join('')}</div></div></div>
  <div><button class="btn" type="submit">Send quest</button></div></form>`;
}
function vMine(open,fin){
 const all=[...open,...fin];
 return `<h2 class="hud">Your quests</h2><p class="sub">Mark a quest Wasted if he blew it. He's fined a quarter of the pay.</p><div class="list">${all.length?all.map(q=>qItem(q,(q.status==='new'||q.status==='active')?`<button class="btn red" data-do="waste">Wasted</button><button class="btn ghost" data-do="del">Cancel</button>`:`<button class="btn ghost" data-do="del">Remove</button>`)).join(''):none('No quests yet.')}</div>`;
}
function vDeliver(){
 const os=[...D.orders].sort((a,b)=>(a.status==='pending'?0:1)-(b.status==='pending'?0:1)||b.createdAt-a.createdAt);
 return `<h2 class="hud">Favours to deliver</h2><p class="sub">Things Angus has paid for. Decline one to refund him.</p><div class="list">${os.length?os.map(o=>oItem(o,o.status==='pending'?`<button class="btn cashb" data-do="deliver">Delivered</button><button class="btn ghost" data-do="decline">Decline</button>`:'')).join(''):none('Nothing owed. For now.')}</div>`;
}
function vRewards(L){
 return `<h2 class="hud">Shop items</h2><p class="sub">Add your own rewards for Angus to save up for. He has ${money(L.bal)} right now.</p>
 <form class="box" id="rform"><div><span class="lbl">Section</span><div class="chips">${RCATS.map(([k,n])=>`<button type="button" class="chip" data-rc="${k}" aria-pressed="${R.cat===k}">${icon(k)}${n}</button>`).join('')}</div></div>
 <div class="row2"><div><label for="rT">Reward</label><input type="text" id="rT" maxlength="70" required placeholder="Movie night, my treat" value="${esc(R.title)}"></div>
 <div><label for="rC">Price</label><div class="money"><input type="number" id="rC" min="1" max="5000" inputmode="numeric" required placeholder="35" value="${esc(R.cost)}"></div></div></div>
 <div><button class="btn" type="submit">Add to shop</button></div></form>
 <h3 class="hud">Your added rewards</h3><div class="list">${D.shop.length?D.shop.map(s=>`<div class="item" data-k="shop" data-id="${esc(s.id)}"><div class="ico">${icon(s.cat)}</div><div><p class="it hud">${esc(s.title)}</p><div class="acts"><button class="btn ghost" data-do="del">Remove</button></div></div><span class="price">${money(s.cost)}</span></div>`).join(''):none('None yet. The built-in shop has '+SHOP.length+' rewards.')}</div>`;
}

const TYPING=['fT','fN','fQ','fM','rT','rC','cT','cC'];
function render(){
 const L=ledger();$('cash').textContent=Math.round(L.bal).toLocaleString('en-AU');$('cash').parentElement.style.color=L.bal<0?'var(--red)':'';
 const open=openQ();
 const fin=D.quests.filter(q=>q.status==='done'||q.status==='wasted').sort((a,b)=>(b.doneAt||b.createdAt)-(a.doneAt||a.createdAt));
 if(!open.find(q=>q.id===selId))selId=open[0]?.id||null;
 if(!TABS[role].some(t=>t[0]===tab))tab=TABS[role][0][0];
 renderMap();renderCard();renderTabs();
 if(TYPING.includes(document.activeElement?.id))return; // don't wipe a form mid-typing
 $('view').innerHTML={log:()=>vLog(open,fin),shop:()=>vShop(L),orders:vOrders,post:vPost,mine:()=>vMine(open,fin),deliver:vDeliver,rewards:()=>vRewards(L)}[tab]();
}

/* ---------- events ---------- */
function setRole(r){role=r;ls.set('sq-role',r);$('rA').setAttribute('aria-pressed',r==='angus');$('rB').setAttribute('aria-pressed',r==='blaise');tab=null;setSync($('sync').textContent.replace(/Invite \w+$/,''));render()}
$('rA').onclick=()=>setRole('angus');$('rB').onclick=()=>setRole('blaise');
function grab(){if(!$('fT'))return;F.title=$('fT').value;F.note=$('fN').value;F.pay=$('fM').value;if($('fQ'))F.q=$('fQ').value}
async function doFind(){grab();const q=F.q.trim();if(!q)return;toast('Searching…',q);
 try{F.results=await search(q);if(!F.results.length)toast('Nothing found','Try a street name or suburb')}catch(e){toast('Search failed','Check your connection')}render()}

document.addEventListener('click',async e=>{
 if(e.target.closest('#invite')){const link=inviteLink();
  try{if(navigator.share)await navigator.share({title:'Side Quests',text:'Join my Side Quests game',url:link});else{await navigator.clipboard.writeText(link);toast('Invite link copied','Send it to '+(role==='angus'?'Blaise':'Angus'))}}catch(x){}return}
 const t=e.target.closest('[data-tab]');if(t){grab();tab=t.dataset.tab;picking=false;$('pickHint').hidden=true;render();return}
 const sel=e.target.closest('[data-sel]');if(sel){selId=sel.dataset.sel;const q=D.quests.find(x=>x.id===selId);if(q&&hasLL(q))go([q.lat,q.lng],Math.max(map.getZoom(),15));render();window.scrollTo({top:0,behavior:'smooth'});return}
 const lc=e.target.closest('[data-lc]');if(lc){grab();F.lc=lc.dataset.lc;render();return}
 const lb=e.target.closest('[data-lib]');if(lb){grab();const t=lb.dataset.lib;F.pick=t;if(t){const l=LIB.find(x=>x[1]===t);F.cat=l[0];F.title=l[1];F.pay=l[2]}else{F.cat=F.lc;F.title='';F.pay=''}render();$(t?'fN':'fT')?.focus();return}
 const wb=e.target.closest('[data-when]');if(wb){grab();F.when=wb.dataset.when;render();return}
 const rs=e.target.closest('[data-res]');if(rs){grab();const r=F.results[+rs.dataset.res];F.lat=r.lat;F.lng=r.lng;F.place=r.name;F.results=[];go([r.lat,r.lng],16);render();return}
 const rc=e.target.closest('[data-rc]');if(rc){R.title=$('rT').value;R.cost=$('rC').value;R.cat=rc.dataset.rc;render();return}
 const b=e.target.closest('[data-do]');if(!b)return;const d=b.dataset.do;
 if(d==='spice'){spicy=!spicy;ls.set('sq-spicy',spicy);render();return}
 if(d==='find'){doFind();return}
 if(d==='droppin'){grab();picking=true;$('pickHint').hidden=false;window.scrollTo({top:0,behavior:'smooth'});return}
 if(d==='here'){grab();navigator.geolocation?.getCurrentPosition(async p=>{F.lat=+p.coords.latitude.toFixed(6);F.lng=+p.coords.longitude.toFixed(6);F.place='Where Blaise is';go([F.lat,F.lng],16);render();const n=await reverse(F.lat,F.lng);if(n){F.place=n;render()}},()=>toast('Location is off','Allow location for Side Quests in Settings'));return}
 if(d==='clearplace'){grab();F.lat=F.lng=null;F.place='';F.q='';render();return}
 if(d==='buy'){const it=allShop().find(x=>x.id===b.closest('[data-shop]').dataset.shop);if(!it||ledger().bal<it.cost)return;
  put('orders',{id:uid('o'),title:it.title,cat:it.cat,cost:+it.cost,status:'pending',createdAt:Date.now()});over('buy','Favour unlocked',it.title+' · −'+money(it.cost));return}
 const row=b.closest('.item');if(!row)return;const k=row.dataset.k,id=row.dataset.id;const o=D[k].find(x=>x.id===id);if(!o)return;
 if(d==='accept'){patch(k,id,{status:'active'});toast('Quest accepted',o.title)}
 if(d==='pass'){patch(k,id,{status:'done',doneAt:Date.now()});over('pass','Mission passed','+'+money(pay(o))+' · Blaise appreciates this')}
 if(d==='waste'){patch(k,id,{status:'wasted',doneAt:Date.now()});over('dead','Wasted',o.title)}
 if(d==='deliver'){patch(k,id,{status:'delivered',doneAt:Date.now()});toast('Delivered',o.title)}
 if(d==='decline'){if(b.dataset.sure){patch(k,id,{status:'declined'});toast('Declined and refunded',o.title)}else{b.dataset.sure=1;b.textContent='Tap again to decline'}}
 if(d==='del'){if(b.dataset.sure)del(k,id);else{b.dataset.sure=1;b.textContent='Tap again to confirm'}}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='fQ'){e.preventDefault();doFind()}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
 if(f.id==='qform'){grab();const title=F.title.trim(),p=Math.round(+F.pay);if(!title||!(p>0))return;
  const q={id:uid('q'),title,note:F.note.trim(),place:F.lat!=null?F.place:'',cat:F.pick?F.cat:F.lc,when:F.when,pay:p,status:'new',createdAt:Date.now()};
  if(F.lat!=null){q.lat=F.lat;q.lng=F.lng}
  put('quests',q);F={...F,pick:null,title:'',note:'',place:'',lat:null,lng:null,q:'',results:[],pay:''};document.activeElement.blur();toast('Quest sent','Angus will see it on his map');render()}
 if(f.id==='rform'){const title=$('rT').value.trim(),c=Math.round(+$('rC').value);if(!title||!(c>0))return;
  put('shop',{id:uid('r'),title,cost:c,cat:R.cat,createdAt:Date.now()});R={cat:R.cat,title:'',cost:''};document.activeElement.blur();toast('Added to the shop',title);render()}
 if(f.id==='customForm'){const title=$('cT').value.trim(),c=Math.round(+$('cC').value);if(!title||!(c>0))return;
  if(ledger().bal<c){toast('Not enough cash','You have '+money(ledger().bal));return}
  put('orders',{id:uid('o'),title,cat:'other',cost:c,custom:true,status:'pending',createdAt:Date.now()});document.activeElement.blur();over('buy','Request sent',title+' · −'+money(c))}
});

/* ---------- overlays ---------- */
let ot;function over(kind,t,s){const o=$('over');o.className='over '+kind;$('oT').textContent=t;$('oS').textContent=s||'';o.hidden=false;clearTimeout(ot);ot=setTimeout(()=>o.hidden=true,2400)}
$('over').onclick=()=>$('over').hidden=true;
let tt;function toast(t,s){const b=$('toastBox');b.innerHTML=`<div class="toast hud"><b>${esc(t)}</b>${esc(s)}</div>`;clearTimeout(tt);tt=setTimeout(()=>b.innerHTML='',3500)}

/* ---------- start ---------- */
$('newGame').onclick=()=>{
 const a=new Uint8Array(18);crypto.getRandomValues(a);game=Array.from(a,x=>'abcdefghijkmnpqrstuvwxyz23456789'[x%32]).join('');
 ls.set('sq-game',game);history.replaceState(null,'',location.pathname+'?g='+game);$('setup').hidden=true;boot();
 setTimeout(()=>toast('Game created','Tap "Invite" up top to send the link'),400);
};
function boot(){setRole(role);connect().catch(e=>{setSync('Couldn\'t connect: '+(e&&e.message||'check your connection'))})}
if(!game){$('setup').hidden=false;setRole(role)}else boot();
setInterval(()=>{if(!TYPING.includes(document.activeElement?.id))render()},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
