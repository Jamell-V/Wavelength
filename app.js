const $=s=>document.querySelector(s);
const ICON={home:'<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',library:'<rect x="4" y="8" width="16" height="13" rx="3"/><path d="M7 4h10M11 17V12l4 1"/><circle cx="9.5" cy="17" r="1.5"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',stats:'<path d="M5 20v-6M12 20V5M19 20V9"/>',style:'<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1"/><circle cx="13" cy="8" r="1"/><circle cx="16" cy="12" r="1"/>',heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 018-3 4.5 4.5 0 018 3c0 6-8 11-8 11z"/>',more:'<path d="M5 12h.01M12 12h.01M19 12h.01"/>',play:'<path d="M7 4l13 8-13 8z"/>',pause:'<path d="M7 5h3v14H7zM14 5h3v14h-3z"/>',prev:'<path d="M11 6l-8 6 8 6zM21 6l-8 6 8 6z"/>',next:'<path d="M3 6l8 6-8 6zM13 6l8 6-8 6z"/>',shuffle:'<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M19 5l2 2-2 2M19 15l2 2-2 2"/>',repeat:'<path d="M17 3l3 3-3 3M4 11V9a3 3 0 013-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 01-3 3H4"/>',queue:'<path d="M4 6h16M4 12h16M4 18h10"/>',down:'<path d="M5 9l7 7 7-7"/>',mood:'<circle cx="12" cy="12" r="9"/><path d="M8 14s1 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',moon:'<path d="M20 14A8 8 0 1110 4a7 7 0 0010 10z"/>'};
const ic=(n,solid)=>`<svg viewBox="0 0 24 24" class="${solid?'solid':''}" aria-hidden="true">${ICON[n]}</svg>`;

/* ---------- Customisation ---------- */
const COLORS=[['bg','Background'],['text','Text'],['muted','Secondary text'],['card','Cards'],['accent','Accent'],['accent2','Accent 2'],['navbg','Bottom bar'],['navsel','Selected tab'],['npbg','Player background'],['nptext','Player text']];
const T=v=>Object.fromEntries(COLORS.map(([k],i)=>[k,v.split(' ')[i]]));
const THEMES={Meadow:T('#f1eef0 #1d181b #6b535d #ffffff #1f9d7a #a8e083 #d9b5b0 #ffffff #4a3a38 #ffffff'),Midnight:T('#0b0b14 #f5f4fa #a3a1b5 #1b1b29 #8b5cf6 #ec4899 #24202f #3a3550 #14121f #ffffff'),AMOLED:T('#000000 #ffffff #999999 #121212 #22d3ee #3b82f6 #101010 #262626 #000000 #ffffff'),Leather:T('#17100b #f8ecdc #bda78d #2a1e15 #c2813f #e8b873 #3a2818 #55392180 #24170e #fff4e4'),Ocean:T('#eaf4fb #0b2233 #4d6a80 #ffffff #0369a1 #22d3ee #bfdcee #ffffff #08324d #ffffff'),Rose:T('#fff3f6 #32121c #85606b #ffffff #e11d48 #fb923c #f6c9d3 #ffffff #4c1d2b #ffffff')};
THEMES.Leather.navsel='#553921';
const FONTS={Outfit:"'Outfit',system-ui,sans-serif",Manrope:"'Manrope',system-ui,sans-serif",'Space Grotesk':"'Space Grotesk',sans-serif",Fraunces:"'Fraunces',Georgia,serif",System:'system-ui,sans-serif',Mono:'ui-monospace,monospace'};
/* key:[label, default, type or choices, min, max, unit] */
const OPTS={
 'Text and shapes':{font:['Font','Outfit',Object.keys(FONTS)],fs:['Text size',16,'range',13,20,'px'],r:['Corner roundness',26,'range',0,36,'px'],pad:['Side margin',18,'range',8,32,'px'],gap:['Item spacing',12,'range',2,26,'px'],gap2:['Section spacing',26,'range',10,50,'px'],shadow:['Card shadow',4,'range',0,30,'%'],maxw:['App width',520,'range',360,900,'px'],motion:['Animations',true,'check']},
 'Home screen':{greeting:['Greeting (blank = by time)','','text'],name:['Your name','','text'],showdate:['Show date',true,'check'],heroh:['Header height',190,'range',110,320,'px'],bannertitle:['Banner title','Your year in music','text'],cols:['Tile columns',2,'range',1,3,''],tileh:['Tile height',64,'range',48,110,'px'],mixw:['Mix card size',170,'range',110,240,'px']},
 'Song lists':{view:['Layout','list',['list','grid']],art:['Artwork size',56,'range',36,84,'px'],artr:['Artwork roundness',14,'range',0,42,'px']},
 'Mini player and tabs':{navm:['Float distance',10,'range',0,24,'px'],glass:['Bar opacity',82,'range',20,100,'%'],blur:['Bar blur',22,'range',0,40,'px'],line:['Progress thickness',4,'range',1,10,'px'],miniart:['Mini artwork',true,'check'],miniline:['Mini progress',true,'check'],labels:['Tab labels',true,'check']},
 'Now playing':{vh:['Video height',320,'range',200,460,'px'],npart:['Artwork colour wash',65,'range',0,100,'%'],align:['Text alignment','left',['left','center']],titlesize:['Title size',24,'range',16,36,'px'],play:['Play button size',96,'range',60,130,'px'],playr:['Play button roundness',50,'range',0,50,'%'],skip:['Show ±10s buttons',false,'check']},
 'Playback':{autoplay:['Autoplay next',true,'check'],region:['Chart country','ZA',['ZA','ZW','KE','TZ','NG','US','GB']]}
};
const FLAT=Object.assign({},...Object.values(OPTS));
const LISTS={
 sections:['Home sections',[['banner','Year banner'],['tiles','Quick tiles'],['mixes','Made for you'],['recent','Recently played'],['trending','Trending music']]],
 tiles:['Quick tiles',[['liked','Liked songs'],['playlists','Playlists'],['library','Library'],['moods','Moods & genres']]],
 tabs:['Bottom tabs',[['home','Home'],['library','Library'],['search','Search'],['stats','Stats'],['style','Style']]],
 np:['Now playing parts',[['head','Title and buttons'],['seek','Seek bar'],['transport','Playback controls'],['extras','Bottom pill']]],
 extras:['Bottom pill buttons',[['shuffle','Shuffle'],['repeat','Repeat'],['queue','Queue'],['sleep','Sleep timer']]]
};
const freshList=k=>LISTS[k][1].map(([id,label])=>({id,label,on:true}));
const defaults=()=>({...Object.fromEntries(Object.entries(FLAT).map(([k,o])=>[k,o[1]])),theme:'Meadow',colors:{...THEMES.Meadow},hero:'',avatar:'',key:'',...Object.fromEntries(Object.keys(LISTS).map(k=>[k,freshList(k)]))});
const isImg=s=>typeof s==='string'&&/^data:image\/jpeg;base64,[\w+/=]+$/.test(s);
/* only accept known settings with valid values (used for saved and imported data) */
function cleanSettings(d={}){
 const c=defaults();
 for(const[k,o]of Object.entries(FLAT)){const v=d[k];if(v===undefined)continue;
  if(o[2]==='range'){if(Number.isFinite(+v))c[k]=Math.min(o[4],Math.max(o[3],+v))}
  else if(o[2]==='check')c[k]=!!v;else if(o[2]==='text')c[k]=String(v).slice(0,60);else if(o[2].includes(v))c[k]=v}
 if(THEMES[d.theme]){c.theme=d.theme;c.colors={...THEMES[d.theme]}}
 for(const[k]of COLORS)if(/^#[0-9a-f]{6}$/i.test(d.colors?.[k]))c.colors[k]=d.colors[k];
 if(isImg(d.hero))c.hero=d.hero;if(isImg(d.avatar))c.avatar=d.avatar;
 if(typeof d.key==='string')c.key=d.key.trim();
 for(const k of Object.keys(LISTS))if(Array.isArray(d[k])){
  const base=c[k],seen=d[k].map(x=>{const b=base.find(y=>y.id===x?.id);return b&&{id:b.id,label:String(x.label||b.label).slice(0,30),on:x.on!==false}}).filter(Boolean);
  c[k]=[...new Map([...seen,...base.filter(b=>!seen.some(s=>s.id===b.id))].map(x=>[x.id,x])).values()]}
 return c;
}

/* ---------- State ---------- */
const validId=id=>/^[\w-]{11}$/.test(id);
const cleanTracks=a=>(Array.isArray(a)?a:[]).filter(t=>t&&validId(t.id)).map(t=>({id:t.id,title:String(t.title),artist:String(t.artist||'')}));
function load(){
 let d={};try{d=JSON.parse(localStorage.getItem('wavelength')||'{}')||{}}catch{}
 const queue=cleanTracks(d.queue);
 return{settings:cleanSettings(d.settings),queue,index:queue[d.index]?d.index:queue.length?0:-1,favs:cleanTracks(d.favs),history:cleanTracks(d.history),lists:Object.fromEntries(Object.entries(d.lists||{}).map(([n,a])=>[n,cleanTracks(a)])),plays:d.plays||{},shuffle:!!d.shuffle,repeat:d.repeat||'off',volume:d.volume??80,speed:d.speed||1};
}
let S=load(),tab='home',results=[],trending=[],openList=null,libTab='favs',openSec='Themes and colours';
let player,ready=false,pending=false,playing=false,npOpen=false,fails=0,sleepT,seeking=false,sources={},lastSave=0,quota=false;
const C=()=>S.settings;
function save(){try{localStorage.setItem('wavelength',JSON.stringify(S));quota=false}catch{if(!quota)toast('Storage is full or blocked. Changes may not be kept.');quota=true}}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const decode=s=>{const t=document.createElement('textarea');t.innerHTML=s;return t.value};
const thumb=id=>`https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
const time=s=>{s=Math.floor(s||0);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const current=()=>S.queue[S.index];
const isFav=id=>S.favs.some(f=>f.id===id);
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(t.t);t.t=setTimeout(()=>t.hidden=true,3500)}
const HERO='radial-gradient(circle at 82% 28%,#ffe3a8,transparent 38%),linear-gradient(#6f4b3e,#e9a35f 48%,#3d3a24 60%,#8a8558)';

function applyLook(){
 const c=C(),r=document.documentElement.style;
 for(const[k]of COLORS)r.setProperty('--'+k,c.colors[k]);
 for(const[k,o]of Object.entries(FLAT))if(o[2]==='range')r.setProperty('--'+k,k==='shadow'||k==='npart'?c[k]/100:c[k]+o[5]);
 r.setProperty('--font',FONTS[c.font]);r.setProperty('--align',c.align);
 r.setProperty('--heroimg',c.hero?`url("${c.hero}")`:HERO);
 $('meta[name=theme-color]').content=c.colors.bg;
 const light=parseInt(c.colors.bg.slice(1,3),16)>128;r.setProperty('color-scheme',light?'light':'dark');
 const b=document.body.classList;
 b.toggle('still',!c.motion);b.toggle('nolabels',!c.labels);b.toggle('nominiart',!c.miniart);b.toggle('nominiline',!c.miniline);
}

/* The YouTube player must stay visible while it plays: big on the player screen, docked otherwise. */
function placeVideo(){
 const has=!!current(),docked=has&&playing&&!npOpen;
 $('#videoslot').hidden=!docked;
 $('#dockbar').hidden=npOpen;
 document.documentElement.style.setProperty('--dockh',$('#dockbar').offsetHeight+'px');
 const st=$('#stage').style,slot=npOpen?$('#npslot'):docked?$('#videoslot'):null;
 if(!slot||!has){st.visibility='hidden';st.left='-9999px';return}
 const b=slot.getBoundingClientRect();
 Object.assign(st,{visibility:'visible',left:b.left+'px',top:b.top+'px',width:b.width+'px',height:b.height+'px',borderRadius:npOpen?'0':'var(--r)'});
}
addEventListener('resize',placeVideo);

/* ---------- YouTube ---------- */
async function api(path,params){
 if(!C().key)throw Error('Add your YouTube API key in Style → YouTube first.');
 const res=await fetch('https://www.googleapis.com/youtube/v3/'+path+'?'+new URLSearchParams({...params,key:C().key}));
 const data=await res.json();
 if(!res.ok)throw Error(decode(data.error?.message||'YouTube request failed').replace(/<[^>]+>/g,''));
 return data;
}
const toTrack=(id,sn)=>({id,title:decode(sn.title),artist:decode(sn.videoOwnerChannelTitle||sn.channelTitle||'').replace(/ - Topic$/,'')});
function parseLink(q){
 try{const u=new URL(q.trim());if(!/(^|\.)(youtube\.com|youtu\.be)$/.test(u.hostname))return null;
  const id=u.hostname.endsWith('youtu.be')?u.pathname.slice(1):u.searchParams.get('v')||u.pathname.match(/\/(shorts|embed|live)\/([\w-]{11})/)?.[2];
  return{id:id&&validId(id)?id:null,list:u.searchParams.get('list')};
 }catch{return null}
}
async function search(q){
 const link=parseLink(q);
 try{
  if(link?.id){const t={id:link.id,title:'YouTube track',artist:''};
   if(C().key){const d=await api('videos',{part:'snippet',id:link.id});if(d.items[0])Object.assign(t,toTrack(link.id,d.items[0].snippet))}
   results=[t];playFrom(results,0);openNP();
  }else if(link?.list){await importList(link.list)}
  else{tab='search';render();const d=await api('search',{part:'snippet',type:'video',videoCategoryId:'10',videoEmbeddable:'true',maxResults:25,q});
   results=d.items.map(i=>toTrack(i.id.videoId,i.snippet));if(!results.length)toast('No results')}
  render();
 }catch(e){toast(e.message)}
}
async function importList(id){
 let items=[],page='';
 do{const d=await api('playlistItems',{part:'snippet',playlistId:id,maxResults:50,pageToken:page});
  items.push(...d.items.filter(i=>i.snippet.videoOwnerChannelTitle).map(i=>toTrack(i.snippet.resourceId.videoId,i.snippet)));page=d.nextPageToken||'';
 }while(page&&items.length<200);
 let name='Imported playlist',n=2;while(Object.hasOwn(S.lists,name))name='Imported playlist '+n++;
 S.lists[name]=items;save();tab='library';libTab='lists';openList=name;toast(`Imported ${items.length} tracks`);
}
async function loadTrending(){
 try{const d=await api('videos',{part:'snippet',chart:'mostPopular',videoCategoryId:'10',regionCode:C().region,maxResults:20});
  trending=d.items.map(i=>toTrack(i.id,i.snippet));render()}catch(e){toast(e.message)}
}

/* ---------- Playback ---------- */
window.onYouTubeIframeAPIReady=()=>{
 player=new YT.Player('yt',{playerVars:{playsinline:1,rel:0},events:{
  onReady(){ready=true;player.setVolume(S.volume);const t=current();if(t){pending?player.loadVideoById(t.id):player.cueVideoById(t.id)}},
  onStateChange(e){
   playing=e.data===1||e.data===3;
   if(e.data===1){fails=0;player.setPlaybackRate(S.speed);fillInfo()}
   if(e.data===0){if(S.repeat==='one'){player.seekTo(0);player.playVideo()}else if(C().autoplay)step(1,true)}
   renderPlayer();
  },
  onError(){playing=false;toast('This video cannot be played here');if(++fails<Math.min(S.queue.length,5))step(1,true)}
 }});
};
function fillInfo(){
 const t=current(),d=player.getVideoData?.();
 if(!t||!d?.title||d.video_id!==t.id||t.title!=='YouTube track')return;
 const info={title:d.title,artist:d.author||''};
 [S.queue,S.favs,S.history,results,...Object.values(S.lists)].forEach(a=>a.forEach(x=>x.id===t.id&&Object.assign(x,info)));
 if(S.plays[t.id])Object.assign(S.plays[t.id],info);
 save();render();
}
function playFrom(list,i){S.queue=list.map(t=>({...t}));S.index=i;start()}
function start(){
 const t=current();if(!t)return;
 S.history=[{...t},...S.history.filter(x=>x.id!==t.id)].slice(0,100);
 const p=S.plays[t.id]||={title:t.title,artist:t.artist,n:0,sec:0};p.n++;
 playing=true;save();render();
 if(ready)player.loadVideoById(t.id);else pending=true;
}
function step(dir,auto){
 const n=S.queue.length;if(!n)return;
 let i=S.index+dir;
 if(S.shuffle&&n>1){do i=Math.floor(Math.random()*n);while(i===S.index)}
 else if(i>=n){if(auto&&S.repeat!=='all')return;i=0}
 else if(i<0)i=n-1;
 S.index=i;start();
}
function toggle(){if(!ready||!current())return;playing?player.pauseVideo():player.playVideo()}
setInterval(()=>{
 if(!ready||!player.getDuration)return;
 const d=player.getDuration()||0,c=player.getCurrentTime()||0,t=current();
 if(player.getPlayerState?.()===1&&t&&S.plays[t.id]){S.plays[t.id].sec+=.5;if(Date.now()-lastSave>10000){lastSave=Date.now();save()}}
 $('#miniline').style.width=d?c/d*100+'%':'0';
 if(!seeking){$('#cur').textContent=time(c);$('#dur').textContent=time(d);$('#seek').value=d?c/d*1000:0}
},500);

/* ---------- Views ---------- */
const shown=k=>C()[k].filter(x=>x.on);
function tracks(list,src,empty){
 sources[src]=list;
 if(!list.length)return`<p class="sub">${empty}</p>`;
 return`<div class="tracks ${src==='queue'?'':C().view}">`+list.map((t,i)=>{
  const on=src==='queue'?i===S.index:t.id===current()?.id;
  return`<div class="track ${on?'active':''}" data-src="${src}" data-i="${i}" tabindex="0"><img src="${thumb(t.id)}" alt="" loading="lazy"><div class="t"><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></div><button class="icon ${isFav(t.id)?'on':''}" data-act="fav" aria-label="Like">${ic('heart',isFav(t.id))}</button><button class="icon" data-act="more" aria-label="More">${ic('more')}</button></div>`}).join('')+'</div>';
}
function stats(){
 const all=Object.entries(S.plays).map(([id,p])=>({id,...p})).filter(p=>validId(p.id)),artists={};
 all.forEach(p=>p.artist&&(artists[p.artist]=(artists[p.artist]||0)+p.n));
 return{minutes:Math.round(all.reduce((s,p)=>s+p.sec,0)/60),songs:all.sort((a,b)=>b.n-a.n),artists:Object.entries(artists).sort((a,b)=>b[1]-a[1])};
}
let mixes=[];
function buildMixes(){
 const pool=[...new Map([...S.favs,...S.history].map(t=>[t.id,t])).values()],top=cleanTracks(stats().songs).slice(0,25);
 mixes=[['On repeat',top],['Liked mix',S.favs],...stats().artists.slice(0,6).map(([a])=>[a+' mix',pool.filter(t=>t.artist===a)])].filter(m=>m[1].length);
}
const searchBox=()=>`<form class="row" id="searchform"><input class="field" name="q" placeholder="Songs, artists or a YouTube link" aria-label="Search" required><button class="btn primary">Go</button></form>`;
const btn=(act,label,v='',cls='')=>`<button class="btn ${cls}" data-act="${act}" data-v="${esc(v)}">${esc(label)}</button>`;
const title=t=>`<h1 class="title">${t}</h1>`;
const TILE={liked:['heart','liked'],playlists:['queue','playlists'],library:['library','library'],moods:['mood','moods']};
const home={
 banner(l){return`<button class="card banner" data-act="go" data-v="stats"><span class="eyebrow">Your ${new Date().getFullYear()}</span><big>${esc(C().bannertitle)}</big><span class="sub">${stats().minutes.toLocaleString()} minutes listened in this app</span></button>`},
 tiles(){return`<div class="tiles">${shown('tiles').map(t=>`<button class="card tile" data-act="tile" data-v="${t.id}"><i>${ic(TILE[t.id][0],t.id==='liked')}</i><span>${esc(t.label)}</span></button>`).join('')}</div>`},
 mixes(l){buildMixes();return`<h2>${esc(l)}</h2>`+(mixes.length?`<div class="shelf">${mixes.map(([n,a],i)=>`<button class="mix" data-act="mix" data-v="${i}"><div>${a.slice(0,2).map(t=>`<img src="${thumb(t.id)}" alt="">`).join('')}</div><b>${esc(n)}</b><small>${a.length} songs</small></button>`).join('')}</div>`:'<p class="sub">Play a few songs and your mixes appear here.</p>')},
 recent(l){return`<h2>${esc(l)}</h2>${tracks(S.history.slice(0,6),'recent','Nothing yet. Search for a song.')}`},
 trending(l){return`<h2>${esc(l)}</h2>${btn('trending',trending.length?'Refresh':'Load chart')}${trending.length?tracks(trending,'trend',''):''}`}
};
function optionRow(k){
 const[label,,type,min,max]=FLAT[k],v=C()[k];
 const ctl=type==='range'?`<input type="range" data-set="${k}" min="${min}" max="${max}" value="${v}">`
  :type==='check'?`<input type="checkbox" data-set="${k}" ${v?'checked':''}>`
  :type==='text'?`<input class="field" data-set="${k}" value="${esc(v)}">`
  :`<select class="field" data-set="${k}">${type.map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('')}</select>`;
 return`<label class="set"><span>${label}</span>${ctl}</label>`;
}
const section=(name,body)=>`<details class="card" data-sec="${name}" ${openSec===name?'open':''}><summary>${name}</summary>${body}</details>`;
const views={
 home(){const h=new Date().getHours(),c=C();
  return`<header class="hero"><div class="who">${c.showdate?`<div class="eyebrow">${new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}</div>`:''}<h1>${esc(c.greeting||'Good '+(h<12?'morning':h<18?'afternoon':'evening'))}</h1><div class="sub">${esc(c.name)}</div></div><button class="round" data-act="go" data-v="search" aria-label="Search">${ic('search')}</button><button class="round" data-act="go" data-v="style" aria-label="Customise">${c.avatar?`<img src="${c.avatar}" alt="">`:ic('style')}</button></header>
  ${shown('sections').map(s=>home[s.id](s.label)).join('')}`},
 search(){return`${title('Search')}${searchBox()}<h2>Results</h2>${tracks(results,'results','Results appear here.')}`},
 moods(){return`${title('Moods & genres')}<div class="tiles">${['Country classics','Gospel','Zambian hits','Amapiano','Afrobeats','Love songs','Chill','Workout','Hip hop','Reggae','Jazz','Worship'].map(g=>`<button class="card tile" data-act="mood" data-v="${g}"><i>${ic('mood')}</i><span>${g}</span></button>`).join('')}</div>`},
 library(){
  let body;
  if(libTab==='favs')body=tracks(S.favs,'favs','Tap the heart on a song to save it.');
  else if(libTab==='history')body=tracks(S.history,'history','No history yet.')+(S.history.length?btn('clearh','Clear history'):'');
  else if(openList&&Object.hasOwn(S.lists,openList))body=`<div class="row">${btn('back','← All')}${btn('rename','Rename')}${btn('dellist','Delete')}</div><h2>${esc(openList)}</h2>${tracks(S.lists[openList],'list','Add songs from their ••• menu.')}`;
  else body=`${btn('newlist','+ New playlist','','primary')}<div class="tracks" style="margin-top:12px">${Object.keys(S.lists).map(n=>btn('open',`${n} · ${S.lists[n].length}`,n)).join('')}</div>`;
  return`${title('Library')}<div class="row">${[['favs','Liked'],['lists','Playlists'],['history','History']].map(([v,l])=>btn('lib',l,v,v===libTab?'sel':'')).join('')}</div><div style="margin-top:14px">${body}</div>`},
 queue(){return`${title('Up next')}${tracks(S.queue,'queue','Your queue is empty.')}${S.queue.length?btn('clearq','Clear queue'):''}`},
 stats(){const s=stats();
  return`${title('Your listening')}<div class="card banner"><span class="eyebrow">Minutes</span><big>${s.minutes.toLocaleString()}</big><span class="sub">${s.songs.length} different songs</span></div><h2>Top artists</h2>${s.artists.slice(0,5).map(([a,n],i)=>`<p class="card" style="padding:12px 16px;margin-bottom:8px">${i+1}. <b>${esc(a)}</b> <small>${n} plays</small></p>`).join('')||'<p class="sub">Nothing yet.</p>'}<h2>Top songs</h2>${tracks(cleanTracks(s.songs).slice(0,10),'top','Nothing yet.')}`},
 style(){const c=C();
  return`${title('Style studio')}
  ${section('Themes and colours',`<div class="row">${Object.entries(THEMES).map(([n,t])=>`<button class="btn" data-act="theme" data-v="${n}" style="background:linear-gradient(135deg,${t.bg} 55%,${t.accent});color:${t.text};border:2px solid ${n===c.theme?'var(--accent)':'#8884'}">${n}</button>`).join('')}</div>${COLORS.map(([k,l])=>`<label class="set"><span>${l}</span><input type="color" data-color="${k}" value="${c.colors[k]}"></label>`).join('')}`)}
  ${section('Photos',['hero','avatar'].map(k=>`<div class="set"><span>${k==='hero'?'Header picture':'Profile picture'}</span><span class="row"><label class="btn">Choose<input type="file" accept="image/*" data-photo="${k}" hidden></label>${c[k]?btn('nophoto','Remove',k):''}</span></div>`).join(''))}
  ${Object.entries(OPTS).map(([n,o])=>section(n,Object.keys(o).map(optionRow).join(''))).join('')}
  ${section('Arrange and rename',Object.entries(LISTS).map(([k,[n]])=>`<h2>${n}</h2>`+c[k].map((x,i)=>`<div class="set" style="justify-content:flex-start"><input type="checkbox" data-list="${k}" data-i="${i}" ${x.on?'checked':''} ${x.id==='style'?'disabled':''} aria-label="Show ${esc(x.label)}">${['sections','tiles','tabs'].includes(k)?`<input class="field" data-rename="${k}" data-i="${i}" value="${esc(x.label)}" aria-label="Name">`:`<span style="flex:1">${esc(x.label)}</span>`}<button class="icon" data-act="up" data-v="${k}:${i}" aria-label="Move up">↑</button><button class="icon" data-act="downrow" data-v="${k}:${i}" aria-label="Move down">↓</button></div>`).join('')).join(''))}
  ${section('Sound and sleep',`<label class="set"><span>Volume</span><input type="range" data-state="volume" min="0" max="100" value="${S.volume}"></label><label class="set"><span>Speed</span><select class="field" data-state="speed">${[.75,1,1.25,1.5].map(v=>`<option ${v===S.speed?'selected':''}>${v}</option>`).join('')}</select></label>${btn('sleep','Set sleep timer')}`)}
  ${section('YouTube',`<label class="set"><span>API key</span><input class="field" type="password" data-key value="${esc(c.key)}" autocomplete="off"></label><p class="sub">Kept only on this device. Needed for search, charts and playlist import.</p>`)}
  ${section('Backup and reset',`<div class="row" style="padding-bottom:12px">${btn('export','Export everything')}<label class="btn">Import<input type="file" id="import" accept=".json" hidden></label>${btn('reset','Reset style')}</div>`)}`}
};
function render(){
 sources={};
 const m=$('#main'),y=m.scrollTop,q=m.querySelector('#searchform input')?.value;
 m.innerHTML=views[tab]();m.scrollTop=y;
 const box=m.querySelector('#searchform input');if(box&&q)box.value=q;
 $('#nav').innerHTML=C().tabs.filter(t=>t.on||t.id==='style').map(t=>`<button class="${tab===t.id?'sel':''}" data-tab="${t.id}">${ic(t.id)}<small>${esc(t.label)}</small></button>`).join('');
 renderPlayer();
}
function renderPlayer(){
 const t=current(),c=C();
 if(!t)npOpen=false;
 $('#np').hidden=!npOpen;$('#mini').hidden=!t;$('.line').hidden=!t;
 if(t){
  document.documentElement.style.setProperty('--cover',`url(${thumb(t.id)})`);
  $('#mini').innerHTML=`<img src="${thumb(t.id)}" alt=""><div class="t"><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></div><button class="icon" data-act="toggle" aria-label="Play or pause">${ic(playing?'pause':'play',true)}</button><button class="icon" data-act="next" aria-label="Next">${ic('next',true)}</button>`;
  $('#nphead').innerHTML=`<div class="t"><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></div><button class="round glassbtn ${isFav(t.id)?'on':''}" data-act="favnow" aria-label="Like">${ic('heart',isFav(t.id))}</button><button class="round glassbtn" data-act="morenow" aria-label="More">${ic('more')}</button>`;
 }
 const b=(a,i,l,s=true)=>`<button class="icon" data-act="${a}" aria-label="${l}">${i.startsWith('<')?i:ic(i,s)}</button>`;
 $('#transport').innerHTML=b('prev','prev','Previous')+(c.skip?b('back10','<small>−10</small>','Back 10 seconds'):'')+`<button id="play" data-act="toggle" aria-label="Play or pause">${ic(playing?'pause':'play',true)}</button>`+(c.skip?b('fwd10','<small>+10</small>','Forward 10 seconds'):'')+b('next','next','Next');
 $('#extras').innerHTML=shown('extras').map(x=>`<button class="icon ${(x.id==='shuffle'&&S.shuffle)||(x.id==='repeat'&&S.repeat!=='off')?'on':''}" data-act="${x.id}" aria-label="${x.label}">${ic(x.id==='sleep'?'moon':x.id)}</button>`).join('');
 c.np.forEach((x,i)=>{const el=$(`[data-np=${x.id}]`);el.style.order=i;el.hidden=!x.on||(x.id==='extras'&&!shown('extras').length)});
 placeVideo();
}
function openNP(){if(current()){npOpen=true;renderPlayer()}}
function go(v){tab=v;npOpen=false;render();$('#main').scrollTop=0}

/* ---------- Menus ---------- */
function menu(heading,items){
 const d=$('#menu');d.innerHTML=`<b>${esc(heading)}</b>`;
 [...items,['Cancel',()=>{}]].forEach(([label,fn])=>{const b=document.createElement('button');b.className='btn';b.textContent=label;b.onclick=()=>{d.close();fn();save();render()};d.append(b)});
 d.showModal();
}
function askName(q,value=''){
 const n=prompt(q,value)?.trim();if(!n)return null;
 if(Object.hasOwn(S.lists,n)||n in Object.prototype){toast('Choose a different name');return null}
 return n;
}
function trackMenu(track,src,i){
 const t={...track},add=at=>{S.queue.splice(at,0,t);if(S.index<0){S.index=0;start()}};
 const items=[['Play next',()=>add(S.index+1)],['Add to queue',()=>add(S.queue.length)],
  ...Object.keys(S.lists).map(n=>['Add to '+n,()=>{if(!S.lists[n].some(x=>x.id===t.id))S.lists[n].push(t);toast('Added')}]),
  ['Add to a new playlist',()=>{const n=askName('Playlist name');if(n)S.lists[n]=[t]}]];
 if(src==='queue'){
  const move=d=>{const j=i+d,q=S.queue;if(j<0||j>=q.length)return;[q[i],q[j]]=[q[j],q[i]];if(S.index===i)S.index=j;else if(S.index===j)S.index=i};
  items.push(['Move up',()=>move(-1)],['Move down',()=>move(1)]);
  if(i!==S.index)items.push(['Remove from queue',()=>{S.queue.splice(i,1);if(i<S.index)S.index--}]);
 }
 if(src==='list')items.push(['Remove from playlist',()=>S.lists[openList].splice(i,1)]);
 menu(t.title,items);
}
const sleepMenu=()=>menu('Sleep timer',[0,15,30,45,60].map(m=>[m?m+' minutes':'Off',()=>{clearTimeout(sleepT);if(m)sleepT=setTimeout(()=>ready&&player.pauseVideo(),m*60000);toast(m?`Pausing in ${m} minutes`:'Sleep timer off')}]));
const like=t=>{const f=S.favs.findIndex(x=>x.id===t.id);f<0?S.favs.unshift({...t}):S.favs.splice(f,1)};
const moveRow=(v,d)=>{const[k,i]=v.split(':'),a=C()[k],j=+i+d;if(a[j])[a[i],a[j]]=[a[j],a[i]]};

/* ---------- Events ---------- */
const actions={
 go,lib:v=>{libTab=v;openList=null},open:v=>openList=v,back:()=>openList=null,
 tile:v=>{openList=null;if(v==='liked'){libTab='favs';go('library')}else if(v==='playlists'){libTab='lists';go('library')}else go(v)},
 mix:v=>{const a=[...mixes[v][1]].sort(()=>Math.random()-.5);playFrom(a,0);openNP()},
 mood:v=>search(v),trending:()=>loadTrending(),
 newlist:()=>{const n=askName('Playlist name');if(n)S.lists[n]=[]},
 rename:()=>{const n=askName('New name',openList);if(n){S.lists[n]=S.lists[openList];delete S.lists[openList];openList=n}},
 dellist:()=>{if(confirm('Delete this playlist?')){delete S.lists[openList];openList=null}},
 clearh:()=>S.history=[],clearq:()=>{const t=current();S.queue=t?[t]:[];S.index=t?0:-1},
 theme:v=>{C().theme=v;C().colors={...THEMES[v]};applyLook()},
 nophoto:v=>{C()[v]='';applyLook()},
 up:v=>moveRow(v,-1),downrow:v=>moveRow(v,1),
 reset:()=>{if(confirm('Reset the style? Your songs and API key stay.')){S.settings={...defaults(),key:C().key};applyLook()}},
 export:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({...S,settings:{...C(),key:''}})],{type:'application/json'}));a.download='wavelength-backup.json';a.click()},
 toggle,next:()=>step(1),prev:()=>step(-1),
 back10:()=>ready&&player.seekTo(Math.max(0,player.getCurrentTime()-10),true),fwd10:()=>ready&&player.seekTo(player.getCurrentTime()+10,true),
 shuffle:()=>{S.shuffle=!S.shuffle;toast('Shuffle '+(S.shuffle?'on':'off'))},
 repeat:()=>{S.repeat={off:'all',all:'one',one:'off'}[S.repeat];toast('Repeat: '+S.repeat)},
 queue:()=>go('queue'),sleep:sleepMenu,
 favnow:()=>like(current()),morenow:()=>trackMenu(current())
};
document.addEventListener('click',e=>{
 if(e.target.closest('#npclose')){npOpen=false;renderPlayer();return}
 const nav=e.target.closest('[data-tab]');if(nav){go(nav.dataset.tab);return}
 const act=e.target.closest('[data-act]'),row=e.target.closest('.track');
 if(row){
  const{src}=row.dataset,i=+row.dataset.i,t=sources[src][i];
  if(act?.dataset.act==='fav'){like(t);save();render()}
  else if(act)trackMenu(t,src,i);
  else{if(src==='queue'){S.index=i;start()}else playFrom(sources[src],i);openNP()}
  return;
 }
 if(act){actions[act.dataset.act](act.dataset.v);save();if(!['go','tile','queue','mood','mix'].includes(act.dataset.act))render();return}
 if(e.target.closest('#mini'))openNP();
});
document.addEventListener('toggle',e=>{const s=e.target.dataset?.sec;if(s){if(e.target.open)openSec=s;else if(openSec===s)openSec=''}},true);
document.addEventListener('submit',e=>{if(e.target.id==='searchform'){e.preventDefault();search(e.target.q.value)}});
document.addEventListener('input',e=>{
 const el=e.target,d=el.dataset;
 if(d.set){const o=FLAT[d.set];C()[d.set]=o[2]==='check'?el.checked:o[2]==='range'?+el.value:el.value;applyLook();placeVideo();save()}
 else if(d.color){C().colors[d.color]=el.value;applyLook();save()}
 else if(d.rename){C()[d.rename][d.i].label=el.value;save()}
 else if('key' in d){C().key=el.value.trim();save()}
 else if(d.state){S[d.state]=+el.value;if(ready)d.state==='volume'?player.setVolume(S.volume):player.setPlaybackRate(S.speed);save()}
});
function shrink(file,size){
 return new Promise((ok,no)=>{const img=new Image(),url=URL.createObjectURL(file);
  img.onload=()=>{const k=Math.min(1,size/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);ok(c.toDataURL('image/jpeg',.82))};
  img.onerror=no;img.src=url});
}
document.addEventListener('change',async e=>{
 const el=e.target,d=el.dataset;
 if(d.photo){try{C()[d.photo]=await shrink(el.files[0],d.photo==='hero'?1100:240);applyLook();save();render()}catch{toast('Could not read that picture')}}
 else if(el.id==='import'){
  try{const x=JSON.parse(await el.files[0].text()),key=C().key;
   S.settings={...cleanSettings(x.settings),key};S.favs=cleanTracks(x.favs);S.history=cleanTracks(x.history);
   S.lists=Object.fromEntries(Object.entries(x.lists||{}).map(([n,a])=>[n,cleanTracks(a)]));
   S.plays=Object.fromEntries(Object.entries(x.plays||{}).filter(([id,p])=>validId(id)&&p).map(([id,p])=>[id,{title:String(p.title),artist:String(p.artist||''),n:+p.n||0,sec:+p.sec||0}]));
   save();applyLook();render();toast('Backup restored')}catch{toast('That is not a valid backup file')}
 }else if(d.list){C()[d.list][d.i].on=el.checked;save();render()}
 else if(d.rename||d.set||'key' in d){if(d.rename)render();else if(d.set==='view'||d.set==='skip')render()}
});
document.addEventListener('keydown',e=>{
 if(/INPUT|SELECT|TEXTAREA|BUTTON|SUMMARY/.test(e.target.tagName)||$('#menu').open)return;
 if(e.key==='Enter'&&(e.target.id==='mini'||e.target.classList.contains('track')))e.target.click();
 else if(e.code==='Space'){e.preventDefault();toggle()}
 else if(e.key==='n')step(1);else if(e.key==='p')step(-1);else if(e.key==='Escape'){npOpen=false;renderPlayer()}
 else if(e.key==='/'){e.preventDefault();go('search');$('#searchform input').focus()}
});
$('#seek').oninput=()=>seeking=true;
$('#seek').onchange=e=>{if(ready)player.seekTo(e.target.value/1000*player.getDuration(),true);seeking=false};
$('#npclose').innerHTML=ic('down');

applyLook();render();
if(location.protocol==='file:')toast('YouTube blocks playback from a local file. Open this app from a web address.');
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
const tag=document.createElement('script');tag.src='https://www.youtube.com/iframe_api';tag.onerror=()=>toast('Could not reach YouTube. Check your connection.');document.head.append(tag);
