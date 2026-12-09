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
const QCATS=[['coffee','Food & drink'],['errand','Errands'],['home','Home'],['car','Car & lifts'],['care','Looking after them'],['shop','Shopping']];
const LIB=[
 ['coffee','Bring them coffee',8],['coffee','Breakfast in bed',25],['coffee','Pick up takeaway',12],['coffee','Cook dinner tonight',40],['coffee','Bake something sweet',25],['coffee','Pack their lunch',12],['coffee','Make them a smoothie',8],['coffee','Hot chocolate delivery',8],
 ['errand','Pick up their dry cleaning',15],['errand','Post office run',12],['errand','Pharmacy run',12],['errand','Return a parcel',12],['errand','Collect a parcel',12],['errand','Drop off library books',10],['errand','Book them an appointment',8],
 ['home','Build furniture',80],['home','Do the dishes',15],['home','Do a load of laundry',15],['home','Fold and put away laundry',15],['home','Vacuum the house',25],['home','Clean the bathroom',35],['home','Change the sheets',15],['home','Take out the bins',5],['home','Hang a picture or shelf',30],['home','Fix something broken',40],['home','Mow the lawn',40],['home','Deep clean the kitchen',50],['home','Kill the spider',5],['home','Water the plants',8],
 ['car','Pick them up',20],['car','Airport drop-off',60],['car','Fill up the car',15],['car','Wash the car',30],['car','Be the designated driver',40],
 ['care','Foot rub (15 min)',20],['care','Run them a bath',10],['care','Plan a date night',40],['care','Write them a love note',10],['care','Tech support',10],['care','Watch their show with them',15],['care','Carry the shopping bags',8],
 ['shop','Buy them flowers',15],['shop','Snack run',10],['shop','Get their favourite chocolate',8],['shop','Grocery run',20],['shop','Find a gift for someone',30]];

/* Single-player quest library: things you'd set yourself */
const SOLO_QCATS=[['coffee','Food'],['home','Home'],['errand','Errands'],['care','Health & self-care'],['game','Work & study'],['shop','Shopping']];
const SOLO_LIB=[
 ['coffee','Cook a proper dinner',20],['coffee','Meal prep for the week',35],['coffee','Pack lunch',8],['coffee','Try a new recipe',25],['coffee','Skip takeaway today',10],
 ['home','Do the dishes',15],['home','Load of laundry',15],['home','Fold and put away laundry',15],['home','Vacuum the house',25],['home','Clean the bathroom',35],['home','Change the sheets',15],['home','Take out the bins',5],['home','Declutter one drawer or shelf',15],['home','Deep clean the kitchen',50],['home','Water the plants',5],
 ['errand','Post office run',12],['errand','Pharmacy run',12],['errand','Return a parcel',12],['errand','Book that appointment',8],['errand','Pay a bill',5],['errand','Fill up the car',10],['errand','Wash the car',25],
 ['care','30-minute walk',10],['care','Gym session',20],['care','Go for a run',20],['care','Stretch or yoga (20 min)',10],['care','Drink 2 litres of water',5],['care','Early night',8],['care','Read for 30 minutes',8],['care','Call a friend or family',8],['care','No phone for an hour',10],
 ['game','Finish a work task',20],['game','Study session (1 hour)',15],['game','Clear the inbox',10],['game','Update the budget',15],['game','Practise a skill (30 min)',10],
 ['shop','Grocery run',20],['shop','Buy a birthday present',20],['shop','Return something you don\'t need',10]];
const qcats=()=>SOLO()?SOLO_QCATS:QCATS,qlib=()=>SOLO()?SOLO_LIB:LIB;

/* Rewards are priced against the quests above. A busy week earns about $100–150 */
const RCATS=[['care','Sweet'],['game','Freedom'],['date','Treats'],['flame','Romance']];
const SHOP=[
 ['care','Head scratches during a movie',15,1],['care','You pick the movie',10,1],['care','You pick dinner, no veto',20,1],['care','Breakfast in bed, made for you',25,2],['care','Lazy sleep-in, they do the morning',30,2],['care','Your favourite dinner, cooked for you',40,3],['care','Back massage (30 min)',60,4],
 ['game','Skip one chore',15,1],['game','Guilt-free gaming night',40,2],['game','Win one argument',50,3],['game','Night out with friends pass',60,3],['game','Full day off from quests',100,5],
 ['date','Lunch on them',30,2],['date','Dinner out, their shout',80,4],['date','A surprise date they plan',90,5],['date','Weekend away, they plan it',300,8],
 ['flame','Bubble bath for two',40,2,3],['flame','A handwritten love letter',50,3,4],['flame','Full-body massage (1 hour)',90,4,6],['flame','Breakfast and cuddles in bed',120,5,8],['flame','Outfit of your choice for date night',120,6,10],
 ['flame','You plan the whole evening',150,7,12],['flame','Themed dress-up date',150,8,15],['flame','Try a brand-new date idea together',200,9,18],['flame','Wildcard date request (they can veto)',250,10,25]];
/* Single-player: rewards you give yourself */
const SOLO_CATS=[['care','Treat yourself'],['game','Free time'],['date','Bigger treats'],['flame','Splurge']];
const SOLO_SHOP=[
 ['care','Fancy coffee',6,1],['care','Favourite snack or dessert',8,1],['care','Long bath or shower, phone off',10,1],['care','Sleep in, no alarm',20,2],['care','Takeaway night',25,2],['care','Book a massage',90,5],
 ['game','One hour of gaming, guilt-free',10,1],['game','Movie or series night',15,1],['game','Skip one chore',15,2],['game','Lazy day, no plans',60,4],['game','Full day off from quests',100,5],
 ['date','New book or game',40,3],['date','Meal out somewhere nice',70,4],['date','Concert or event ticket',120,6],['date','Day trip',150,7],
 ['flame','Something off your wishlist',200,6],['flame','New gadget or gear',300,8],['flame','Weekend getaway',500,10]];
/* XP: each passed quest gives its pay in XP plus 5. A busy week is about 150 XP */
const LEVELS=[0,40,110,220,370,570,820,1130,1500,1950];
const RANKS=['Errand Boy','Delivery Guy','Handyman','Reliable','Boyfriend Material','Keeper','Legend','Husband Material','Icon','Main Character'];
const xpOf=q=>pay(q)+5;
/* Hearts: a second currency for Romance rewards. Quests carry 0–3 (set by Player 2); old quests default to 1. */
const heartsOf=q=>q.pay==null?0:(q.hrt??1);
const H=n=>n+'♥';
function lvlOf(xp){let l=1;LEVELS.forEach((t,i)=>{if(xp>=t)l=i+1});const cur=LEVELS[l-1],nxt=LEVELS[l]??null;return{lvl:l,rank:RANKS[l-1],xp,cur,nxt,pct:nxt?Math.round((xp-cur)/(nxt-cur)*100):100}}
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

/* ---------- native app bridge (only active inside the App Store / Play Store build) ---------- */
const NATIVE=!!window.Capacitor?.isNativePlatform?.(),CP=window.Capacitor?.Plugins||{};
const WEB_URL='https://side-quests-taupe.vercel.app/';
const buzz=(s='MEDIUM')=>{try{CP.Haptics?.impact({style:s})?.catch?.(()=>{})}catch(e){}};
function notify(title,body){if(!NATIVE||!CP.LocalNotifications)return;try{CP.LocalNotifications.schedule({notifications:[{id:Math.floor(Math.random()*2e9),title,body}]}).catch(()=>{})}catch(e){}}
if(NATIVE){try{CP.LocalNotifications?.requestPermissions?.().catch(()=>{});CP.StatusBar?.setStyle?.({style:'DARK'}).catch(()=>{})}catch(e){}}

/* ---------- game code (kept in the URL so a home-screen icon keeps it) ---------- */
const params=new URLSearchParams(location.search);
let game=params.get('g')||ls.get('sq-game',null);
if(params.get('r')==='blaise'||params.get('r')==='angus')ls.set('sq-role',params.get('r'));
if(game){ls.set('sq-game',game);if(!NATIVE)history.replaceState(null,'',location.pathname+'?g='+encodeURIComponent(game))}
const inviteLink=()=>(NATIVE?WEB_URL:location.origin+location.pathname)+'?g='+encodeURIComponent(game)+'&r='+(role==='angus'?'blaise':'angus');

/* ---------- state ---------- */
let role=ls.get('sq-role','angus'),tab=null,screen='home',spicy=ls.get('sq-spicy',false);
let S={title:'',items:[],note:'',pay:''},sheetId=null,sheetShown=new Set();
let SEE=ls.get('sq-see',false);
let N=null; // game setup, shared in meta/names: {mode, doer, giver, pw}
const SOLO=()=>N?.mode==='solo';
const NA=()=>N?.doer||'Player 1',NB=()=>SOLO()?'Future you':(N?.giver||'Player 2');
/* Player 2's tab is locked behind their password. The device remembers an unlock until the password changes. */
const DEV_HASH='b65e92543fe98568788953246cdcdb14238f065a596ef67baf3f1f050baad4a8';
let DEV=!NATIVE&&ls.get('sq-dev',false),wantP2=new URLSearchParams(location.search).get('r')==='blaise';
const canP2=()=>!SOLO()&&(DEV||(!!N?.pw&&ls.get('sq-unlock','')===N.pw));
async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
let THEME=ls.get('sq-theme',{follow:true,mode:'light'}),UI=ls.get('sq-ui',100),SHARE=ls.get('sq-share',true),lastShare=null;
let D={quests:[],orders:[],shop:[],places:[],presence:[],meta:[]},metaLoaded=false,store=null,selId=null,prev=null,me=null,picking=null,fitted=false,mapReady=false,inArea=null,warned=false;
let P={name:'',icon:'p-home',lat:null,lng:null,q:'',results:[]};
let lastLvl=null;
let seen=new Set(ls.get('sq-seen',[]));
let F={hrt:1,lc:'coffee',pick:null,cat:'coffee',title:'',note:'',place:'',lat:null,lng:null,q:'',results:[],when:'Whenever',pay:8};
let R={cat:'care',title:'',cost:'',lv:1,hearts:''};

/* ---------- map ---------- */
const MQ=matchMedia('(prefers-color-scheme: dark)');
let dark=THEME.follow?MQ.matches:THEME.mode==='dark';
function applyTheme(){
 const was=dark;dark=THEME.follow?MQ.matches:THEME.mode==='dark';
 if(THEME.follow)document.documentElement.removeAttribute('data-theme');else document.documentElement.dataset.theme=THEME.mode;
 document.getElementById('map').classList.toggle('night',MAPSTYLE==='v'||(MAPSTYLE==='vi'&&dark));
 if(was!==dark&&typeof map!=='undefined'&&MAPSTYLE==='vi')restyle();
}
MQ.addEventListener?.('change',()=>{if(THEME.follow)applyTheme()});
function restyle(){mapReady=false;map.setStyle(buildStyle(),{diff:false})}
function applyUI(){document.documentElement.style.setProperty('--ui',UI/100)}
/* keep the page scrollable past the bottom bar, whatever its real height (notch, UI size) */
const navRO=new ResizeObserver(()=>document.documentElement.style.setProperty('--navh',document.querySelector('.bnav').getBoundingClientRect().height+'px'));
navRO.observe(document.querySelector('.bnav'));
/* Map place icons, drawn like the mission pins: dark badge, coloured ring and line icon */
const dOf=k=>(IC[k].match(/d="([^"]+)"/)||[])[1]||'';
const PI={
 fuel:'M4 17V4h8v13M3 17h10M5.5 7h5M12 8h2l1.5 2v5a1 1 0 0 0 2 0V8l-2-2',
 smoke:'M2 12.5h13v3H2zM12 12.5v3M17 12.5v3M15.5 10c0-2 2-2 2-4M12.5 10c0-2 2-2 2-4',
 wash:'M3 16v-3l2-3h10l2 3v3zM6 13.5h.01M14 13.5h.01M7 2.5c0 1-1 1.5-1 2.5a1 1 0 0 0 2 0c0-1-1-1.5-1-2.5zM13 2.5c0 1-1 1.5-1 2.5a1 1 0 0 0 2 0c0-1-1-1.5-1-2.5z',
 bar:'M4 3h12l-6 7zM10 10v6M6.5 17h7',
 beer:'M4 6h9v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM13 8h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2M4 6c0-2 1.5-3 3-3 1 0 1.5.5 2 1 .5-.5 1-1 2-1 1.5 0 2 1 2 2',
 cart:'M2 3h2.5l2 9h9l1.5-6H5.5M8 16.5h.01M14 16.5h.01',
 pharm:'M8 3h4v5h5v4h-5v5H8v-5H3V8h5z',
 hospital:'M3 3h14v14H3zM10 6v8M6 10h8',
 tooth:'M6 3c-2 0-3 2-3 4 0 3 2 4 2 7 0 2 1 3 2 3s1-3 3-3 2 3 3 3 2-1 2-3c0-3 2-4 2-7 0-2-1-4-3-4-1.5 0-2.5 1-4 1S7.5 3 6 3z',
 bottle:'M8 2h4v4l1.5 2.5V18h-7V8.5L8 6zM6.5 11h7',
 flower:'M10 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 1 1 0-4.4M6 6.5a2 2 0 1 1 1.2 3.6M14 6.5a2 2 0 1 0-1.2 3.6M10 8v10M10 14c-1.5-2-4-2-5-1.5M10 15.5c1.5-2 4-2 5-1.5',
 post:'M3 5h14v10H3zM3 5l7 6 7-6',
 gym:'M2 10h16M4 7v6M6.5 5.5v9M16 7v6M13.5 5.5v9',
 bank:'M10 2v16M14 5.5C13 4 11.5 3.5 10 3.5 7.5 3.5 6 5 6 6.7c0 4 8 2.3 8 6.6 0 1.7-1.6 3.2-4 3.2-1.8 0-3.3-.7-4.2-2',
 parking:'M4 3h12v14H4zM8 14V6h3a2.5 2.5 0 0 1 0 5H8',
 school:'M1 8l9-4 9 4-9 4zM5 10v4c2 2 8 2 10 0v-4M18 8v5',
 book:'M3 4h5a2 2 0 0 1 2 2v11a2 2 0 0 0-2-2H3zM17 4h-5a2 2 0 0 0-2 2v11a2 2 0 0 1 2-2h5z',
 bed:'M2 16V5M2 12h16v4M18 12V10a2 2 0 0 0-2-2H9v4M5.5 10h.01',
 film:'M3 4h14v12H3zM7 4v12M13 4v12M3 8h4M3 12h4M13 8h4M13 12h4',
 music:'M8 15V4l9-2v11M8 15a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM17 13a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z',
 bus:'M4 3h12v11H4zM4 9h12M6 14v2M14 14v2M6.5 11.5h.01M13.5 11.5h.01',
 train:'M5 2h10v11H5zM5 8h10M7.5 10.5h.01M12.5 10.5h.01M7 13l-2 4M13 13l2 4',
 tree:'M10 18v-4M5 14h10L10 3z',
 swim:'M2 15c2-1.5 4-1.5 6 0s4 1.5 6 0 3-1 4-.5M2 11c2-1.5 4-1.5 6 0s4 1.5 6 0 3-1 4-.5M7 8l3-5 3 2',
 ball:'M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM2 10h16M10 2c3 3 3 13 0 16M10 2c-3 3-3 13 0 16',
 laundry:'M4 2h12v16H4zM4 6h12M10 15a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM6.5 4h.01',
 scissors:'M7 7l10 9M7 13l10-9M5 9a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5zM5 16a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z',
 bread:'M3 9c0-3 3-5 7-5s7 2 7 5v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM7 9v4M10 8v5M13 9v4',
 icecream:'M6 8a4 4 0 0 1 8 0zM6 8l4 10 4-10',
 burger:'M3 9a7 5 0 0 1 14 0zM3 12h14M4 15h12l-1 2H5z',
 museum:'M2 8l8-5 8 5zM4 8v8M8 8v8M12 8v8M16 8v8M2 17h16',
 worship:'M10 2v4M8 4h4M5 10l5-4 5 4v8H5zM9 18v-4h2v4',
 police:'M10 2l7 3v5c0 4-3 7-7 8-4-1-7-4-7-8V5z',
 hammer:'M12 3l5 5-2 2-5-5zM11 6l-8 8 3 3 8-8',
 phone:'M6 2h8v16H6zM9 15h2',
 paw:'M10 17c-3 0-5-1.5-5-3.5S7 9 10 9s5 2.5 5 4.5-2 3.5-5 3.5zM5 7.5h.01M8 4.5h.01M12 4.5h.01M15 7.5h.01',
 info:'M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM10 9v5M10 6h.01',
 gift:'M3 8h14v4H3zM4 12h12v6H4zM10 8v10M10 8C8 8 6 7 6 5.5S8 3 10 8zM10 8c2 0 4-1 4-2.5S12 3 10 8z',
 golf:'M6 18V3l9 3-9 3',
 anchor:'M10 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4M10 7v11M6 10h8M3 12c0 3 3 6 7 6s7-3 7-6',
 tent:'M2 17L10 4l8 13zM10 17v-5',
 office:'M3 6h14v11H3zM7 6V4h6v2M3 10h14',
 tool:'M14 2a4 4 0 0 0-3.8 5.3L3 14.5V17h2.5l7.2-7.2A4 4 0 1 0 14 2z'};
const POIS={
 'p-fuel':[PI.fuel,'#ffb347'],'p-wash':[PI.wash,'#5fb2ff'],'p-food':[dOf('food'),'#ff7aa8'],'p-burger':[PI.burger,'#ff7aa8'],'p-cafe':[dOf('coffee'),'#e0a36b'],
 'p-bakery':[PI.bread,'#e0a36b'],'p-icecream':[PI.icecream,'#ff9ed8'],'p-bar':[PI.bar,'#ffd84d'],'p-beer':[PI.beer,'#ffd84d'],'p-music':[PI.music,'#c78bff'],
 'p-clothes':[dOf('clean'),'#c78bff'],'p-cart':[PI.cart,'#5fd49a'],'p-smoke':[PI.smoke,'#b8bdd8'],'p-pharm':[PI.pharm,'#5fd49a'],'p-hospital':[PI.hospital,'#ff5f5f'],
 'p-dentist':[PI.tooth,'#9fe3ff'],'p-bottle':[PI.bottle,'#ffb347'],'p-flower':[PI.flower,'#ff8fd0'],'p-post':[PI.post,'#ff6b5f'],'p-gym':[PI.gym,'#5fb2ff'],
 'p-bank':[PI.bank,'#5fd49a'],'p-parking':[PI.parking,'#5fb2ff'],'p-school':[PI.school,'#ffd84d'],'p-book':[PI.book,'#e0a36b'],'p-hotel':[PI.bed,'#7fd6e0'],
 'p-film':[PI.film,'#ff8fd0'],'p-bus':[PI.bus,'#5fb2ff'],'p-train':[PI.train,'#5fb2ff'],'p-tree':[PI.tree,'#6fe08a'],'p-swim':[PI.swim,'#5fb2ff'],
 'p-ball':[PI.ball,'#6fe08a'],'p-laundry':[PI.laundry,'#9fe3ff'],'p-hair':[PI.scissors,'#ff8fd0'],'p-museum':[PI.museum,'#ffd84d'],'p-worship':[PI.worship,'#d8d8f0'],
 'p-police':[PI.police,'#5f8dff'],'p-hammer':[PI.hammer,'#ffb347'],'p-phone':[PI.phone,'#7fd6e0'],'p-pet':[PI.paw,'#e0a36b'],'p-info':[PI.info,'#7fd6e0'],
 'p-gift':[PI.gift,'#ff8fd0'],'p-golf':[PI.golf,'#6fe08a'],'p-harbor':[PI.anchor,'#5fb2ff'],'p-camp':[PI.tent,'#6fe08a'],'p-office':[PI.office,'#b8bdd8'],
 'p-repair':[PI.tool,'#ffb347'],'p-shop':[dOf('shop'),'#7fd6e0'],
 'p-home':[dOf('home'),'#ff5fa8'],'p-heart':[dOf('care'),'#ff5fa8'],'p-star':[dOf('other'),'#ffc83d'],'p-game':[dOf('game'),'#c78bff'],'p-car':[dOf('car'),'#5fb2ff'],'p-work':[PI.office,'#7fd6e0']};
const PLACE_ICONS=['p-home','p-heart','p-star','p-work','p-food','p-cafe','p-bar','p-bottle','p-cart','p-shop','p-clothes','p-smoke','p-fuel','p-wash','p-car','p-pharm','p-hospital','p-gym','p-flower','p-post','p-game','p-school','p-hotel','p-film','p-pet','p-hair','p-tree','p-swim'];
const pIcon=k=>{const [d,c]=POIS[k]||POIS['p-star'];return `<svg viewBox="0 0 20 20" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`};
/* subclass (the exact OSM tag) first, then the broader class */
const SUB={'tobacco':'p-smoke','e-cigarette':'p-smoke','car_wash':'p-wash','florist':'p-flower','clothes':'p-clothes','shoes':'p-clothes','boutique':'p-clothes','fashion':'p-clothes',
 'fitness_centre':'p-gym','fitness_station':'p-gym','sports_centre':'p-gym','gym':'p-gym','fast_food':'p-burger','food_court':'p-food','ice_cream':'p-icecream','bakery':'p-bakery','pastry':'p-bakery',
 'pub':'p-beer','biergarten':'p-beer','nightclub':'p-music','dentist':'p-dentist','doctors':'p-hospital','clinic':'p-hospital','hospital':'p-hospital','veterinary':'p-pet','pet':'p-pet',
 'hairdresser':'p-hair','beauty':'p-hair','barber':'p-hair','cosmetics':'p-hair','bank':'p-bank','atm':'p-bank','bureau_de_change':'p-bank','parking':'p-parking','parking_entrance':'p-parking',
 'cinema':'p-film','theatre':'p-film','books':'p-book','library':'p-book','hardware':'p-hammer','doityourself':'p-hammer','mobile_phone':'p-phone','electronics':'p-phone','computer':'p-phone',
 'gift':'p-gift','jewelry':'p-gift','toys':'p-gift','car_repair':'p-repair','car_parts':'p-repair','tyres':'p-repair','bicycle':'p-repair','car':'p-car','car_rental':'p-car',
 'laundry':'p-laundry','dry_cleaning':'p-laundry','supermarket':'p-cart','convenience':'p-cart','greengrocer':'p-cart','butcher':'p-cart','deli':'p-cart','alcohol':'p-bottle','wine':'p-bottle',
 'police':'p-police','place_of_worship':'p-worship','museum':'p-museum','gallery':'p-museum','swimming_pool':'p-swim','playground':'p-tree','pharmacy':'p-pharm','chemist':'p-pharm'};
const CLS={fuel:'p-fuel',restaurant:'p-food',fast_food:'p-burger',cafe:'p-cafe',bar:'p-bar',beer:'p-beer',music:'p-music',ice_cream:'p-icecream',bakery:'p-bakery',clothing_store:'p-clothes',
 grocery:'p-cart',alcohol_shop:'p-bottle',pharmacy:'p-pharm',hospital:'p-hospital',post:'p-post',library:'p-book',college:'p-school',school:'p-school',lodging:'p-hotel',bus:'p-bus',railway:'p-train',
 park:'p-tree',swimming:'p-swim',stadium:'p-ball',laundry:'p-laundry',art_gallery:'p-museum',attraction:'p-museum',castle:'p-museum',town_hall:'p-museum',atm:'p-bank',bank:'p-bank',
 car:'p-car',golf:'p-golf',harbor:'p-harbor',campsite:'p-camp',office:'p-office',cinema:'p-film',theatre:'p-film',dentist:'p-dentist',doctors:'p-hospital',police:'p-police',
 place_of_worship:'p-worship',hairdresser:'p-hair',parking:'p-parking',veterinary:'p-pet',shop:'p-shop'};
const POI_IMG=['let','sub',['match',['get','subclass'],...Object.entries(SUB).flatMap(([k,v])=>[k,v]),''],
 ['case',['!=',['var','sub'],''],['var','sub'],['match',['get','class'],...Object.entries(CLS).flatMap(([k,v])=>[k,v]),'none']]];
function drawPoi(id){
 const [d,col]=POIS[id],S=64,cv=document.createElement('canvas');cv.width=cv.height=S;const x=cv.getContext('2d');
 x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.arc(32,34,27,0,7);x.fill();
 x.fillStyle='#14162a';x.beginPath();x.arc(32,32,26,0,7);x.fill();
 x.strokeStyle=col;x.lineWidth=3.5;x.beginPath();x.arc(32,32,24,0,7);x.stroke();
 x.save();x.translate(14,14);x.scale(1.8,1.8);x.strokeStyle=col;x.lineWidth=2.1;x.lineCap='round';x.lineJoin='round';x.stroke(new Path2D(d));x.restore();
 return x.getImageData(0,0,S,S);
}
/* Map styles. Default: lavender blocks, white outlined roads, bright water and parks.
   Desert: a sun-baked tan radar look. Midnight: a dark grey city map. */
const PAL={
 vi:{bg:'#b7c0e6',res:'#adb7e0',com:'#a6b0dc',ind:'#9fa8d2',park:'#93cf8a',wood:'#7fbf78',sand:'#f2e4b8',water:'#5fa8f0',waterline:'#4a8fdc',bld:'#9aa5d6',
     path:'#d9def3',rail:'#8690c4',minor:'#f0f2fb',minorC:'#9aa4d2',major:'#ffffff',majorC:'#8992c6',motor:'#ffffff',motorC:'#7a83bb',road:'#2c335e',place:'#1c2148',halo:'#eef1fb'},
 viN:{bg:'#1b2040',res:'#1f2546',com:'#232a4e',ind:'#212645',park:'#1d4a3c',wood:'#1a4236',sand:'#4a4433',water:'#0c2a50',waterline:'#16407a',bld:'#2d3563',
     path:'#2f375f',rail:'#4b5590',minor:'#3b4479',minorC:'#141831',major:'#5a66a6',majorC:'#12162c',motor:'#8b7cc9',motorC:'#12162c',road:'#c3c9ee',place:'#e6e9ff',halo:'#1b2040'},
 sa:{bg:'#c8b78c',res:'#c0ae84',com:'#bcab83',ind:'#b0a07a',park:'#6f9a4a',wood:'#5e8a3f',sand:'#e2cf96',water:'#4d6f9a',waterline:'#3a5a85',bld:'#a5947a',
     path:'#ad9f7c',rail:'#6a6254',minor:'#8c8b86',minorC:'#5c5a52',major:'#6f6e6a',majorC:'#3f3e3a',motor:'#5b5a56',motorC:'#2e2d2a',road:'#2a2720',place:'#2a2416',halo:'#d8c9a0'},
 v:{bg:'#2c3034',res:'#30353a',com:'#33383d',ind:'#2e3236',park:'#3d5c3b',wood:'#34503a',sand:'#6b6450',water:'#2f5478',waterline:'#25405f',bld:'#474d55',
     path:'#454a50',rail:'#5a5f66',minor:'#62686f',minorC:'#1d2023',major:'#8d939a',majorC:'#1b1d20',motor:'#b9bec4',motorC:'#191b1e',road:'#e6e8ea',place:'#ffffff',halo:'#2c3034'}};
let MAPSTYLE=ls.get('sq-mapstyle','vi');
const pal=()=>MAPSTYLE==='vi'?(dark?PAL.viN:PAL.vi):PAL[MAPSTYLE];
function mix(a,b,t){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const x=p(a),y=p(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')}
function buildStyle(){
 const c=pal(),night=MAPSTYLE==='v'||(MAPSTYLE==='vi'&&dark);
 const cls=v=>['match',['get','class'],v,true,false];
 const w=(a,b,c2)=>['interpolate',['exponential',1.6],['zoom'],10,a,15,b,18,c2];
 const road=(id,classes,col,width,extra)=>({id,type:'line','source':'omt','source-layer':'transportation',filter:['all',cls(classes),['!=',['get','brunnel'],'tunnel']],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':col,'line-width':width,...(extra||{})}});
 return{version:8,light:{anchor:'viewport',color:'#ffffff',intensity:night?.25:.4,position:[1.3,200,35]},glyphs:'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources:{omt:{type:'vector',url:'https://tiles.openfreemap.org/planet'}},
  layers:[
   {id:'bg',type:'background',paint:{'background-color':c.bg}},
   {id:'res',type:'fill','source':'omt','source-layer':'landuse',filter:cls(['residential','suburb','neighbourhood']),paint:{'fill-color':c.res}},
   {id:'com',type:'fill','source':'omt','source-layer':'landuse',filter:cls(['commercial','retail']),paint:{'fill-color':c.com}},
   {id:'ind',type:'fill','source':'omt','source-layer':'landuse',filter:cls(['industrial','railway','garages']),paint:{'fill-color':c.ind}},
   {id:'park',type:'fill','source':'omt','source-layer':'park',paint:{'fill-color':c.park}},
   {id:'green',type:'fill','source':'omt','source-layer':'landcover',filter:cls(['grass','farmland']),paint:{'fill-color':c.park,'fill-opacity':.85}},
   {id:'wood',type:'fill','source':'omt','source-layer':'landcover',filter:cls(['wood']),paint:{'fill-color':c.wood}},
   {id:'sand',type:'fill','source':'omt','source-layer':'landcover',filter:cls(['sand']),paint:{'fill-color':c.sand}},
   {id:'pitch',type:'fill','source':'omt','source-layer':'landuse',filter:cls(['pitch','stadium','cemetery','playground']),paint:{'fill-color':c.park,'fill-opacity':.7}},
   {id:'water',type:'fill','source':'omt','source-layer':'water',paint:{'fill-color':c.water}},
   {id:'waterline',type:'line','source':'omt','source-layer':'water',paint:{'line-color':c.waterline,'line-width':['interpolate',['linear'],['zoom'],12,.5,17,2]}},
   {id:'waterway',type:'line','source':'omt','source-layer':'waterway',paint:{'line-color':c.water,'line-width':w(1,3,8)}},
   road('path',['path','track'],c.path,w(.2,1.2,3),{'line-dasharray':[2,1.5]}),
   road('rail',['rail','transit'],c.rail,w(.5,1.5,3),{'line-dasharray':[3,2]}),
   road('minorC',['minor','service','tertiary'],c.minorC,w(.6,5.6,17)),
   road('majorC',['primary','secondary','trunk'],c.majorC,w(1.6,9,26)),
   road('motorC',['motorway'],c.motorC,w(2,11.5,30)),
   road('minor',['minor','service','tertiary'],c.minor,w(.4,4,14)),
   road('major',['primary','secondary','trunk'],c.major,w(1.2,7,22)),
   road('motor',['motorway'],c.motor,w(1.6,9,26)),
   {id:'roadname',type:'symbol','source':'omt','source-layer':'transportation_name',minzoom:14,filter:cls(['primary','secondary','tertiary','minor','trunk','motorway']),
    layout:{'symbol-placement':'line','text-field':['get','name'],'text-font':['Noto Sans Bold'],'text-size':['interpolate',['linear'],['zoom'],14,9,18,13],'text-transform':'uppercase','text-letter-spacing':.08,'text-max-angle':30},
    paint:{'text-color':c.road,'text-halo-color':c.halo,'text-halo-width':1.4}},
   // buildings come after roads and road names, so in 3D they hide whatever is behind them
   {id:'bld',type:'fill-extrusion','source':'omt','source-layer':'building',minzoom:13,paint:{'fill-extrusion-color':c.bld,'fill-extrusion-height':['interpolate',['linear'],['zoom'],13,0,13.6,['coalesce',['get','render_height'],6]],'fill-extrusion-base':['coalesce',['get','render_min_height'],0],'fill-extrusion-opacity':SEE?.45:1,'fill-extrusion-vertical-gradient':true}},
   {id:'poi',type:'symbol','source':'omt','source-layer':'poi',minzoom:13.2,filter:['!=',POI_IMG,'none'],
    layout:{'icon-image':POI_IMG,'icon-size':['interpolate',['linear'],['zoom'],13.2,.6,15,.85,17,1],'symbol-sort-key':['get','rank'],'icon-padding':2,
     'text-field':['step',['zoom'],'',16.5,['get','name']],'text-font':['Noto Sans Bold'],'text-size':10,'text-offset':[0,1.5],'text-anchor':'top','text-optional':true,'text-max-width':7},
    paint:{'text-color':c.road,'text-halo-color':c.halo,'text-halo-width':1.4}},
   {id:'area',type:'symbol','source':'omt','source-layer':'place',filter:cls(['suburb','neighbourhood','town','village','city']),
    layout:{'text-field':['get','name'],'text-font':['Noto Sans Bold'],'text-size':['interpolate',['linear'],['zoom'],10,11,15,17],'text-transform':'uppercase','text-letter-spacing':.2,'text-max-width':8},
    paint:{'text-color':c.place,'text-halo-color':c.halo,'text-halo-width':2,'text-opacity':.85}}]};
}
const ML=window.maplibregl;
let TILT=ls.get('sq-3d',true);
const map=new ML.Map({container:'map',style:buildStyle(),center:[MELB[1],MELB[0]],zoom:15,pitch:TILT?55:0,maxPitch:65,attributionControl:{compact:true},dragRotate:true,pitchWithRotate:true,touchPitch:true});
map.on('styleimagemissing',e=>{if(POIS[e.id]&&!map.hasImage(e.id))map.addImage(e.id,drawPoi(e.id),{pixelRatio:2})});
applyTheme();applyUI();
const go=(ll,z)=>map.flyTo({center:[ll[1],ll[0]],zoom:z,speed:1.4});
let pins=[],meMarker=null;
function pinEl(q,cls,onClick){const el=document.createElement('div');el.innerHTML=`<div class="qpin ${cls}"><span class="ring"></span><span class="drop">${icon(q.cat)}</span>${q.pay!=null||q.hearts?`<span class="hb">${money(pay(q))}</span>`:''}</div>`;
 if(onClick)el.addEventListener('click',e=>{e.stopPropagation();onClick()});return el}
const addPin=(lat,lng,el,z)=>{el.style.zIndex=z||1;const m=new ML.Marker({element:el,anchor:'bottom'}).setLngLat([lng,lat]).addTo(map);pins.push(m)};

map.on('style.load',()=>{
 if(map.getSource('areas'))return;
 map.addSource('areas',{type:'geojson',data:{type:'FeatureCollection',features:[]}});
 map.addLayer({id:'area-fill',type:'fill',source:'areas',paint:{'fill-color':'#b45cff','fill-opacity':.3}},'roadname');
 map.addLayer({id:'area-line',type:'line',source:'areas',paint:{'line-color':'#b45cff','line-width':2,'line-opacity':.9}},'roadname');
 map.addSource('route',{type:'geojson',data:{type:'FeatureCollection',features:[]}});
 map.addLayer({id:'route-case',type:'line',source:'route',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#ffffff','line-width':['interpolate',['linear'],['zoom'],12,5,17,14]}},'roadname');
 map.addLayer({id:'route',type:'line',source:'route',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#c45cff','line-width':['interpolate',['linear'],['zoom'],12,3,17,9]}},'roadname');
 if(NAV.route)drawRoute();
 map.addSource('pbld',{type:'geojson',data:{type:'FeatureCollection',features:[]}});
 map.addLayer({id:'pbld',type:'fill-extrusion',source:'pbld',paint:{'fill-extrusion-color':'#ffd23f','fill-extrusion-height':['+',['get','h'],.6],'fill-extrusion-base':['get','b'],'fill-extrusion-opacity':1,'fill-extrusion-vertical-gradient':true}},'poi');
 map.addSource('mbld',{type:'geojson',data:{type:'FeatureCollection',features:[]}});
 map.addLayer({id:'mbld',type:'fill-extrusion',source:'mbld',paint:{'fill-extrusion-color':'#c46bff','fill-extrusion-height':['+',['get','h'],.8],'fill-extrusion-base':['get','b'],'fill-extrusion-opacity':1,'fill-extrusion-vertical-gradient':true}},'poi');
 mapReady=true;renderMap();purpleMap(!!inArea);
});
/* ---------- tap a map icon: enlarge it and show what the place is ---------- */
const TYPES={'p-fuel':['Petrol station','A service station for fuel, and usually snacks, drinks and car basics.'],'p-wash':['Car wash','Somewhere to get the car cleaned, inside and out.'],
 'p-food':['Restaurant','A sit-down restaurant serving meals.'],'p-burger':['Fast food','Quick takeaway food, good for a fast feed.'],'p-cafe':['Café','A café for coffee, tea and light meals.'],
 'p-bakery':['Bakery','Fresh bread, pastries and baked treats.'],'p-icecream':['Ice cream','Ice cream, gelato and frozen desserts.'],'p-bar':['Bar','A bar for drinks and a night out.'],
 'p-beer':['Pub','A pub with drinks and often a counter meal.'],'p-music':['Nightclub','A late-night venue for music and dancing.'],'p-clothes':['Clothes shop','Clothing, shoes and accessories.'],
 'p-cart':['Supermarket','Groceries and everyday essentials.'],'p-smoke':['Tobacco and vape shop','Tobacco, vapes and smoking accessories.'],'p-pharm':['Pharmacy','Medicines, prescriptions and health products.'],
 'p-hospital':['Medical centre','A hospital, clinic or GP for medical care.'],'p-dentist':['Dentist','Dental check-ups and treatment.'],'p-bottle':['Bottle shop','Beer, wine and spirits to take away.'],
 'p-flower':['Florist','Fresh flowers and bouquets. A safe bet for brownie points.'],'p-post':['Post office','Post, parcels and pick-ups.'],'p-gym':['Gym','A gym or fitness centre.'],
 'p-bank':['Bank or ATM','Banking and cash withdrawals.'],'p-parking':['Parking','Somewhere to park the car.'],'p-school':['School','A school, college or university.'],'p-book':['Books','A library or bookshop.'],
 'p-hotel':['Hotel','Accommodation for a night away.'],'p-film':['Cinema or theatre','Movies, shows and live performances.'],'p-bus':['Bus stop','A stop for local buses.'],'p-train':['Train station','A train or tram station.'],
 'p-tree':['Park','Green space for a walk, a picnic or some fresh air.'],'p-swim':['Pool','Swimming pool or aquatic centre.'],'p-ball':['Sports ground','A stadium or sports ground.'],
 'p-laundry':['Laundromat or dry cleaner','Washing, drying and dry cleaning.'],'p-hair':['Hair and beauty','Haircuts, styling and beauty treatments.'],'p-museum':['Attraction','A museum, gallery or local landmark.'],
 'p-worship':['Place of worship','A church, mosque, temple or other place of worship.'],'p-police':['Police station','Local police.'],'p-hammer':['Hardware store','Tools, paint and DIY supplies.'],
 'p-phone':['Electronics','Phones, computers and gadgets.'],'p-pet':['Pets and vet','Pet supplies or veterinary care.'],'p-info':['Information','Tourist or visitor information.'],'p-gift':['Gift shop','Gifts, jewellery and toys.'],
 'p-golf':['Golf','A golf course or driving range.'],'p-harbor':['Harbour','A harbour or marina.'],'p-camp':['Campsite','A place to camp.'],'p-office':['Office','An office or business.'],
 'p-repair':['Car repairs','Mechanics, tyres and car parts.'],'p-car':['Car dealer or rental','Cars to buy or hire.'],'p-shop':['Shop','A local shop.']};
const imgFor=p=>SUB[p.subclass]||CLS[p.class]||'p-shop';
const DAYS={Mo:'Mon',Tu:'Tue',We:'Wed',Th:'Thu',Fr:'Fri',Sa:'Sat',Su:'Sun',PH:'public holidays'};
const prettyHours=h=>h.replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su|PH)\b/g,m=>DAYS[m]).replace(/;\s*/g,' · ').replace(/,/g,', ');
let poiSel=null,poiMarker=null,poiInfo=null;
function closePoi(){poiSel=null;poiInfo=null;poiMarker?.remove();poiMarker=null;$('pcard').hidden=true}
async function openPoi(f){
 const p=f.properties,[lng,lat]=f.geometry.coordinates,key=imgFor(p),[label,generic]=TYPES[key]||TYPES['p-shop'];
 closePoi();const mine=poiSel={lat,lng,name:p.name||label,key};
 const [d,col]=POIS[key];const el=document.createElement('div');el.className='poi-big';el.style.setProperty('--c',col);el.innerHTML=`<svg viewBox="0 0 20 20" fill="none" stroke="${col}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
 poiMarker=new ML.Marker({element:el,anchor:'center'}).setLngLat([lng,lat]).addTo(map);
 poiInfo={label,desc:generic,addr:'',hours:'',web:'',src:''};renderPoi();
 if(!p.name)return;
 try{ // OpenStreetMap details for this exact spot, and the Wikipedia summary when the place has one
  const dl=.0015,u=`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&extratags=1&addressdetails=1&bounded=1&q=${encodeURIComponent(p.name)}&viewbox=${lng-dl},${lat+dl},${lng+dl},${lat-dl}`;
  const j=(await (await fetch(u)).json())[0];if(poiSel!==mine||!j)return;
  const x=j.extratags||{},a=j.address||{};
  poiInfo.addr=[[a.house_number,a.road].filter(Boolean).join(' '),a.suburb||a.town||a.city].filter(Boolean).join(', ');
  poiInfo.hours=x.opening_hours?prettyHours(x.opening_hours):'';poiInfo.web=/^https?:\/\//.test(x.website||x['contact:website']||'')?(x.website||x['contact:website']):'';
  const cuisine=x.cuisine?x.cuisine.split(';').map(c=>c.replace(/_/g,' ')).join(', '):'';
  if(x.description){poiInfo.desc=x.description;poiInfo.src='OpenStreetMap'}
  else if(cuisine)poiInfo.desc=generic.replace(/\.$/,'')+'. Serves '+cuisine+'.';
  if(x.brand&&!x.description)poiInfo.desc+=' Part of the '+x.brand+' chain.';
  renderPoi();
  const wp=x.wikipedia||'';const m=wp.match(/^([a-z-]+):(.+)$/);
  if(m){const w=await (await fetch(`https://${m[1]}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(m[2].replace(/ /g,'_'))}`)).json();
   if(poiSel===mine&&w.extract){poiInfo.desc=w.extract.split(/(?<=\.)\s/).slice(0,2).join(' ');poiInfo.src='Wikipedia';renderPoi()}}
 }catch(e){}
}
function renderPoi(){const c=$('pcard');if(!poiSel){c.hidden=true;return}c.hidden=false;const i=poiInfo,[d,col]=POIS[poiSel.key];c.style.setProperty('--c',col);
 c.innerHTML=`<button class="qx" data-do="closepoi" aria-label="Close">×</button>
 <div class="qhead"><span class="pbadge" style="--c:${col}"><svg viewBox="0 0 20 20" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg></span><div><p class="qt hud">${esc(poiSel.name)}</p><span class="ptype">${esc(i.label)}</span></div></div>
 <p class="qn">${esc(i.desc)}${i.src?` <span class="psrc">· ${esc(i.src)}</span>`:''}</p>
 ${i.hours?`<p class="phours">🕒 ${esc(i.hours)}</p>`:''}
 <div class="qp">${me?`<span class="dist">${fmtDist(km(me,[poiSel.lat,poiSel.lng]))}</span>`:''}${i.addr?`<span>${esc(i.addr)}</span>`:''}<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(poiSel.name)}%20${poiSel.lat},${poiSel.lng}" target="_blank" rel="noopener">Google Maps</a>${i.web?`<a href="${esc(i.web)}" target="_blank" rel="noopener">Website</a>`:''}</div>
 ${role==='blaise'?`<button class="btn wpbtn" data-do="poiquest">Make a quest here</button>`:''}`}

/* older places get their building filled in the first time it is on screen */
const tried=new Set();
map.on('moveend',()=>{if(!mapReady||map.getZoom()<14.5)return;const b=map.getBounds();
 for(const p of D.places){if(p.bld||tried.has(p.id)||!hasLL(p)||!b.contains([p.lng,p.lat]))continue;tried.add(p.id);pickBuilding(p.lat,p.lng).then(x=>{if(x)patch('places',p.id,{bld:x});else tried.delete(p.id)})}});
map.on('click',async e=>{
 if(!picking){const hit=map.queryRenderedFeatures([[e.point.x-8,e.point.y-8],[e.point.x+8,e.point.y+8]],{layers:['poi']})[0];
  if(hit){selId=null;render();openPoi(hit);return}
  closePoi();if(selId){selId=null;render()}return}
 const who=picking;picking=null;$('pickHint').hidden=true;
 const lat=+e.lngLat.lat.toFixed(6),lng=+e.lngLat.lng.toFixed(6);
 const T=who==='place'?P:F;
 if(who==='quest'){setQuestSpot(lat,lng,'Dropped pin');const name=await reverse(lat,lng);if(name&&F.lat===lat){F.place=name;render()}return}
 T.lat=lat;T.lng=lng;render();
 if(!P.name){const name=await reverse(lat,lng);if(name&&P.lat===lat&&!P.name){P.name=name.split(',')[0];render()}}
});

/* ---------- mission building: the building under (or closest to) the quest pin turns purple ---------- */
function mapIdle(){return new Promise(r=>{if(!map.isMoving()&&map.areTilesLoaded?.())return r();const t=setTimeout(r,4000);map.once('idle',()=>{clearTimeout(t);r()})})}
function inRing(x,y,ring){let c=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [xi,yi]=ring[i],[xj,yj]=ring[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
async function pickBuilding(lat,lng){
 try{
  if(!mapReady)return null;await mapIdle();if(map.getZoom()<14.5)return null;
  const pt=map.project([lng,lat]),R=36,fs=map.queryRenderedFeatures([[pt.x-R,pt.y-R],[pt.x+R,pt.y+R]],{layers:['bld']});
  let best=null,bd=1e9;const k=Math.cos(lat*Math.PI/180);
  for(const f of fs){const g=f.geometry;const polys=g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[];
   for(const p of polys){const ring=p[0];if(!ring||ring.length<4)continue;
    let d;if(inRing(lng,lat,ring))d=0;else{let sx=0,sy=0;ring.forEach(([x,y])=>{sx+=x;sy+=y});const cx=sx/ring.length,cy=sy/ring.length;d=Math.hypot((cx-lng)*k,cy-lat)}
    if(d<bd){bd=d;best={r:ring.map(([x,y])=>[+x.toFixed(6),+y.toFixed(6)]),h:+(f.properties.render_height||6),b:+(f.properties.render_min_height||0)}}}}
  return best&&best.r.length<=400?JSON.stringify(best):null;
 }catch(e){return null}
}
function bldFeature(json){try{const o=JSON.parse(json);return{type:'Feature',properties:{h:o.h,b:o.b},geometry:{type:'Polygon',coordinates:[o.r]}}}catch(e){return null}}
async function setQuestSpot(lat,lng,place){F.lat=lat;F.lng=lng;F.place=place;F.bld=null;F.results=[];render();
 const b=await pickBuilding(lat,lng);if(F.lat===lat&&F.lng===lng){F.bld=b;renderMap()}}

/* ---------- waypoint + live directions (OpenStreetMap routing) ---------- */
let NAV=ls.get('sq-nav',{qid:null,mode:'foot'});NAV.route=null;NAV.at=0;NAV.from=null;NAV.busy=false;NAV.follow=true;
const ARROW={left:'←','slight left':'↖','sharp left':'↙',right:'→','slight right':'↗','sharp right':'↘',straight:'↑',uturn:'↶'};
function instr(st){if(!st)return{a:'⚑',t:'Arrive at the mission'};const m=st.maneuver,mod=m.modifier||'straight',on=st.name?' onto '+st.name:'';
 if(m.type==='arrive')return{a:'⚑',t:'Arrive at the mission'};
 if(m.type==='roundabout'||m.type==='rotary'||m.type==='roundabout turn')return{a:'⟳',t:'At the roundabout, take exit '+(m.exit||1)+on};
 if(mod==='uturn')return{a:'↶',t:'Make a U-turn'+on};
 if(mod==='straight')return{a:'↑',t:'Continue straight'+on};
 const v=mod.startsWith('slight')?'Bear ':mod.startsWith('sharp')?'Turn sharp ':'Turn ';return{a:ARROW[mod]||'↑',t:v+mod.replace(/^(slight|sharp) /,'')+on}}
const fmtTime=sec=>{const m=Math.max(1,Math.round(sec/60));return m<60?m+' min':Math.floor(m/60)+' h '+(m%60)+' min'};
function navQuest(){return NAV.qid?openQ().find(q=>q.id===NAV.qid&&hasLL(q)):null}
function startNav(qid){NAV.qid=qid;NAV.route=null;NAV.follow=true;const q=navQuest();if(q)NAV.mode=me&&km(me,[q.lat,q.lng])>1.5?'car':'foot';ls.set('sq-nav',{qid,mode:NAV.mode});
 selId=null;if(!me)startLocate();navTick(true);render();toast('Waypoint set',q?q.title:'')}
function endNav(msg){NAV.qid=null;NAV.route=null;ls.set('sq-nav',{qid:null,mode:NAV.mode});drawRoute();renderNav();if(msg)toast(msg,'')}
async function navTick(force){
 const q=navQuest();if(!q){if(NAV.qid)endNav();return}
 if(!me){renderNav();return}
 const d=km(me,[q.lat,q.lng])*1000;if(d<=AREA){endNav('You\'ve arrived');return}
 const stale=!NAV.route||Date.now()-NAV.at>20000||(NAV.from&&km(me,NAV.from)>.04);
 if((force||stale)&&!NAV.busy){NAV.busy=true;
  try{const prof=NAV.mode==='car'?'routed-car':'routed-foot';
   const r=await fetch(`https://routing.openstreetmap.de/${prof}/route/v1/driving/${me[1]},${me[0]};${q.lng},${q.lat}?overview=full&geometries=geojson&steps=true`);
   const j=await r.json();if(j.routes?.[0]&&NAV.qid===q.id){NAV.route=j.routes[0];NAV.at=Date.now();NAV.from=me;drawRoute()}}
  catch(e){toast('Directions unavailable','Check your connection')}NAV.busy=false}
 if(NAV.follow&&screen==='home')map.easeTo({center:[me[1],me[0]],duration:600});
 renderNav();
}
function drawRoute(){if(!mapReady)return;map.getSource('route')?.setData(NAV.route&&NAV.qid?{type:'Feature',properties:{},geometry:NAV.route.geometry}:{type:'FeatureCollection',features:[]})}
function renderNav(){const el=$('navbar');const q=navQuest();document.body.classList.toggle('navving',!!q);
 if(!q){el.hidden=true;return}el.hidden=false;
 const r=NAV.route,steps=r?.legs?.[0]?.steps||[],nx=steps[1],ins=instr(nx);
 const toNext=nx&&me?fmtDist(km(me,[nx.maneuver.location[1],nx.maneuver.location[0]])):'';
 el.innerHTML=`<div class="nv-top"><span class="nv-a">${ins.a}</span><div><b class="hud">${r?esc(ins.t):'Finding a route…'}</b>${toNext?`<span>in ${toNext}</span>`:''}</div></div>
 <div class="nv-bot"><span><b>${r?fmtDist(r.distance/1000):'–'}</b> · ${r?fmtTime(r.duration):'–'} to ${esc(q.title)}</span>
 <span class="seg nv-mode"><button data-navmode="foot" aria-pressed="${NAV.mode==='foot'}">Walk</button><button data-navmode="car" aria-pressed="${NAV.mode==='car'}">Drive</button></span>
 <button class="btn red nv-end" data-do="endnav">End</button></div>`}
map.on('dragstart',()=>{NAV.follow=false});
map.on('mouseenter','poi',()=>{map.getCanvas().style.cursor='pointer'});map.on('mouseleave','poi',()=>{map.getCanvas().style.cursor=''});
setInterval(()=>{if(NAV.qid)navTick()},15000);

/* ---------- mission areas: 50 m circles; Angus's phone tracks when he's inside ---------- */
const AREA=50,WARN=3.5;
function circle(lat,lng,r){const pts=[],n=64,dy=r/111320,dx=r/(111320*Math.cos(lat*Math.PI/180));
 for(let i=0;i<=n;i++){const a=i/n*2*Math.PI;pts.push([lng+dx*Math.cos(a),lat+dy*Math.sin(a)])}
 return{type:'Feature',properties:{},geometry:{type:'Polygon',coordinates:[pts]}}}
function purpleMap(on){if(!mapReady)return;const c=pal(),t=on?.32:0,m=x=>mix(x,'#b45cff',t);
 try{map.setPaintProperty('bg','background-color',m(c.bg));map.setPaintProperty('res','fill-color',m(c.res));map.setPaintProperty('com','fill-color',m(c.com));
  map.setPaintProperty('major','line-color',m(c.major));map.setPaintProperty('minor','line-color',m(c.minor));map.setPaintProperty('bld','fill-extrusion-color',m(c.bld));
  map.setPaintProperty('area-fill','fill-opacity',on?.42:.3)}catch(e){}}
function checkArea(){
 if(role!=='angus'||!me){if(inArea)setArea(null);return}
 let best=null,bd=1e9;
 for(const q of openQ()){if(!hasLL(q))continue;const d=km(me,[q.lat,q.lng])*1000;if(d<bd){bd=d;best=q}}
 if(best&&bd<=AREA){
  if(!inArea||inArea.id!==best.id){setArea(best);toast('Mission area',best.title);warned=false;if(best.items?.length>1&&!sheetShown.has(best.id)){sheetShown.add(best.id);openSheet(best.id)}}
  if(bd>=AREA-WARN&&!warned){warned=true;navigator.vibrate?.(200);buzz('HEAVY');if(document.hidden)notify('Leaving mission area',best.title);$('areaTag').classList.add('warn');$('areaTag').textContent='Leaving mission area';}
  else if(bd<AREA-WARN-3&&warned){warned=false;$('areaTag').classList.remove('warn');$('areaTag').textContent='In mission area · '+best.title}
 }else if(inArea){const left=inArea;setArea(null);const still=openQ().some(q=>q.id===left.id);if(still)over('dead','Left mission area',left.title+' is still open')}
}
function setArea(q){inArea=q;document.body.classList.toggle('inmission',!!q);const t=$('areaTag');t.hidden=!q;t.classList.remove('warn');if(q)t.textContent='In mission area · '+q.title;purpleMap(!!q)}

function startLocate(){
 if(!navigator.geolocation){toast('No location','This browser can\'t share your location');return}
 $('locate').classList.add('on');
 navigator.geolocation.watchPosition(p=>{
  const first=!me;me=[p.coords.latitude,p.coords.longitude];ls.set('sq-loc',true);
  if(!meMarker){const el=document.createElement('div');el.className='me';el.style.zIndex=5;meMarker=new ML.Marker({element:el}).setLngLat([me[1],me[0]]).addTo(map)}else meMarker.setLngLat([me[1],me[0]]);
  if(first&&!fitted)go(me,15);
  renderCard();checkArea();shareLoc();if(NAV.qid)navTick();
 },e=>{$('locate').classList.remove('on');toast('Location is off','Allow location for sideCOOP in Settings')},{enableHighAccuracy:true,maximumAge:3000});
}
$('locate').onclick=()=>{NAV.follow=true;if(me)go(me,16);else startLocate()};
function set3d(on){TILT=on;ls.set('sq-3d',on);map.easeTo({pitch:on?55:0,duration:700});$('tilt').textContent=on?'2D':'3D'}
$('tilt').textContent=TILT?'2D':'3D';$('tilt').onclick=()=>set3d(!TILT);
map.on('rotate',()=>{const b=map.getBearing();$('compass').style.setProperty('--b',(-b)+'deg');$('compass').classList.toggle('off',Math.abs(b)<1)});
$('compass').onclick=()=>map.easeTo({bearing:0,duration:500});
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
 const xp=D.quests.filter(q=>q.status==='done').reduce((s,q)=>s+xpOf(q),0);
 const hEarned=D.quests.filter(q=>q.status==='done').reduce((s,q)=>s+heartsOf(q),0),hSpent=D.orders.filter(o=>o.status!=='declined').reduce((s,o)=>s+(+o.hearts||0),0);
 return{earned,fines,spent,bal:earned-fines-spent,hEarned,hSpent,hearts:hEarned-hSpent,...lvlOf(xp)};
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
function setSync(t){$('sync').innerHTML=`<span>${esc(t)}</span>${game&&!SOLO()?`<button id="invite">Invite ${esc(role==='angus'?NB():NA())}</button>`:''}`}

async function connect(){
 if(!firebaseConfig){store=local;metaLoaded=true;D={quests:[],orders:[],shop:[],places:[],presence:[],meta:[],...ls.get('sq-local-'+game,{})};setSync('Test mode: saved on this phone only');onData();return}
 setSync('Connecting…');
 const V='10.12.2',base=NATIVE?new URL('vendor/firebase/',location.href).href:`https://www.gstatic.com/firebasejs/${V}/`; // the app ships its own copy
 const [{initializeApp},authMod,fs]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
 const app=initializeApp(firebaseConfig);
 // inside the native app, skip the browser popup helpers Firebase Auth loads by default (they stall in iOS web views)
 const auth=NATIVE?authMod.initializeAuth(app,{persistence:authMod.indexedDBLocalPersistence}):authMod.getAuth(app);
 await authMod.signInAnonymously(auth);
 const db=fs.initializeFirestore(app,{localCache:fs.persistentLocalCache()});
 const col=c=>fs.collection(db,'games',game,c);
 store={
  put:(c,o)=>fs.setDoc(fs.doc(col(c),o.id),o),
  patch:(c,id,p)=>fs.updateDoc(fs.doc(col(c),id),p),
  del:(c,id)=>fs.deleteDoc(fs.doc(col(c),id))};
 const got=new Set();
 for(const c of ['quests','orders','shop','places','presence','meta']){
  fs.onSnapshot(col(c),snap=>{D[c]=snap.docs.map(d=>({...d.data(),id:d.id}));got.add(c);if(c==='meta'&&!snap.metadata.fromCache)metaLoaded=true;
   if(got.size===6)setSync(snap.metadata.fromCache?'Offline: changes will sync later':'Synced with both phones');onData()},
   e=>setSync('Sync problem: '+(e&&e.message||'reopen the app')));
 }
}

/* ---------- reacting to the other phone ---------- */
function onData(){
 N=D.meta.find(x=>x.id==='names')||null;
 $('rA').textContent="I'm "+NA();$('rB').textContent=(canP2()?'':'🔒 ')+"I'm "+NB();
 document.getElementById('roleBox').hidden=SOLO();
 if(metaLoaded&&role==='blaise'&&!canP2()){role='angus';ls.set('sq-role','angus');$('rA').setAttribute('aria-pressed','true');$('rB').setAttribute('aria-pressed','false')}
 if(metaLoaded&&wantP2&&N?.pw&&!SOLO()){wantP2=false;if(!canP2())openLock()}
 if($('invite'))$('invite').textContent='Invite '+(role==='angus'?NB():NA());
 if(metaLoaded&&game){if(!N)askSetup('full');else if(!SOLO()&&!N.pw)askSetup('pw');else if(setupKind!=='upgrade')$('names').hidden=true}
 const now={};D.quests.forEach(q=>now['q'+q.id]=q.status);D.orders.forEach(o=>now['o'+o.id]=o.status);
 if(prev){
  for(const q of D.quests){const was=prev['q'+q.id];if(was&&was!==q.status){
   if(q.status==='wasted'&&role==='angus')over('dead','Quest failed',q.title+' · −'+money(pay(q)*FINE));
   if(q.status==='done'&&role==='blaise')toast('Quest complete',q.title);}}
  for(const o of D.orders){const was=prev['o'+o.id];
   if(!was&&role==='blaise'&&o.createdAt>BOOT)toast(NA()+' bought a favour',o.title+' · '+money(o.cost));
   if(was&&was!==o.status&&role==='angus'){if(o.status==='delivered')toast('Favour delivered',o.title);if(o.status==='declined')toast('Favour declined, refunded',o.title)}}
 }
 if(role==='angus'){const fresh=D.quests.filter(q=>q.status==='new'&&!seen.has(q.id));
  if(fresh.length){const q=fresh.sort((a,b)=>b.createdAt-a.createdAt)[0];toast('New quest',q.title+' · '+money(pay(q)));if(document.hidden)notify('New quest from '+NB(),q.title+' · '+money(pay(q)));buzz('HEAVY');selId=q.id;fresh.forEach(f=>seen.add(f.id));ls.set('sq-seen',[...seen]);if(hasLL(q))go([q.lat,q.lng],15)}}
 const n=D.quests.filter(q=>q.status==='new').length;document.title=(role==='angus'&&n?`(${n}) `:'')+'sideCOOP';
 prev=now;render();checkArea();if(NAV.qid&&!navQuest())endNav();else if(NAV.qid&&role==='angus'&&!NAV.route)navTick(true);
}

/* ---------- rendering ---------- */
const STL={new:'New',active:'Accepted',done:'Complete',wasted:'Failed',pending:'To deliver',pendingSolo:'To claim',delivered:'Delivered',declined:'Declined'};
const ago=t=>{const m=Math.round((Date.now()-t)/60000);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'};
const openQ=()=>D.quests.filter(q=>q.status==='new'||q.status==='active').sort((a,b)=>b.createdAt-a.createdAt);
function qItem(q,acts){
 const amt=q.status==='wasted'?`<span class="price neg">−${money(pay(q)*FINE)}</span>`:`<span class="price">${money(pay(q))}${!SOLO()&&heartsOf(q)?`<b class="hcost">+${H(heartsOf(q))}</b>`:''}</span>`;
 const dist=me&&hasLL(q)&&(q.status==='new'||q.status==='active')?' · '+fmtDist(km(me,[q.lat,q.lng])):'';
 return `<div class="item${q.id===selId?' sel':''}" data-k="quests" data-id="${esc(q.id)}"><div class="ico">${icon(q.cat)}</div><div>
 <p class="it hud" data-sel="${esc(q.id)}">${esc(q.title)}</p>
 <p class="meta"><span class="st-chip c-${esc(q.status)}">${STL[q.status]||''}</span>${esc(q.when||'Whenever')}${q.place?' · '+esc(q.place):''}${dist} · ${ago(q.createdAt)}</p>
 ${q.note?`<p class="note">${esc(q.note)}</p>`:''}${q.items?.length?`<button class="btn ghost listbtn" data-sheet="${esc(q.id)}">🛒 Shopping list · ${q.items.filter(i=>i.done).length}/${q.items.length}</button>`:''}${acts?`<div class="acts">${acts}</div>`:''}</div>${amt}</div>`}
function oItem(o,acts){
 return `<div class="item" data-k="orders" data-id="${esc(o.id)}"><div class="ico">${icon(o.cat)}</div><div>
 <p class="it hud">${esc(o.title)}</p><p class="meta"><span class="st-chip c-${esc(o.status)}">${SOLO()&&o.status==='pending'?'To claim':SOLO()&&o.status==='delivered'?'Claimed':STL[o.status]||''}</span>${o.custom?'Custom request · ':''}${ago(o.createdAt)}</p>
 ${acts?`<div class="acts">${acts}</div>`:''}</div><span class="price${o.status==='declined'?'':' neg'}">${o.status==='declined'?'refunded':'−'+money(o.cost)}${o.hearts&&o.status!=='declined'?`<b class="hcost">−${H(o.hearts)}</b>`:''}</span></div>`}
const none=t=>`<div class="none">${t}</div>`;

const TABS={solo:[['log','Quest log'],['post','New quest'],['slist','Shopping list'],['orders','My rewards']],angus:[['log','Quest log'],['orders','My favours']],blaise:[['post','Post a quest'],['slist','Shopping list'],['mine','My quests'],['deliver','Favours to deliver']]};
const tabKey=()=>SOLO()?'solo':role;
function renderTabs(){
 const badge={log:D.quests.filter(q=>q.status==='new').length,deliver:D.orders.filter(o=>o.status==='pending').length};
 $('tabs').innerHTML=TABS[tabKey()].map(([k,n])=>`<button class="tab" role="tab" data-tab="${k}" aria-selected="${tab===k}">${n}${badge[k]?`<span class="n">${badge[k]}</span>`:''}</button>`).join('');
}
function renderMap(){
 pins.forEach(m=>m.remove());pins=[];
 const open=openQ();
 if(mapReady)map.getSource('areas')?.setData({type:'FeatureCollection',features:open.filter(hasLL).map(q=>circle(q.lat,q.lng,AREA))});
 if(mapReady)map.getSource('pbld')?.setData({type:'FeatureCollection',features:D.places.filter(p=>p.bld).map(p=>bldFeature(p.bld)).filter(Boolean)});
 if(mapReady){const bl=open.filter(q=>q.bld).map(q=>bldFeature(q.bld));if(role==='blaise'&&screen==='home'&&(tab==='post'||tab==='slist')&&F.bld)bl.push(bldFeature(F.bld));map.getSource('mbld')?.setData({type:'FeatureCollection',features:bl.filter(Boolean)})}
 for(const p of D.places){if(!hasLL(p))continue;const el=document.createElement('div');el.className='cpin';el.innerHTML=`<span class="cb" style="--c:${(POIS[p.icon]||POIS['p-star'])[1]}">${pIcon(p.icon)}</span><span class="cn">${esc(p.name)}</span>`;
  el.addEventListener('click',e=>{e.stopPropagation();toast('Saved place',p.name)});const m=new ML.Marker({element:el,anchor:'center'}).setLngLat([p.lng,p.lat]).addTo(map);pins.push(m)}
 if(screen==='places'&&P.lat!=null){const el=document.createElement('div');el.className='cpin draft';el.innerHTML=`<span class="cb" style="--c:${POIS[P.icon][1]}">${pIcon(P.icon)}</span><span class="cn">${esc(P.name||'New place')}</span>`;el.style.zIndex=6;pins.push(new ML.Marker({element:el,anchor:'center'}).setLngLat([P.lng,P.lat]).addTo(map))}
 for(const q of open){if(!hasLL(q))continue;
  addPin(q.lat,q.lng,pinEl(q,(q.id===selId?'sel ':'')+(q.status==='active'?'act':''),()=>{selId=q.id;closePoi();render()}),q.id===selId?3:1);
 }
 if(role==='blaise'&&screen==='home'&&(tab==='post'||tab==='slist')&&F.lat!=null)addPin(F.lat,F.lng,pinEl({cat:F.pick?F.cat:F.lc},'draft'),4);
 if(!fitted&&open.some(hasLL)){fitted=true;const pts=open.filter(hasLL).map(q=>[q.lng,q.lat]);if(me)pts.push([me[1],me[0]]);
  const b=pts.reduce((b,p)=>b.extend(p),new ML.LngLatBounds(pts[0],pts[0]));map.fitBounds(b,{padding:70,maxZoom:15,duration:0})}
}
function renderCard(){
 const s=openQ().find(q=>q.id===selId);
 if(!s){$('qcard').innerHTML=openQ().length?'':`<div class="empty-map"><span class="hud">${role==='angus'?'No quests. Free roam':'No open quests. Give him something to do'}</span></div>`;return}
 const d=me&&hasLL(s)?`<span class="dist">${fmtDist(km(me,[s.lat,s.lng]))}</span>`:'';
 const dir=hasLL(s)?`<a href="https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}" target="_blank" rel="noopener">Directions</a>`:'';
 const list=s.items?.length?`<button class="btn ghost listbtn" data-sheet="${esc(s.id)}">🛒 Shopping list · ${s.items.filter(i=>i.done).length}/${s.items.length}</button>`:'';
 $('qcard').innerHTML=`<div class="qcard"><button class="qx" data-do="closecard" aria-label="Close">×</button>${s.status==='new'?'<span class="tag hud">New quest</span>':''}<div class="qhead"><div class="ini hud">${esc(NB().slice(0,1))}</div><p class="qt hud">${esc(s.title)}</p></div>
  <p class="qa"><span>+${money(pay(s))}</span> <span class="xpt">+${xpOf(s)} XP</span>${!SOLO()&&heartsOf(s)?` <span class="hcol">+${H(heartsOf(s))}</span>`:''} · ${esc(NB())} will appreciate this</p>${s.note?`<p class="qn">${esc(s.note)}</p>`:''}
  <div class="qp">${d}<span>${esc(s.place||'Anywhere')} · ${esc(s.when||'Whenever')}</span>${dir}</div>${list}${role==='angus'&&hasLL(s)?`<button class="btn wpbtn" data-nav="${esc(s.id)}">${NAV.qid===s.id?'Waypoint set':'Set waypoint'}</button>`:''}</div>`;
}

function vLog(open,fin){
 return `<h2 class="hud">Quest log</h2><p class="sub">${SOLO()?'Do a quest, then mark it complete to get paid.':'Accept a quest, do it, then mark it complete to get paid.'} A failed quest costs you a quarter of its pay.</p>
 <div class="list">${open.length?open.map(q=>qItem(q,(hasLL(q)?`<button class="btn ghost" data-nav="${esc(q.id)}">${NAV.qid===q.id?'Waypoint set':'Waypoint'}</button>`:'')+(q.status==='new'?`<button class="btn" data-do="accept">Accept quest</button>`:`<button class="btn cashb" data-do="pass">Complete quest</button>`+(SOLO()?'<button class="btn ghost" data-do="waste">Give up</button>':'')))).join(''):none(SOLO()?'No quests yet. Add one from New quest.':'No active quests. Enjoy the free roam.')}</div>
 <h3 class="hud">Finished</h3><div class="list">${fin.length?fin.map(q=>qItem(q,'')).join(''):none('Nothing finished yet.')}</div>`;
}
const allShop=()=>(SOLO()?SOLO_SHOP:SHOP).map(([cat,title,cost,lv,hearts],i)=>({id:'s'+i,cat,title,cost,lv,hearts:hearts||0})).concat(D.shop.map(s=>({...s,custom:true})));
function shopCards(items,L){
 return items.map(it=>{const lv=it.lv||1,hn=+it.hearts||0,locked=L.lvl<lv,poor=L.bal<it.cost,shy=L.hearts<hn;
  const need=[poor?money(it.cost-L.bal):'',shy?H(hn-L.hearts):''].filter(Boolean).join(' + ');
  const btn=locked?`<button class="btn ghost" disabled>🔒 Unlocks at level ${lv}</button>`:`<button class="btn cashb" data-do="buy" ${need?'disabled':''}>${need?'Need '+need+' more':'Buy'}</button>`;
  return `<div class="item${locked?' locked':''}" data-shop="${esc(it.id)}"><div class="ico">${icon(it.cat)}</div><div><p class="it hud">${esc(it.title)}</p>
  <p class="meta">${lv>1?'Level '+lv+(it.custom?' · ':''):''}${it.custom?(SOLO()?'Your reward':'Added by '+esc(NB())):''}</p><div class="acts">${btn}</div></div><span class="price">${money(it.cost)}${hn?`<b class="hcost">+ ${H(hn)}</b>`:''}</span></div>`}).join('');
}
function vShop(L){
 const items=allShop();
 let h=`<h2 class="hud">Rewards shop</h2><p class="sub">${SOLO()?'Spend what you\'ve earned on rewards for yourself. Add your own below.':'Spend what you\'ve earned on favours from '+esc(NB())+'. They deliver them and mark them done.'}</p>
 <div class="lvcard"><b class="hud">Level ${L.lvl} · ${L.rank}</b><div class="xpbar big"><i style="width:${L.pct}%"></i></div><span>${L.nxt?`${L.xp} / ${L.nxt} XP · ${L.nxt-L.xp} XP to level ${L.lvl+1}`:`${L.xp} XP · max level`}</span></div>
 <div class="ledger"><div><b class="price">${money(L.bal)}</b><span>cash to spend</span></div>${SOLO()?`<div><b>${money(L.earned)}</b><span>earned</span></div>`:`<div><b class="hcol">${H(L.hearts)}</b><span>hearts to spend</span></div>`}<div><b>${money(L.spent+L.fines)}</b><span>spent and fined</span></div></div>`;
 for(const [k,n] of (SOLO()?SOLO_CATS:RCATS)){
  h+=`<h3 class="hud">${n}${k==='flame'&&!SOLO()?` <span class="hbal">${H(L.hearts)} to spend</span>`:''}</h3>${k==='flame'&&!SOLO()?`<p class="sub">Romance rewards cost hearts as well as cash. Earn hearts from quests ${esc(NB())} sets.</p>`:''}<div class="list">${shopCards(items.filter(i=>i.cat===k).sort((a,b)=>(a.lv||1)-(b.lv||1)||a.cost-b.cost),L)}</div>`;
 }
 if(SOLO())h+=`<h3 class="hud">Add your own reward</h3>`+rewardForm(L)+customList();
 else h+=`<h3 class="hud">Request a custom favour</h3><form class="box" id="customForm"><div><label for="cT">What do you want?</label><input type="text" id="cT" maxlength="70" required placeholder="Watch the footy with me, no complaints"></div>
 <div><label for="cC">What you'll pay</label><div class="money"><input type="number" id="cC" min="1" max="5000" inputmode="numeric" required placeholder="40"></div><p class="hint">${esc(NB())} can turn it down, and you'll get the cash back.</p></div>
 <div><button class="btn cashb" type="submit">Send request</button></div></form>`;
 return h;
}
function vOrders(){
 const os=[...D.orders].sort((a,b)=>b.createdAt-a.createdAt);
 return `<h2 class="hud">${SOLO()?'My rewards':'My favours'}</h2><p class="sub">${SOLO()?'Rewards you\'ve bought. Mark one claimed once you\'ve enjoyed it.':'Favours you\'ve bought. '+esc(NB())+' marks them delivered.'}</p><div class="list">${os.length?os.map(o=>oItem(o,SOLO()&&o.status==='pending'?'<button class="btn cashb" data-do="deliver">Mark claimed</button>':'')).join(''):none('Nothing bought yet. Do some quests, then hit the shop.')}</div>`;
}
function vPlaces(){
 const res=P.results.length?`<div class="results">${P.results.map((r,i)=>`<button type="button" data-pres="${i}">${esc(r.name)}</button>`).join('')}</div>`:'';
 return `<h2 class="hud">Places</h2><p class="sub">Pin your own spots to the map: home, her work, your favourite café. You both see them, and ${esc(NB())} can use them for quests.</p>
 <form class="box" id="pform" autocomplete="off">
  <div><label for="pN">Name</label><input type="text" id="pN" maxlength="40" required placeholder="Work" value="${esc(P.name)}"></div>
  <div><span class="lbl">Icon</span><div class="chips iconpick">${PLACE_ICONS.map(k=>`<button type="button" class="chip" data-pi="${k}" aria-pressed="${P.icon===k}" aria-label="${k.slice(2)}">${pIcon(k)}</button>`).join('')}</div></div>
  <div><label for="pQ">Location</label>
  ${P.lat==null?`<div class="where"><input type="search" id="pQ" maxlength="80" placeholder="Search an address" value="${esc(P.q)}" enterkeyhint="search"><button type="button" class="btn ghost" data-do="pfind">Find</button></div>
  <div class="acts" style="margin-top:8px"><button type="button" class="btn ghost" data-do="pdrop">Tap on map</button><button type="button" class="btn ghost" data-do="phere">Where I am</button></div>${res}`
  :`<div class="picked"><span>📍 Pinned on the map</span><button type="button" data-do="pclear">Change</button></div>`}</div>
  <div><button class="btn" type="submit">Save place</button></div></form>
 <h3 class="hud">Saved places</h3><div class="list">${D.places.length?D.places.map(p=>`<div class="item" data-k="places" data-id="${esc(p.id)}"><div class="ico">${pIcon(p.icon)}</div><div><p class="it hud" data-goto="${esc(p.id)}">${esc(p.name)}</p><div class="acts"><button class="btn ghost" data-do="del">Remove</button></div></div><span></span></div>`).join(''):none('No saved places yet.')}</div>`;
}
function locBlock(){
 const res=F.results.length?`<div class="results">${F.results.map((r,i)=>`<button type="button" data-res="${i}">${esc(r.name)}</button>`).join('')}</div>`:'';
 const saved=D.places.length?`<div class="chips" style="margin-top:8px">${D.places.map(p=>`<button type="button" class="chip" data-usep="${esc(p.id)}">${pIcon(p.icon)}${esc(p.name)}</button>`).join('')}</div>`:'';
 return F.lat==null?`<div class="where"><input type="search" id="fQ" maxlength="80" placeholder="Café, shop or address" value="${esc(F.q)}" enterkeyhint="search"><button type="button" class="btn ghost" data-do="find">Find</button></div>
   <div class="acts" style="margin-top:8px"><button type="button" class="btn ghost" data-do="droppin">Tap on map</button><button type="button" class="btn ghost" data-do="here">Where I am</button></div>${res}${saved}`
  :`<div class="picked"><span>📍 ${esc(F.place)}</span><button type="button" data-do="clearplace">Change</button></div>`;
}
/* Shopping list: Blaise types every item herself; it goes to Angus as one shopping quest with a checklist */
const slPay=()=>Math.max(15,10+S.items.length*2);
function vSList(){
 return `<h2 class="hud">Shopping list</h2><p class="sub">Add each item, then send it as one shopping quest. ${SOLO()?'You get':esc(NA())+' gets'} a checklist, and it pops up when he walks into the shop's mission area.</p>
 <form class="box" id="sform" autocomplete="off">
  <div><label for="sT">List name</label><input type="text" id="sT" maxlength="50" placeholder="Big shop" value="${esc(S.title)}"></div>
  <div><label for="sI">Items</label><div class="where"><input type="text" id="sI" maxlength="60" placeholder="Oat milk (the barista one)" enterkeyhint="done"><button type="button" class="btn ghost" data-do="sadd">Add</button></div>
   <ul class="slist">${S.items.map((t,i)=>`<li><span>${esc(t)}</span><button type="button" data-sdel="${i}" aria-label="Remove ${esc(t)}">×</button></li>`).join('')}</ul>
   ${S.items.length?`<p class="hint">${S.items.length} item${S.items.length>1?'s':''}</p>`:'<p class="hint">No items yet.</p>'}</div>
  <div><label for="sN">${SOLO()?'Note':'Note for '+esc(NA())}</label><textarea id="sN" maxlength="200" placeholder="Check the use-by dates">${esc(S.note)}</textarea></div>
  <div><label for="fQ">Which shop</label>${locBlock()}<p class="hint">Optional, but the list only pops up automatically if the quest has a location.</p></div>
  <div><label for="sM">Pay</label><div class="money"><input type="number" id="sM" min="1" max="2000" inputmode="numeric" value="${esc(S.pay||slPay())}"></div><p class="hint">Suggested ${money(slPay())} for ${S.items.length} item${S.items.length===1?'':'s'}.</p></div>
  <div><button class="btn" type="submit" ${S.items.length?'':'disabled'}>${SOLO()?'Save list':'Send list to '+esc(NA())}</button></div></form>`;
}
function vPost(){
 if(!qcats().some(c=>c[0]===F.lc))F.lc=qcats()[0][0];
 const lib=qlib().filter(l=>l[0]===F.lc);
 return `<h2 class="hud">${SOLO()?'New quest':'Post a quest for '+esc(NA())}</h2><p class="sub">Pick one from the list or write your own. Pay is roughly what you'd pay someone to do it.</p>
 <div class="chips" style="margin-bottom:12px">${qcats().map(([k,n])=>`<button class="chip" data-lc="${k}" aria-pressed="${F.lc===k}">${icon(k)}${n}</button>`).join('')}</div>
 <div class="lib">${lib.map(([c,t,p])=>`<button data-lib="${esc(t)}" aria-pressed="${F.pick===t}"><span>${esc(t)}</span><span class="price">${money(p)}</span></button>`).join('')}<button data-lib="" aria-pressed="${F.pick===''}"><span>Write your own…</span><span class="price">$?</span></button></div>
 <form class="box" id="qform" autocomplete="off">
  <div><label for="fT">Quest</label><input type="text" id="fT" maxlength="60" required placeholder="Bring her coffee" value="${esc(F.title)}"></div>
  <div><label for="fN">${SOLO()?'Note':'Note for '+esc(NA())}</label><textarea id="fN" maxlength="200" placeholder="Iced americano please. I'm so tired">${esc(F.note)}</textarea></div>
  <div><label for="fQ">Where</label>
   ${locBlock()}${F.lat==null?'<p class="hint">Optional. Leave it empty for jobs at home.</p>':''}
  </div>
  <div class="row2"><div><label for="fM">Pay</label><div class="money"><input type="number" id="fM" min="1" max="2000" inputmode="numeric" required value="${esc(F.pay)}"></div></div>
  ${SOLO()?'':`<div><span class="lbl">Hearts</span><div class="chips">${[0,1,2,3].map(n=>`<button type="button" class="chip hchip" data-hrt="${n}" aria-pressed="${F.hrt===n}">${n?'♥'.repeat(n):'None'}</button>`).join('')}</div><p class="hint">Hearts unlock Romance rewards. Give more for the sweet stuff.</p></div>`}
  <div><span class="lbl">When</span><div class="chips">${['Whenever','Today','Tonight','ASAP'].map(w=>`<button type="button" class="chip" data-when="${w}" aria-pressed="${F.when===w}">${w}</button>`).join('')}</div></div></div>
  <div><button class="btn" type="submit">Send quest</button></div></form>`;
}
function vMine(open,fin){
 const all=[...open,...fin];
 return `<h2 class="hud">Your quests</h2><p class="sub">Mark a quest failed if it wasn't done properly. That costs a quarter of the pay.</p><div class="list">${all.length?all.map(q=>qItem(q,(q.status==='new'||q.status==='active')?`<button class="btn red" data-do="waste">Mark failed</button><button class="btn ghost" data-do="del">Cancel</button>`:`<button class="btn ghost" data-do="del">Remove</button>`)).join(''):none('No quests yet.')}</div>`;
}
function vDeliver(){
 const os=[...D.orders].sort((a,b)=>(a.status==='pending'?0:1)-(b.status==='pending'?0:1)||b.createdAt-a.createdAt);
 return `<h2 class="hud">Favours to deliver</h2><p class="sub">Things ${esc(NA())} has paid for. Decline one to refund it.</p><div class="list">${os.length?os.map(o=>oItem(o,o.status==='pending'?`<button class="btn cashb" data-do="deliver">Delivered</button><button class="btn ghost" data-do="decline">Decline</button>`:'')).join(''):none('Nothing owed. For now.')}</div>`;
}
function rewardForm(L){
 return `<form class="box" id="rform"><div><span class="lbl">Section</span><div class="chips">${(SOLO()?SOLO_CATS:RCATS).map(([k,n])=>`<button type="button" class="chip" data-rc="${k}" aria-pressed="${R.cat===k}">${icon(k)}${n}</button>`).join('')}</div></div>
 <div class="row2"><div><label for="rT">Reward</label><input type="text" id="rT" maxlength="70" required placeholder="${SOLO()?'New sneakers':'Movie night, my treat'}" value="${esc(R.title)}"></div>
 <div><label for="rC">Price</label><div class="money"><input type="number" id="rC" min="1" max="5000" inputmode="numeric" required placeholder="35" value="${esc(R.cost)}"></div></div></div>
 ${R.cat==='flame'&&!SOLO()?`<div><label for="rH">Hearts needed</label><input type="number" id="rH" min="0" max="99" inputmode="numeric" placeholder="5" value="${esc(R.hearts)}"><p class="hint">Romance rewards cost hearts as well as cash.</p></div>`:''}
 <div><span class="lbl">Unlocks at level</span><div class="chips">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<button type="button" class="chip" data-rl="${n}" aria-pressed="${R.lv===n}">${n}</button>`).join('')}</div><p class="hint">${SOLO()?'You are':esc(NA())+' is'} level ${L.lvl} right now.</p></div>
 <div><button class="btn" type="submit">Add to shop</button></div></form>`}
function customList(){return `<h3 class="hud">${SOLO()?'Your rewards':'Your added rewards'}</h3><div class="list">${D.shop.length?D.shop.map(s=>`<div class="item" data-k="shop" data-id="${esc(s.id)}"><div class="ico">${icon(s.cat)}</div><div><p class="it hud">${esc(s.title)}</p><p class="meta">Level ${s.lv||1}</p><div class="acts"><button class="btn ghost" data-do="del">Remove</button></div></div><span class="price">${money(s.cost)}${s.hearts?`<b class="hcost">+ ${H(s.hearts)}</b>`:''}</span></div>`).join(''):none('None added yet.')}</div>`}
function vRewards(L){
 return `<h2 class="hud">Shop items</h2><p class="sub">Add your own rewards for ${esc(NA())} to save up for. They have ${money(L.bal)} right now.</p>`+rewardForm(L)+customList();
}

function angusWhere(){
 const p=D.presence.find(x=>x.id==='angus');
 if(!p||!p.addr)return `<div class="whereis"><b class="hud">Where's ${esc(NA())}</b><span>No location shared yet. It updates while they have the app open.</span></div>`;
 return `<div class="whereis"><b class="hud">Where's ${esc(NA())}</b><span>Near ${esc(p.addr)} · ${ago(p.at)}</span></div>`;
}
function vList(open,fin,L){
 const pend=D.orders.filter(o=>o.status==='pending');
 const qa=role==='angus'?q=>(hasLL(q)?`<button class="btn ghost" data-nav="${esc(q.id)}">${NAV.qid===q.id?'Waypoint set':'Waypoint'}</button>`:'')+(q.status==='new'?`<button class="btn" data-do="accept">Accept quest</button>`:`<button class="btn cashb" data-do="pass">Complete quest</button>`)
  :q=>`<button class="btn red" data-do="waste">Mark failed</button><button class="btn ghost" data-do="del">Cancel</button>`;
 return `<h2 class="hud">Everything</h2><p class="sub">All quests, favours and places in one list.</p>
 ${role==='blaise'?angusWhere():''}
 <div class="ledger"><div><b class="price">${money(L.bal)}</b><span>${esc(NA())}'s cash</span></div><div><b>Lvl ${L.lvl}</b><span>${esc(L.rank)}</span></div><div><b>${open.length}</b><span>open quests</span></div></div>
 <h3 class="hud">Open quests</h3><div class="list">${open.length?open.map(q=>qItem(q,qa(q))).join(''):none('No open quests.')}</div>
 <h3 class="hud">Favours owed</h3><div class="list">${pend.length?pend.map(o=>oItem(o,role==='blaise'?`<button class="btn cashb" data-do="deliver">Delivered</button><button class="btn ghost" data-do="decline">Decline</button>`:'')).join(''):none('Nothing owed.')}</div>
 <h3 class="hud">Places</h3><div class="list">${D.places.length?D.places.map(p=>`<div class="item"><div class="ico">${pIcon(p.icon)}</div><div><p class="it hud">${esc(p.name)}</p></div><span></span></div>`).join(''):none('No saved places.')}</div>
 <h3 class="hud">Finished</h3><div class="list">${fin.length?fin.slice(0,30).map(q=>qItem(q,'')).join(''):none('Nothing finished yet.')}</div>`;
}
function helpHTML(){const A=esc(NA()),B=esc(NB()),solo=SOLO();const H=(t,b)=>`<details><summary>${t}</summary><div>${b}</div></details>`;
 const map=H('The map',`<ul><li><b>Purple building</b>: a quest is there. <b>Yellow building</b>: a saved place. Tap any shop or café icon to see what it is, with hours when known.</li><li><b>2D / 3D</b> button: flat or tilted view. Drag up or down with two fingers to tilt.</li><li>Twist with two fingers to rotate. The compass button turns the map back to north.</li><li>◎ shows where you are and makes the map follow you during directions.</li><li><b>Places</b> (bottom bar): pin your own spots with an icon.</li></ul>`);
 const cash=H('Cash, XP and levels',`<ul><li>Each completed quest pays its cash and gives XP equal to the pay plus 5.</li><li>There are 10 levels, from Errand Boy to Main Character. Higher levels unlock better rewards.</li><li>A failed quest costs a quarter of its pay. XP is never taken away.</li>${solo?'':`<li><b>Hearts</b> (♥) are a second currency. ${B} gives 0–3 hearts on each quest, and Romance rewards cost hearts as well as cash.</li>`}</ul>`);
 const settings=H('Settings',`<ul><li><b>Game mode</b>: 1 player or 2 players. Progress stays when you switch.</li><li><b>UI size</b>, <b>Theme</b> (light, dark or follow the phone), <b>Map style</b> (Default, Desert or Midnight) and <b>3D buildings</b> (solid or see-through).</li>${solo?'':`<li><b>${B}'s tab</b>: unlock or lock it on this phone.</li><li><b>Location sharing</b> (${A} only): shows ${B} your street and suburb, never your exact spot.</li>`}<li><b>Restart progress</b>: clears quests, rewards, cash and XP. You can keep or change the names and mode.</li></ul>`);
 const trouble=H('Troubleshooting',`<ul><li><b>Map or location not working</b>: allow location for Safari or the app in your phone's Settings.</li>${solo?'':`<li><b>Changes not showing on the other phone</b>: check the top says <b>Synced with both phones</b>, then reopen the app.</li><li><b>Forgot ${B}'s password</b>: restart progress (you can keep the names), then set a new one.</li>`}<li><b>Lost your game after adding to home screen</b>: open the invite link again from inside the home-screen app.</li><li>Location, directions and mission areas only work while the app is open.</li></ul>`);
 const setup=H('Getting set up',`<ol><li>Open the app in <b>Safari</b> (iPhone) or <b>Chrome</b> (Android) and tap <b>Start a new game</b>.</li><li>Choose <b>1 player</b> or <b>2 players</b> and enter the names.${solo?'':` In 2 players, ${B} also picks a password that locks their tab.`}</li><li>Add it to your home screen: Share → <b>Add to Home Screen</b> on iPhone, or ⋮ → <b>Install app</b> on Android. Use that icon from then on.</li>${solo?'':`<li>Tap <b>Invite</b> at the top and send the link, or give ${B} the game code from Settings to enter under <b>Join a game</b>. They enter their password once.</li>`}<li>Tap ◎ on the map and allow location.</li></ol>`);
 if(solo)return setup+H('Playing solo',`<ul><li><b>New quest</b>: pick from the list or write your own, set the pay and choose where. It goes straight into your quest log.</li><li><b>Shopping list</b>: add items and pick the shop. The checklist pops up when you get there.</li><li>Tap <b>Complete quest</b> when it's done, or <b>Give up</b> if you won't get to it.</li><li><b>Shop</b>: spend your cash on rewards for yourself, or add your own rewards and pick the level they unlock at.</li><li><b>My rewards</b>: tick a reward off as claimed once you've enjoyed it.</li><li><b>Set waypoint</b> gives you live directions to a quest.</li></ul>`)+map+cash+settings+trouble;
 return setup
 +H(`For ${B}: setting quests`,`<ul><li>Your tab is locked with your password. ${A} can only see it if you tell them.</li><li><b>Post a quest</b>: pick one from the list or write your own, add a note, set the pay and choose where. The building there turns purple.</li><li><b>Shopping list</b>: type each item and pick the shop. ${A} gets a checklist that pops up when they reach the shop.</li><li><b>My quests</b>: mark a quest <b>failed</b> if it wasn't done properly (${A} loses a quarter of the pay), or cancel it.</li><li><b>Favours to deliver</b>: tick off rewards ${A} has bought, or decline one to refund it.</li><li><b>Shop</b> (bottom bar): add your own rewards and choose the level they unlock at.</li></ul>`)
 +H(`For ${A}: doing quests`,`<ul><li>New quests drop onto the map as pins. Tap a pin for details, and tap the map to close it.</li><li><b>Accept quest</b>, do it, then <b>Complete quest</b> to get paid cash and XP.</li><li><b>Set waypoint</b> draws a route with turn-by-turn directions. Switch Walk or Drive, or tap End.</li><li>Each quest has a 50 m mission area. Inside it the app turns purple, and you're warned near the edge.</li><li>Spend cash in the <b>Shop</b>. Higher levels unlock more, including the Romance rewards.</li><li><b>My favours</b> shows what you've bought and whether it's been delivered.</li></ul>`)
 +map+cash+settings+trouble;
}
function vSettings(){
 return `<h2 class="hud">Settings</h2><p class="sub">These apply to this phone only, apart from game mode and restarting progress.</p>
 <div class="set">
  <div class="srow"><span class="lbl">Game mode</span>
   <div class="seg" role="group" aria-label="Game mode"><button data-gmode="solo" aria-pressed="${SOLO()}">1 player</button><button data-gmode="duo" aria-pressed="${!SOLO()}">2 players</button></div>
   <p class="hint">${SOLO()?'Set your own quests and reward yourself.':esc(NA())+' does the quests, '+esc(NB())+' sets them.'} Your progress stays when you switch.</p></div>
  ${!SOLO()?`<div class="srow"><span class="lbl">${esc(NB())}'s tab</span>${canP2()?`<p class="hint">Unlocked on this phone${DEV?' (developer mode)':''}.</p>${DEV?'':'<button class="btn ghost" data-do="relock">Lock it on this phone</button>'}`:`<p class="hint">Locked. Enter ${esc(NB())}'s password to open both tabs on this phone.</p><button class="btn ghost" data-do="unlock">Enter password</button>`}</div>`:''}
  <div class="srow"><label for="uiS">UI size</label><div class="slider"><span>A</span><input type="range" id="uiS" min="80" max="130" step="5" value="${UI}"><span class="big">A</span><b id="uiV">${UI}%</b></div></div>
  <div class="srow"><span class="lbl">Theme</span>
   <div class="seg" role="group" aria-label="Theme"><button data-theme-pick="light" aria-pressed="${!THEME.follow&&THEME.mode==='light'}" ${THEME.follow?'disabled':''}>☀️ Light</button><button data-theme-pick="dark" aria-pressed="${!THEME.follow&&THEME.mode==='dark'}" ${THEME.follow?'disabled':''}>🌙 Dark</button></div>
   <label class="tick"><input type="checkbox" id="followDev" ${THEME.follow?'checked':''}> Follow device setting</label></div>
  ${role==='angus'&&!SOLO()?`<div class="srow"><span class="lbl">Location sharing</span><label class="tick"><input type="checkbox" id="shareLoc" ${SHARE?'checked':''}> Show ${esc(NB())} my rough location (street and suburb, never the exact spot)</label><p class="hint">Only updates while the app is open.</p></div>`:''}
  <div class="srow"><span class="lbl">Map style</span>
   <div class="seg seg3" role="group" aria-label="Map style">${[['vi','Default'],['sa','Desert'],['v','Midnight']].map(([k,n])=>`<button data-mapstyle="${k}" aria-pressed="${MAPSTYLE===k}">${n}</button>`).join('')}</div>
   <p class="hint">Default follows light and dark mode. Desert and Midnight look the same in both.</p></div>
  <div class="srow"><span class="lbl">3D buildings</span>
   <div class="seg" role="group" aria-label="Buildings"><button data-see="0" aria-pressed="${!SEE}">Solid</button><button data-see="1" aria-pressed="${SEE}">See-through</button></div>
   <p class="hint">See-through lets you spot streets and pins behind tall buildings.</p></div>
  ${!SOLO()?'<div class="srow"><span class="lbl">Invite</span><button class="btn ghost" id="invite2">Send the invite link again</button></div>':''}
  <div class="srow help"><span class="lbl">Help</span>${helpHTML()}</div>
  ${NATIVE?'':`<div class="srow"><span class="lbl">Developer test mode</span>${DEV?`<p class="hint">On. Both tabs are open on this phone.</p><button class="btn ghost" data-do="devoff">Turn off</button>`
   :`<div class="where"><input type="password" id="devP" placeholder="Developer password" autocomplete="off"><button class="btn ghost" data-do="devon">Turn on</button></div><p class="err" id="devErr" hidden>That password isn't right.</p>`}</div>`}
  ${!SOLO()?`<div class="srow"><span class="lbl">Game code</span><p class="hint">The other player can enter this under <b>Join a game</b>.</p><div class="where"><input type="text" readonly value="${esc(game||'')}" id="codeBox"><button class="btn ghost" data-do="copycode">Copy</button></div></div>`:''}
  <div class="srow"><span class="lbl">Privacy</span><p class="hint"><a href="${WEB_URL}privacy.html" target="_blank" rel="noopener">Privacy policy</a> · <a href="${WEB_URL}support.html" target="_blank" rel="noopener">Help and support</a></p></div>
  <div class="srow danger"><span class="lbl">Delete my data</span><p class="hint">Permanently deletes this game: quests, rewards, places, names and location${SOLO()?'':', for both players'}. Then the app starts fresh.</p><button class="btn red" data-do="wipe">Delete my data</button></div>
  <div class="srow danger"><span class="lbl">Restart progress</span><p class="hint">Deletes every quest and favour, and resets cash and XP to zero for both of you. Saved places and shop items stay.</p><button class="btn red" data-do="restart">Restart progress</button></div>
 </div>`;
}
const TYPING=['codeBox','joinCode','rH','devP','fT','fN','fQ','fM','rT','rC','cT','cC','pN','pQ','sT','sI','sN','sM','uiS'];
function render(force){
 const L=ledger();$('lvl').textContent=L.lvl;$('rank').textContent=L.rank;$('xpfill').style.width=L.pct+'%';
 if(store&&lastLvl!==null&&L.lvl>lastLvl&&role==='angus')setTimeout(()=>over('pass','Level up','Level '+L.lvl+' · '+L.rank+' · New rewards unlocked'),2600);
 if(store)lastLvl=L.lvl;
 $('cash').textContent=Math.round(L.bal).toLocaleString('en-AU');$('hearts').textContent=L.hearts;$('heartBox').hidden=SOLO();$('cash').parentElement.style.color=L.bal<0?'var(--red)':'';
 const open=openQ();
 const fin=D.quests.filter(q=>q.status==='done'||q.status==='wasted').sort((a,b)=>(b.doneAt||b.createdAt)-(a.doneAt||a.createdAt));
 if(selId&&!open.find(q=>q.id===selId))selId=null;
 if(!TABS[tabKey()].some(t=>t[0]===tab))tab=TABS[tabKey()][0][0];
 document.body.dataset.view=screen;
 document.querySelectorAll('[data-screen]').forEach(b=>b.setAttribute('aria-current',b.dataset.screen===screen?'page':'false'));
 const badge=D.quests.filter(q=>q.status==='new').length;$('homeBadge').textContent=role==='angus'&&badge?badge:'';
 const aw=D.presence.find(x=>x.id==='angus');$('angusLoc').hidden=!(role==='blaise'&&aw&&aw.addr&&screen==='home');if(aw&&aw.addr)$('angusLoc').textContent=NA()+' · near '+aw.addr+' · '+ago(aw.at);
 if(screen==='home'||screen==='places')requestAnimationFrame(()=>map.resize());
 renderMap();renderCard();renderTabs();if(sheetId)renderSheet();
 if(!force&&TYPING.includes(document.activeElement?.id))return; // don't wipe a form mid-typing
 const v=screen==='home'?{log:()=>vLog(open,fin),orders:vOrders,post:vPost,slist:vSList,mine:()=>vMine(open,fin),deliver:vDeliver}[tab]
  :{list:()=>vList(open,fin,L),places:vPlaces,shop:()=>role==='angus'?vShop(L):vRewards(L),settings:vSettings}[screen];
 $('view').innerHTML=v();
}

/* ---------- events ---------- */
function setRole(r){if(r==='blaise'&&!canP2()){if(!SOLO()&&N?.pw)openLock();r='angus'}role=r;ls.set('sq-role',r);$('rA').setAttribute('aria-pressed',r==='angus');$('rB').setAttribute('aria-pressed',r==='blaise');tab=null;setSync($('sync').textContent.replace(/Invite \w+$/,''));render()}
document.getElementById('map').classList.toggle('night',MAPSTYLE==='v'||(MAPSTYLE==='vi'&&dark));
$('rA').onclick=()=>setRole('angus');$('rB').onclick=()=>setRole('blaise');
function pgrab(){if(!$('pN'))return;P.name=$('pN').value;if($('pQ'))P.q=$('pQ').value}
function sgrab(){if(!$('sT'))return;S.title=$('sT').value;S.note=$('sN').value;S.pay=$('sM').value}
function addItem(){sgrab();const v=$('sI').value.trim();if(!v)return;S.items.push(v);render(true);$('sI').focus()}
function grab(){if(!$('fT'))return;F.title=$('fT').value;F.note=$('fN').value;F.pay=$('fM').value;if($('fQ'))F.q=$('fQ').value}
async function doFind(){grab();const q=F.q.trim();if(!q)return;toast('Searching…',q);
 try{F.results=await search(q);if(!F.results.length)toast('Nothing found','Try a street name or suburb')}catch(e){toast('Search failed','Check your connection')}render()}

document.addEventListener('click',async e=>{
 if(e.target.closest('#invite')){const link=inviteLink();
  try{if(navigator.share)await navigator.share({title:'sideCOOP',text:'Join my sideCOOP game. In the app, tap Join a game and enter code '+game+', or open this link:',url:link});else{await navigator.clipboard.writeText(link);toast('Invite link copied','Send it to '+(role==='angus'?NB():NA()))}}catch(x){}return}
 const sc=e.target.closest('button[data-screen]');if(sc){grab();pgrab();sgrab();screen=sc.dataset.screen;picking=null;$('pickHint').hidden=true;document.activeElement?.blur?.();render(true);window.scrollTo({top:0});return}
 if(e.target.closest('#invite2')){$('invite')?.click();return}
 const gm=e.target.closest('[data-gmode]');if(gm){const m=gm.dataset.gmode;if(m==='solo'&&!SOLO()){confirmBox('Switch to 1 player?','You\'ll set your own quests and the shop switches to self-rewards. Open quests and progress stay.','Switch',()=>{put('meta',{...N,mode:'solo'});setRole('angus')})}
  else if(m==='duo'&&SOLO()){if(N?.giver&&N?.pw)put('meta',{...N,mode:'duo'});else askSetup('upgrade')}return}
 const ms=e.target.closest('[data-mapstyle]');if(ms){MAPSTYLE=ms.dataset.mapstyle;ls.set('sq-mapstyle',MAPSTYLE);document.getElementById('map').classList.toggle('night',MAPSTYLE==='v'||(MAPSTYLE==='vi'&&dark));restyle();render();return}
 const se=e.target.closest('[data-see]');if(se){SEE=se.dataset.see==='1';ls.set('sq-see',SEE);if(mapReady)map.setPaintProperty('bld','fill-extrusion-opacity',SEE?.45:1);render();return}
 const tp=e.target.closest('[data-theme-pick]');if(tp){THEME={follow:false,mode:tp.dataset.themePick};ls.set('sq-theme',THEME);applyTheme();render();return}
 const nv=e.target.closest('[data-nav]');if(nv){if(NAV.qid===nv.dataset.nav)endNav('Waypoint cleared');else{screen='home';startNav(nv.dataset.nav);window.scrollTo({top:0,behavior:'smooth'})}return}
 const nm=e.target.closest('[data-navmode]');if(nm){NAV.mode=nm.dataset.navmode;ls.set('sq-nav',{qid:NAV.qid,mode:NAV.mode});NAV.route=null;navTick(true);return}
 const sh=e.target.closest('[data-sheet]');if(sh){openSheet(sh.dataset.sheet);return}
 const sd=e.target.closest('[data-sdel]');if(sd){sgrab();S.items.splice(+sd.dataset.sdel,1);render();return}
 const t=e.target.closest('[data-tab]');if(t){grab();pgrab();sgrab();tab=t.dataset.tab;picking=null;$('pickHint').hidden=true;document.activeElement?.blur?.();render(true);return}
 const sel=e.target.closest('[data-sel]');if(sel){selId=sel.dataset.sel;screen='home';const q=D.quests.find(x=>x.id===selId);if(q&&hasLL(q))go([q.lat,q.lng],Math.max(map.getZoom(),15));render();window.scrollTo({top:0,behavior:'smooth'});return}
 const lc=e.target.closest('[data-lc]');if(lc){grab();F.lc=lc.dataset.lc;render();return}
 const lb=e.target.closest('[data-lib]');if(lb){grab();const t=lb.dataset.lib;F.pick=t;if(t){const l=qlib().find(x=>x[1]===t);F.cat=l[0];F.title=l[1];F.pay=l[2];F.hrt=l[0]==='care'?2:l[2]>=40?2:1}else{F.cat=F.lc;F.title='';F.pay=''}render();$(t?'fN':'fT')?.focus();return}
 const hb2=e.target.closest('[data-hrt]');if(hb2){grab();F.hrt=+hb2.dataset.hrt;render(true);return}
 const wb=e.target.closest('[data-when]');if(wb){grab();F.when=wb.dataset.when;render();return}
 const pi=e.target.closest('[data-pi]');if(pi){pgrab();P.icon=pi.dataset.pi;render();return}
 const pr=e.target.closest('[data-pres]');if(pr){pgrab();const r=P.results[+pr.dataset.pres];P.lat=r.lat;P.lng=r.lng;if(!P.name)P.name=r.name.split(',')[0];P.results=[];go([r.lat,r.lng],16);render();return}
 const up=e.target.closest('[data-usep]');if(up){grab();const p=D.places.find(x=>x.id===up.dataset.usep);if(p){go([p.lat,p.lng],16);setQuestSpot(p.lat,p.lng,p.name)}return}
 const gt=e.target.closest('[data-goto]');if(gt){const p=D.places.find(x=>x.id===gt.dataset.goto);if(p){go([p.lat,p.lng],16);window.scrollTo({top:0,behavior:'smooth'})}return}
 const rs=e.target.closest('[data-res]');if(rs){grab();const r=F.results[+rs.dataset.res];go([r.lat,r.lng],16);setQuestSpot(r.lat,r.lng,r.name);return}
 const rc=e.target.closest('[data-rc]');if(rc){R.title=$('rT').value;R.cost=$('rC').value;if($('rH'))R.hearts=$('rH').value;R.cat=rc.dataset.rc;render();return}
 const rl=e.target.closest('[data-rl]');if(rl){R.title=$('rT').value;R.cost=$('rC').value;R.lv=+rl.dataset.rl;render();return}
 const b=e.target.closest('[data-do]');if(!b)return;const d=b.dataset.do;
 if(d==='closecard'){selId=null;render();return}
 if(d==='closepoi'){closePoi();return}
 if(d==='unlock'){openLock();return}
 if(d==='copycode'){try{await navigator.clipboard.writeText(game);toast('Copied',game)}catch(x){$('codeBox').select()}return}
 if(d==='wipe'){confirmBox('Delete all data?','This permanently deletes the whole game'+(SOLO()?'':' for both players')+' and can\'t be undone.','Delete everything',wipeAll);return}
 if(d==='relock'){ls.set('sq-unlock','');setRole('angus');toast('Locked',NB()+"'s tab needs the password again");return}
 if(d==='devon'){const h=await sha($('devP').value);if(h===DEV_HASH){DEV=true;ls.set('sq-dev',true);toast('Developer mode on','Both tabs are open on this phone');render()}else $('devErr').hidden=false;return}
 if(d==='devoff'){DEV=false;ls.set('sq-dev',false);if(!canP2())setRole('angus');render();return}
 if(d==='poiquest'&&poiSel){const p=poiSel;closePoi();screen='home';tab='post';render();go([p.lat,p.lng],16);setQuestSpot(+p.lat.toFixed(6),+p.lng.toFixed(6),p.name);window.scrollTo({top:document.getElementById('view').offsetTop-60,behavior:'smooth'});return}
 if(d==='endnav'){endNav('Navigation ended');return}
 if(d==='sadd'){addItem();return}
 if(d==='restart'){confirmBox('Restart progress?','This deletes every quest and reward, and resets cash and XP to zero. Player 2 will need to set a new password. It can\'t be undone.','Restart',()=>restart($('keepNames').checked),`<label class="tick"><input type="checkbox" id="keepNames" checked> Keep the current names and game mode</label>`);return}
 if(d==='find'){doFind();return}
 if(d==='droppin'){grab();picking='quest';$('pickHint').hidden=false;window.scrollTo({top:0,behavior:'smooth'});return}
 if(d==='here'){grab();navigator.geolocation?.getCurrentPosition(async p=>{const la=+p.coords.latitude.toFixed(6),ln=+p.coords.longitude.toFixed(6);go([la,ln],16);setQuestSpot(la,ln,'Current location');const n=await reverse(la,ln);if(n&&F.lat===la){F.place=n;render()}},()=>toast('Location is off','Allow location for sideCOOP in Settings'));return}
 if(d==='pfind'){pgrab();const q=P.q.trim();if(!q)return;toast('Searching…',q);try{P.results=await search(q);if(!P.results.length)toast('Nothing found','Try a street name or suburb')}catch(x){toast('Search failed','Check your connection')}render();return}
 if(d==='pdrop'){pgrab();picking='place';$('pickHint').hidden=false;window.scrollTo({top:0,behavior:'smooth'});return}
 if(d==='phere'){pgrab();if(me){P.lat=+me[0].toFixed(6);P.lng=+me[1].toFixed(6);go(me,16);render()}else navigator.geolocation?.getCurrentPosition(p=>{P.lat=+p.coords.latitude.toFixed(6);P.lng=+p.coords.longitude.toFixed(6);go([P.lat,P.lng],16);render()},()=>toast('Location is off','Allow location for sideCOOP in Settings'));return}
 if(d==='pclear'){pgrab();P.lat=P.lng=null;render();return}
 if(d==='clearplace'){grab();F.lat=F.lng=null;F.bld=null;F.place='';F.q='';render();return}
 if(d==='buy'){const it=allShop().find(x=>x.id===b.closest('[data-shop]').dataset.shop);const LL=ledger();if(!it||LL.bal<it.cost||LL.lvl<(it.lv||1)||LL.hearts<(+it.hearts||0))return;
  put('orders',{id:uid('o'),title:it.title,cat:it.cat,cost:+it.cost,hearts:+it.hearts||0,status:'pending',createdAt:Date.now()});over('buy',SOLO()?'Reward unlocked':'Favour unlocked',it.title+' · −'+money(it.cost)+(it.hearts?' · −'+H(it.hearts):''));return}
 const row=b.closest('.item');if(!row)return;const k=row.dataset.k,id=row.dataset.id;const o=D[k].find(x=>x.id===id);if(!o)return;
 if(d==='accept'){patch(k,id,{status:'active'});toast('Quest accepted',o.title)}
 if(d==='pass'){closeSheet();patch(k,id,{status:'done',doneAt:Date.now()});buzz('HEAVY');over('pass','Quest complete','+'+money(pay(o))+'  ·  +'+xpOf(o)+' XP'+(!SOLO()&&heartsOf(o)?'  ·  +'+H(heartsOf(o)):''))}
 if(d==='waste'){patch(k,id,{status:'wasted',doneAt:Date.now()});over('dead','Quest failed',o.title)}
 if(d==='deliver'){patch(k,id,{status:'delivered',doneAt:Date.now()});toast('Delivered',o.title)}
 if(d==='decline'){if(b.dataset.sure){patch(k,id,{status:'declined'});toast('Declined and refunded',o.title)}else{b.dataset.sure=1;b.textContent='Tap again to decline'}}
 if(d==='del'){if(b.dataset.sure)del(k,id);else{b.dataset.sure=1;b.textContent='Tap again to confirm'}}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='sI'){e.preventDefault();addItem()}if(e.key==='Enter'&&e.target.id==='fQ'){e.preventDefault();doFind()}if(e.key==='Enter'&&e.target.id==='pQ'){e.preventDefault();document.querySelector('[data-do=pfind]')?.click()}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
 if(f.id==='qform'){grab();const title=F.title.trim(),p=Math.round(+F.pay);if(!title||!(p>0))return;
  const q={id:uid('q'),title,note:F.note.trim(),place:F.lat!=null?F.place:'',cat:F.pick?F.cat:F.lc,when:F.when,pay:p,hrt:SOLO()?0:F.hrt,status:SOLO()?'active':'new',createdAt:Date.now()};
  if(F.lat!=null){q.lat=F.lat;q.lng=F.lng;if(F.bld)q.bld=F.bld}
  put('quests',q);F={...F,pick:null,title:'',note:'',place:'',lat:null,lng:null,bld:null,q:'',results:[],pay:''};document.activeElement.blur();toast(SOLO()?'Quest added':'Quest sent',SOLO()?'It\'s on your map':NA()+' will see it on his map');render()}
 if(f.id==='sform'){sgrab();if(!S.items.length)return;const p=Math.round(+(S.pay||slPay()));
  const q={id:uid('q'),title:S.title.trim()||'Shopping run',note:S.note.trim(),place:F.lat!=null?F.place:'',cat:'shop',when:'Today',pay:p>0?p:slPay(),items:S.items.map(t=>({t,done:false})),hrt:SOLO()?0:1,status:SOLO()?'active':'new',createdAt:Date.now()};
  if(F.lat!=null){q.lat=F.lat;q.lng=F.lng;if(F.bld)q.bld=F.bld}
  put('quests',q);S={title:'',items:[],note:'',pay:''};F={...F,lat:null,lng:null,bld:null,place:'',q:'',results:[]};document.activeElement.blur();toast('List sent',q.items.length+' items for '+NA());render()}
 if(f.id==='pform'){pgrab();const name=P.name.trim();if(!name)return;if(P.lat==null){toast('Pick a location','Search, tap the map or use where you are');return}
  const pid=uid('p'),pl={id:pid,name,icon:P.icon,lat:P.lat,lng:P.lng,createdAt:Date.now()};put('places',pl);pickBuilding(pl.lat,pl.lng).then(b=>{if(b)patch('places',pid,{bld:b})});P={name:'',icon:P.icon,lat:null,lng:null,q:'',results:[]};document.activeElement.blur();toast('Place saved',name);render()}
 if(f.id==='rform'){const title=$('rT').value.trim(),c=Math.round(+$('rC').value);if(!title||!(c>0))return;
  const hn=R.cat==='flame'&&$('rH')?Math.max(0,Math.round(+$('rH').value||0)):0;put('shop',{id:uid('r'),title,cost:c,hearts:hn,cat:R.cat,lv:R.lv,createdAt:Date.now()});R={cat:R.cat,title:'',cost:'',lv:R.lv,hearts:''};document.activeElement.blur();toast('Added to the shop',title);render()}
 if(f.id==='customForm'){const title=$('cT').value.trim(),c=Math.round(+$('cC').value);if(!title||!(c>0))return;
  if(ledger().bal<c){toast('Not enough cash','You have '+money(ledger().bal));return}
  put('orders',{id:uid('o'),title,cat:'other',cost:c,custom:true,status:'pending',createdAt:Date.now()});document.activeElement.blur();over('buy','Request sent',title+' · −'+money(c))}
});

document.addEventListener('input',e=>{
 if(e.target.id==='uiS'){UI=+e.target.value;ls.set('sq-ui',UI);applyUI();$('uiV').textContent=UI+'%'}});
document.addEventListener('change',e=>{
 if(e.target.id==='followDev'){THEME={follow:e.target.checked,mode:dark?'dark':'light'};ls.set('sq-theme',THEME);applyTheme();render()}
 if(e.target.id==='shareLoc'){SHARE=e.target.checked;ls.set('sq-share',SHARE);if(!SHARE&&store)del('presence','angus');else{lastShare=null;shareLoc()}}
 if(e.target.dataset.tick!=null&&sheetId){const q=D.quests.find(x=>x.id===sheetId);if(!q)return;const items=q.items.map((it,i)=>i===+e.target.dataset.tick?{...it,done:e.target.checked}:it);
  patch('quests',q.id,{items});if(items.every(i=>i.done))toast('List complete','Mark the quest complete when you\'re done')}});

/* shopping list sheet */
function openSheet(id){sheetId=id;$('sheet').hidden=false;renderSheet()}
function closeSheet(){sheetId=null;$('sheet').hidden=true}
function renderSheet(){const q=D.quests.find(x=>x.id===sheetId);if(!q||!q.items||q.status==='done'||q.status==='wasted'){closeSheet();return}
 const done=q.items.filter(i=>i.done).length,canTick=role==='angus';
 $('sheetBody').innerHTML=`<div class="sh-head"><div><b class="hud">${esc(q.title)}</b><span>${done} of ${q.items.length} in the trolley</span></div><button class="qx" data-do="closesheet" aria-label="Close">×</button></div>
 <div class="xpbar big"><i style="width:${Math.round(done/q.items.length*100)}%"></i></div>
 ${q.note?`<p class="note">${esc(q.note)}</p>`:''}
 <ul class="check">${q.items.map((it,i)=>`<li><label class="${it.done?'done':''}"><input type="checkbox" data-tick="${i}" ${it.done?'checked':''} ${canTick?'':'disabled'}><span>${esc(it.t)}</span></label></li>`).join('')}</ul>
 ${canTick&&q.status==='active'&&done===q.items.length?`<div class="item" data-k="quests" data-id="${esc(q.id)}" style="border:0;padding:0;background:none;display:block"><button class="btn cashb" data-do="pass" style="width:100%">Complete quest</button></div>`:''}`;
}
$('sheet').addEventListener('click',e=>{if(e.target.id==='sheet'||e.target.closest('[data-do=closesheet]'))closeSheet()});

/* game setup: mode and names on a new game; Player 2's password on a new game and after every reset */
let setupKind=null,setupMode='duo';
function askSetup(kind){if(!$('names').hidden&&setupKind===kind)return;setupKind=kind;setupMode=kind==='upgrade'?'duo':(N?.mode||setupMode);renderSetup();$('names').hidden=false}
function renderSetup(){const k=setupKind,duo=setupMode==='duo';
 const title=k==='pw'?`Set ${esc(NB())}'s password`:k==='upgrade'?'Add a second player':'How do you want to play?';
 $('nForm').innerHTML=`<h3 class="hud">${title}</h3>
 ${k==='full'?`<div class="seg" role="group" aria-label="Players"><button type="button" data-smode="solo" aria-pressed="${!duo}">1 player</button><button type="button" data-smode="duo" aria-pressed="${duo}">2 players</button></div>
  <p>${duo?'One of you does the quests, the other sets them and hands out rewards.':'Set your own quests and reward yourself. You can add a second player later in Settings.'}</p>`:''}
 ${k==='pw'?`<p>Progress was reset, so ${esc(NB())} needs to choose a new password for their tab. Hand the phone to ${esc(NB())} for this bit.</p>`:''}
 ${k==='full'?`<label for="nA">${duo?'Who does the quests?':'Your name'}</label><input type="text" id="nA" maxlength="24" required placeholder="e.g. John" value="${esc(N?.doer||'')}">`:''}
 ${duo&&k!=='pw'?`<label for="nB">Who sets the quests?</label><input type="text" id="nB" maxlength="24" required placeholder="e.g. Jane" value="${esc(N?.giver||'')}">`:''}
 ${duo?`<label for="nP">${k==='pw'?esc(NB())+"'s":"Player 2's"} password</label><input type="password" id="nP" minlength="4" maxlength="40" required autocomplete="new-password" placeholder="At least 4 characters">
  <label for="nP2">Type it again</label><input type="password" id="nP2" maxlength="40" required autocomplete="new-password">
  <p class="hint">This locks the quest-setter's tab. Only someone who knows it can open that side of the app.</p>
  <label class="tick"><input type="checkbox" id="nMine"> This is ${k==='pw'?esc(NB())+"'s":"Player 2's"} phone (unlock their tab here)</label>`:''}
 <p class="err" id="nErr" hidden></p>
 <div class="acts">${k==='upgrade'?'<button type="button" class="btn ghost" data-do="cancelsetup">Cancel</button>':''}<button class="btn" type="submit">${k==='pw'?'Save password':'Start playing'}</button></div>`;
}
$('nForm').addEventListener('click',e=>{const m=e.target.closest('[data-smode]');if(m){const a=$('nA')?.value,b=$('nB')?.value;setupMode=m.dataset.smode;renderSetup();if($('nA')&&a)$('nA').value=a;if($('nB')&&b)$('nB').value=b}
 if(e.target.closest('[data-do=cancelsetup]')){$('names').hidden=true;setupKind=null;render()}});
$('nForm').addEventListener('submit',async e=>{e.preventDefault();e.stopPropagation();const k=setupKind,duo=setupMode==='duo',bad=t=>{$('nErr').textContent=t;$('nErr').hidden=false};
 const doer=($('nA')?.value??N?.doer??'').trim(),giver=($('nB')?.value??N?.giver??'').trim();
 if(!doer||(duo&&!giver))return bad('Fill in the names.');
 let pw=N?.pw||null;
 if(duo){const p=$('nP').value;if(p.length<4)return bad('The password needs at least 4 characters.');if(p!==$('nP2').value)return bad('The two passwords don\'t match.');pw=await sha(game+':'+p);if($('nMine').checked){ls.set('sq-unlock',pw)}}
 const doc={id:'names',mode:duo?'duo':'solo',doer:doer.slice(0,24),giver:(giver||N?.giver||'').slice(0,24),pw:duo?pw:(N?.pw||null),at:Date.now()};
 const mine=duo&&$('nMine')?.checked;
 put('meta',doc);$('names').hidden=true;setupKind=null;
 setRole(mine?'blaise':'angus');
 toast(k==='pw'?'Password saved':'Game on',duo?doc.doer+' does the quests, '+doc.giver+' sets them':'Single player: set your own quests')});

/* unlocking Player 2's tab */
function openLock(){$('lockT').textContent=`Enter ${NB()}'s password`;$('lockP').value='';$('lockErr').hidden=true;$('lock').hidden=false;setTimeout(()=>$('lockP').focus(),50)}
$('lockForm').addEventListener('submit',async e=>{e.preventDefault();e.stopPropagation();const h=await sha(game+':'+$('lockP').value);
 if(N?.pw&&h===N.pw){ls.set('sq-unlock',h);$('lock').hidden=true;setRole('blaise');toast('Unlocked',NB()+"'s tab is open on this phone")}else{$('lockErr').hidden=false}});
$('lockNo').onclick=()=>{$('lock').hidden=true};

/* confirm popup */
function confirmBox(title,text,ok,fn,extra){$('mT').textContent=title;$('mS').textContent=text;$('mX').innerHTML=extra||'';$('mOk').textContent=ok;$('modal').hidden=false;$('mOk').onclick=()=>{$('modal').hidden=true;fn()};$('mNo').onclick=()=>{$('modal').hidden=true}}
async function wipeAll(){
 for(const c of ['quests','orders','shop','places','presence','meta'])for(const x of [...D[c]])await del(c,x.id);
 try{Object.keys(localStorage).filter(k=>k.startsWith('sq-')).forEach(k=>localStorage.removeItem(k))}catch(e){}
 location.href=NATIVE?location.pathname:location.pathname;
}
async function restart(keep){
 const qs=[...D.quests],os=[...D.orders];
 if(!keep)await del('meta','names');else if(N)await put('meta',{...N,pw:null});
 ls.set('sq-unlock','');if(!DEV){role='angus';ls.set('sq-role','angus')}
 for(const q of qs)await del('quests',q.id);for(const o of os)await del('orders',o.id);
 seen=new Set();ls.set('sq-seen',[]);lastLvl=1;sheetShown.clear();selId=null;
 over('dead','Progress reset','Cash, XP and quests back to zero');render();
}

/* Angus's rough location for Blaise: street and suburb only, refreshed every 3 min or 150 m */
async function shareLoc(){
 if(role!=='angus'||!SHARE||!me||!store||!game)return;
 if(lastShare&&Date.now()-lastShare.at<180000&&km(me,lastShare.ll)<.15)return;
 lastShare={at:Date.now(),ll:me};
 try{const r=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=17&addressdetails=1&lat=${me[0].toFixed(4)}&lon=${me[1].toFixed(4)}`);if(!r.ok)return;
  const a=(await r.json()).address||{};const addr=[a.road||a.pedestrian||a.neighbourhood,a.suburb||a.town||a.city_district||a.city].filter(Boolean).join(', ');
  if(addr)put('presence',{id:'angus',addr,at:Date.now()})}catch(e){}
}

/* ---------- overlays ---------- */
let ot;function over(kind,t,s){const o=$('over');o.className='over '+kind;$('oT').textContent=t;$('oS').textContent=s||'';o.hidden=false;clearTimeout(ot);ot=setTimeout(()=>o.hidden=true,2400)}
$('over').onclick=()=>$('over').hidden=true;
let tt;function toast(t,s){const b=$('toastBox');b.innerHTML=`<div class="toast hud"><b>${esc(t)}</b>${esc(s)}</div>`;clearTimeout(tt);tt=setTimeout(()=>b.innerHTML='',3500)}

/* ---------- start ---------- */
$('joinBtn').onclick=()=>{const c=$('joinCode').value.trim().toLowerCase().replace(/[^a-z0-9]/g,'');if(c.length<16){$('joinErr').hidden=false;return}
 game=c;ls.set('sq-game',game);ls.set('sq-role','blaise');wantP2=true;if(!NATIVE)history.replaceState(null,'',location.pathname+'?g='+game);$('setup').hidden=true;boot()};
$('newGame').onclick=()=>{
 const a=new Uint8Array(18);crypto.getRandomValues(a);game=Array.from(a,x=>'abcdefghijkmnpqrstuvwxyz23456789'[x%32]).join('');
 ls.set('sq-game',game);if(!NATIVE)history.replaceState(null,'',location.pathname+'?g='+game);$('setup').hidden=true;boot();
 setTimeout(()=>toast('Game created','Tap "Invite" up top to send the link'),400);
};
function boot(){setRole(role);connect().catch(e=>{setSync('Couldn\'t connect: '+(e&&e.message||'check your connection'))})}
if(!game){$('setup').hidden=false;setRole(role)}else boot();
setInterval(()=>{if(!TYPING.includes(document.activeElement?.id))render()},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
