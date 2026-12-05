
"use strict";
/* ---------- theme (light default, saved in localStorage) ---------- */
const THEME_KEY="fc_theme";
const getTheme=()=>{try{return localStorage.getItem(THEME_KEY)==="dark"?"dark":"light"}catch(e){return"light"}};
function applyTheme(t){document.documentElement.setAttribute("data-theme",t);const b=document.getElementById("themeBtn");if(b){b.textContent=t==="dark"?"🌙":"☀️";b.title=t==="dark"?"Dark mode (switch to light)":"Light mode (switch to dark)";b.setAttribute("aria-label",b.title);b.setAttribute("aria-pressed",t==="dark")}const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==="dark"?"#0f1424":"#ffffff"}
function toggleTheme(){const t=getTheme()==="dark"?"light":"dark";try{localStorage.setItem(THEME_KEY,t)}catch(e){}applyTheme(t)}
applyTheme(getTheme());
/* ---------- storage ---------- */
const K="family_connect_v1",uid=()=>Math.random().toString(36).slice(2,9);
const demo=()=>{const m=(id,name,g,dob,o={})=>({id,name,gender:g,dob,sample:1,photo:`assets/images/avatars/${id}.svg`,...o});return{
settings:{name:"Sample Family",desc:"Sample data - replace with your real family.",cur:"₹",fmt:"en-GB"},
members:[m("m1","Raman","M","1945-03-12",{rel:"Grandfather",spouse:"m2",edu:"B.A.",occ:"Retired Teacher",bio:"Sample biography."}),
m("m2","Savitri","F","1950-07-21",{rel:"Grandmother",spouse:"m1"}),
m("m3","Kumar","M","1972-05-02",{rel:"Father",father:"m1",mother:"m2",spouse:"m4",occ:"Engineer",work:"Sample Works",marr:"1998-11-14"}),
m("m4","Lakshmi","F","1975-09-17",{rel:"Mother",spouse:"m3",occ:"Doctor"}),
m("m5","Jagan","M","1999-04-10",{rel:"Self",father:"m3",mother:"m4",edu:"B.Tech",occ:"Software Developer",work:"Sample Tech"}),
m("m6","Ravi","M","2002-06-25",{rel:"Brother",father:"m3",mother:"m4",edu:"B.Com"}),
m("m7","Riya","F","2006-04-26",{rel:"Sister",father:"m3",mother:"m4"}),
m("m8","Arun","M","1997-12-30",{rel:"Cousin"})],
history:[{id:"h1",mid:"m5",year:2017,text:"Completed school."},{id:"h2",mid:"m5",year:2021,text:"Graduated B.Tech."},{id:"h3",mid:"m5",year:2022,text:"Started career."}],
events:[{id:"e1",title:"Riya's Birthday",cat:"Birthday",date:ds(5),time:"18:00",venue:"Home",rsvp:{m5:"Going"},sample:1},{id:"e2",title:"Family Get-together",cat:"Family Gathering",date:ds(12),time:"17:00",venue:"Club House",rsvp:{},sample:1}],
expenses:[{id:"x1",title:"Dinner at Hotel",amt:10000,cat:"Food",date:ds(-2),paid:"m5",parts:["m5","m6","m3","m8"],mode:"equal",split:{},sample:1},
{id:"x2",title:"Groceries",amt:4500,cat:"Groceries",date:ds(-6),paid:"m4",parts:["m4","m3"],mode:"percent",split:{m4:60,m3:40},sample:1}],
settle:[],memories:[{id:"p1",title:"Family Vacation",date:ds(-30),loc:"Ooty",cat:"Trip",desc:"Sample memory.",mids:["m5","m6"]}],
ann:[{id:"a1",title:"Annual gathering planned",desc:"Sample announcement.",pri:"Important",date:ds(0)}],log:[]}};
function ds(n){const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)}
const sample=()=>window.FAMILY_SEED?JSON.parse(JSON.stringify(window.FAMILY_SEED)):demo();
let S;const load=()=>{try{S=JSON.parse(localStorage.getItem(K))||sample();if(S.members&&S.members.length&&S.members.every(m=>m.sample))S=sample();
/* one-time: fill empty events/expenses/settlements/etc. from base data (never overwrites existing records) */
const B=window.FAMILY_SEED;if(B&&B.baseData&&S.baseData!==B.baseData){const isBase=x=>x.sample||/^(ev|x|s)\d{1,2}$/.test(x.id),only=["events","expenses","settle"].every(k=>(S[k]||[]).every(isBase));if(only){const c=JSON.parse(JSON.stringify(B));["events","expenses","settle"].forEach(k=>S[k]=c[k]);["memories","ann","log"].forEach(k=>{if(!(S[k]&&S[k].length))S[k]=c[k]});S.baseData=B.baseData;localStorage.setItem(K,JSON.stringify(S))}}if(B&&B.eventsRev&&S.eventsRev!==B.eventsRev){S.events=JSON.parse(JSON.stringify(B.events));(S.ann||[]).forEach(a=>{if(a.ev){const n=(B.ann||[]).find(x=>x.id===a.id);if(n)Object.assign(a,{title:n.title,desc:n.desc,ev:n.ev});else delete a.ev}});(S.log||[]).forEach(l=>{if(l.t==="Event created: Family Get-together - Pongal")l.t="Event created: Pongal Celebration"});S.eventsRev=B.eventsRev;try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}mergeTree(B)}catch(e){S=sample()}};
/* new people added in js/data.js (treeRev) are merged into what this browser already holds; existing records and edits are kept */
function mergeTree(B){if(!B||!B.treeRev||S.treeRev===B.treeRev||!Array.isArray(S.members))return;const have=new Map(S.members.map(m=>[m.id,m]));
B.members.forEach(m=>{const x=have.get(m.id);if(!x){if(m.since>(S.treeRev||0)&&m.since<=B.treeRev){const c=JSON.parse(JSON.stringify(m));S.members.push(c);have.set(c.id,c)}}else["father","mother","spouse"].forEach(k=>{if(!x[k]&&m[k])x[k]=m[k]})});
(B.patch||[]).forEach(p=>{const x=have.get(p.id);if(x&&(x[p.k]||"")===p.from)x[p.k]=p.to});S.treeRev=B.treeRev;try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){toast("Storage error: "+e.message)}};
const log=t=>{S.log.unshift({t,at:Date.now()});S.log=S.log.slice(0,20)};
/* ---------- utils ---------- */
const $=s=>document.querySelector(s),esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const M=id=>S.members.find(m=>m.id===id),nm=id=>M(id)?.name||"—",cur=()=>S.settings.cur;
const money=n=>cur()+Number(n||0).toLocaleString("en-IN",{maximumFractionDigits:2});
const fd=d=>{if(!d)return"—";const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(d);return m?`${m[3]}-${m[2]}-${m[1]}`:String(d)};
const toISO=t=>{const m=/^\s*(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})\s*$/.exec(t||"");if(!m)return"";const d=+m[1],mo=+m[2],y=+m[3],x=new Date(y,mo-1,d);return x.getFullYear()===y&&x.getMonth()===mo-1&&x.getDate()===d?`${y}-${String(mo).padStart(2,"0")}-${String(d).padStart(2,"0")}`:""};
const age=(d,e)=>d?Math.floor(((e?new Date(e):Date.now())-new Date(d))/31557600000):null;
const nextOcc=d=>{if(!d)return 1e9;const t=new Date(),x=new Date(d+"T00:00");let n=new Date(t.getFullYear(),x.getMonth(),x.getDate());if(n<new Date(t.getFullYear(),t.getMonth(),t.getDate()))n.setFullYear(t.getFullYear()+1);return Math.round((n-new Date(t.getFullYear(),t.getMonth(),t.getDate()))/864e5)};
const nextDate=d=>{if(!d)return"";const t=new Date(),x=new Date(d+"T00:00");let n=new Date(t.getFullYear(),x.getMonth(),x.getDate());if(n<new Date(t.getFullYear(),t.getMonth(),t.getDate()))n.setFullYear(t.getFullYear()+1);return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`};
const initials=n=>String(n).replace(/\(.*?\)/g,"").trim().split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase();
const av=(m,c="")=>m.ph?`<div class="av ${c}">＋</div>`:m.photo?`<img class="av ${c}" src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'av ${c}',textContent:'${esc(initials(m.name))}'}))">`:`<div class="av ${c}">${esc(initials(m.name))}</div>`;
const toast=t=>{const d=document.createElement("div");d.textContent=t;d.style.cssText="position:fixed;bottom:90px;left:50%;transform:translateX(-50%);background:var(--tx);color:var(--bg);padding:10px 18px;border-radius:12px;z-index:99;box-shadow:0 8px 24px rgba(0,0,0,.3);max-width:90vw;text-align:center";document.body.append(d);setTimeout(()=>d.remove(),2400)};
const dlg=$("#dlg");/* ---------- modal manager: one shared <dialog>, behaviour applied to every popup ---------- */
const closeDlg=()=>{if(dlg.open)dlg.close()};dlg.tabIndex=-1;
{const nativeShow=dlg.showModal.bind(dlg);let downOutside=false;
const outside=e=>{const r=dlg.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};
/* every popup goes through here: single instance, close (X) button, scroll lock, focus */
dlg.showModal=()=>{if(!dlg.open){nativeShow();document.documentElement.classList.add("modal-open")}
dlg.querySelectorAll(":scope>.dx").forEach(b=>b.remove());dlg.querySelectorAll(":scope>h3>.dx").forEach(b=>b.remove());
const x=document.createElement("button");x.type="button";x.className="dx";x.setAttribute("aria-label","Close");x.title="Close";x.textContent="✕";x.onclick=closeDlg;
const h=dlg.querySelector(":scope>h3");if(h)h.append(x);else{x.classList.add("float");dlg.prepend(x)}
dlg.scrollTop=0;const f=dlg.querySelector("#ff input:not([type=hidden]):not([type=file]),#ff select,#ff textarea");
if(f&&matchMedia("(pointer:fine)").matches)f.focus({preventScroll:true});else if(!f)dlg.focus({preventScroll:true})};
/* click outside closes view-style popups; forms are protected so typed data is not lost by a stray click */
dlg.addEventListener("pointerdown",e=>{downOutside=outside(e)});
dlg.addEventListener("click",e=>{if(downOutside&&outside(e)&&!dlg.querySelector("#ff"))closeDlg();downOutside=false});
/* Esc / any close path: reset state so nothing lingers */
dlg.addEventListener("close",()=>{if(dlg.open)return;dlg.classList.remove("lbx");delete dlg.dataset.eid;dlg.innerHTML="";document.documentElement.classList.remove("modal-open")})}
const IMG={};let _db;
const idb=()=>_db||(_db=new Promise((res,rej)=>{if(!window.indexedDB)return rej();const r=indexedDB.open("fc_images",1);r.onupgradeneeded=()=>r.result.createObjectStore("i");r.onsuccess=()=>res(r.result);r.onerror=rej}));
const idbPut=(k,v)=>idb().then(db=>db.transaction("i","readwrite").objectStore("i").put(v,k)).catch(()=>{});
const idbDel=k=>idb().then(db=>db.transaction("i","readwrite").objectStore("i").delete(k)).catch(()=>{});
const idbAll=()=>idb().then(db=>new Promise(res=>{const o={},c=db.transaction("i").objectStore("i").openCursor();c.onsuccess=()=>{const x=c.result;if(x){o[x.key]=x.value;x.continue()}else res(o)};c.onerror=()=>res(o)})).catch(()=>({}));
const pic=p=>p?(p.startsWith("idb:")?IMG[p.slice(4)]||"":p):"";
const shrink=(f,mx=240)=>new Promise(r=>{const i=new Image,u=URL.createObjectURL(f);i.onload=()=>{const c=document.createElement("canvas"),s=Math.min(1,mx/Math.max(i.width,i.height));c.width=i.width*s;c.height=i.height*s;c.getContext("2d").drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);r(c.toDataURL("image/jpeg",.8))};i.onerror=()=>r("");i.src=u});
function confirmDo(msg,fn){dlg.classList.remove("lbx");dlg.innerHTML=`<h3>Please confirm</h3><p>${esc(msg)}</p><div class="dact"><button class="btn o" id="no">Cancel</button><button class="btn d" id="yes">Confirm</button></div>`;dlg.showModal();$("#no").onclick=closeDlg;$("#yes").onclick=()=>{dlg.close();fn()}}
/* generic form: fields [{k,l,t,o,r,h}] */
function form(title,fields,v,cb){const f=x=>{const val=v[x.k]??"";const o=(x.o||[]).map(p=>Array.isArray(p)?p:[p,p]);
if(x.t==="select")return`<label>${x.l}</label><select name="${x.k}"><option value="">—</option>${o.map(p=>`<option value="${esc(p[0])}" ${p[0]==val?"selected":""}>${esc(p[1])}</option>`).join("")}</select>`;
if(x.t==="file")return`<label>${x.l}</label><input type="file" name="${x.k}" accept="image/*">${val&&pic(val)?`<img src="${esc(pic(val))}" style="width:48px;height:48px;border-radius:50%;object-fit:cover;margin-top:6px">`:""}`;
if(x.t==="multi")return`<label>${x.l}</label>${o.map(p=>`<label class="c"><input type="checkbox" name="${x.k}" value="${p[0]}" ${(val||[]).includes(p[0])?"checked":""}>${esc(p[1])}</label>`).join("")}`;
if(x.t==="textarea")return`<label>${x.l}</label><textarea rows="3" name="${x.k}">${esc(val)}</textarea>${x.h?`<small class="mut">${x.h}</small>`:""}`;
if(x.t==="date")return`<label>${x.l}${x.r?" *":""}</label><div class="dfw"><input type="text" class="dtx" inputmode="numeric" maxlength="10" placeholder="DD-MM-YYYY" autocomplete="off" value="${val?fd(val):""}"><button type="button" class="dbtn" tabindex="-1" aria-label="Pick date">📅<input type="date" class="dpk" name="${x.k}" value="${esc(val)}" aria-label="${esc(x.l)} calendar"></button></div>`;
return`<label>${x.l}${x.r?" *":""}</label><input name="${x.k}" type="${x.t||"text"}" step="any" value="${esc(val)}">`};
dlg.classList.remove("lbx");dlg.innerHTML=`<h3>${title}</h3><form id="ff">${fields.map(f).join("")}<div class="err" id="fe"></div><div class="dact"><button type="button" class="btn o" id="cx">Cancel</button><button class="btn">Save</button></div></form>`;
dlg.showModal();$("#cx").onclick=closeDlg;
$("#ff").onsubmit=async e=>{e.preventDefault();const fm=new FormData(e.target),o={};for(const x of fields)o[x.k]=x.t==="multi"?fm.getAll(x.k):x.t==="file"?fm.get(x.k):(fm.get(x.k)||"").trim();for(const x of fields)if(x.t==="file"){const f=o[x.k];if(f&&f.size){const d=await shrink(f,x.idb?900:240);if(x.idb&&d){const k=uid();IMG[k]=d;idbPut(k,d);o[x.k]="idb:"+k}else o[x.k]=d}else o[x.k]=v[x.k]||""}
const bd=document.querySelector("#ff .dtx.bad");if(bd){$("#fe").textContent="Enter the date as DD-MM-YYYY";bd.focus();return}
for(const x of fields)if(x.r&&!o[x.k]){$("#fe").textContent=x.l+" is required";return}
const er=cb(o);if(er){$("#fe").textContent=er;return}save();dlg.close();render()}}
/* ---------- nav ---------- */
const PAGES=[["dash","Dashboard","🏠"],["members","Family Members","👥"],["tree","Family Tree","🌳"],["events","Family Events","📅"],["expenses","Family Expenses","💰"],["memories","Family Memories","🖼️"],["ann","Announcements","📢"],["settings","Settings","⚙️"]];
const SVGI=d=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS={dash:SVGI('<rect x="3.5" y="3.5" width="7" height="8" rx="2"/><rect x="13.5" y="3.5" width="7" height="5" rx="2"/><rect x="13.5" y="11.5" width="7" height="9" rx="2"/><rect x="3.5" y="14.5" width="7" height="6" rx="2"/>'),
members:SVGI('<circle cx="9" cy="8" r="3.4"/><path d="M2.8 20c.4-3.5 3-5.6 6.2-5.6s5.8 2.1 6.2 5.6"/><path d="M16 4.9a3.2 3.2 0 0 1 0 6.2M18.2 14.8c1.8.7 2.9 2.4 3.1 5.2"/>'),
tree:SVGI('<circle cx="12" cy="5" r="2.4"/><circle cx="5.5" cy="19" r="2.4"/><circle cx="18.5" cy="19" r="2.4"/><path d="M12 7.4V12M12 12H5.5v4.6M12 12h6.5v4.6"/>'),
history:SVGI('<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 3.8v4.7H8.2M12 7.5V12l3 2"/>'),
events:SVGI('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="8.5" cy="14.5" r=".9" fill="currentColor"/><circle cx="12" cy="14.5" r=".9" fill="currentColor"/><circle cx="15.5" cy="14.5" r=".9" fill="currentColor"/>'),
expenses:SVGI('<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"/><rect x="3.5" y="7.5" width="17" height="12.5" rx="3"/><path d="M16.5 13.8h4v-3.6h-4a1.8 1.8 0 0 0 0 3.6z"/>'),
memories:SVGI('<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M4 17.5l4.6-4.4 3.3 3.1 3-2.9 5.1 4.7"/>'),
ann:SVGI('<path d="M4 10.5v3a1 1 0 0 0 1 1h2.5L14 18.5V5.5L7.5 9.5H5a1 1 0 0 0-1 1z"/><path d="M17.2 9a4.3 4.3 0 0 1 0 6M7.6 14.6l1 4.4h2.6l-.9-3.7"/>'),
settings:SVGI('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>')};
const NAVG=[["Overview",["dash"]],["Family",["members","tree","memories"]],["Activity",["events","expenses","ann"]],["System",["settings"]]];
const sbCol=()=>{try{return localStorage.getItem("fc_sb")==="1"}catch(e){return false}};
function navCount(id){try{if(id==="members")return people();if(id==="events")return upEvents().length;if(id==="ann")return S.ann.length}catch(e){}return 0}
function navHTML(){return NAVG.map(([t,ids])=>`<div class="ng"><div class="nt">${t}</div>${ids.map(id=>{const p=PAGES.find(x=>x[0]===id),c=navCount(id);return `<button class="${id===page?"on":""}" data-go="${id}" title="${p[1]}"${id===page?' aria-current="page"':""}><i class="ni">${ICONS[id]}</i><b class="nl">${p[1]}</b>${c?`<em class="nb">${c}</em>`:""}</button>`}).join("")}</div>`).join("")}
let page="dash",arg=null,zoom=1,calMode=false;
const hist=[];
const goBack=()=>{if(hist.length){try{history.back();return}catch(e){}popNav()}else go("members",null,true)};
function popNav(){const h=hist.pop();if(!h)return;if(h.page==="tree")try{tfocus=h.tf}catch(e){}go(h.page,h.arg,true);const v=$("#v");v.style.scrollBehavior="auto";v.scrollTop=h.st;requestAnimationFrame(()=>{v.scrollTop=h.st;v.style.scrollBehavior=""})}
window.addEventListener("popstate",()=>{if(dlg&&dlg.open)dlg.close();if(hist.length)popNav()});
const go=(p,a,bk)=>{a=a||null;if(!bk&&(p!==page||a!==arg)){let tf=null;try{tf=tfocus}catch(e){}hist.push({page,arg,tf,st:$("#v").scrollTop});if(hist.length>60)hist.shift();try{history.pushState({fc:1},"")}catch(e){}}page=p;arg=a;if(p==="tree")autoFit=true;render();const v=$("#v");v.scrollTo(0,0);v.classList.remove("enter");void v.offsetWidth;v.classList.add("enter");setTimeout(()=>v.classList.remove("enter"),600)};
function render(){
$("#nav").innerHTML=navHTML();
const BN=["dash","members","tree","events"],MORE=PAGES.map(p=>p[0]).filter(i=>!BN.includes(i));
$("#bn").innerHTML=BN.map(id=>{const p=PAGES.find(x=>x[0]===id);return `<button class="${id===page?"on":""}" data-go="${id}" aria-label="${p[1]}" title="${p[1]}"><span>${ICONS[id]}</span></button>`}).join("")+`<button class="${MORE.includes(page)||page==="profile"&&false?"on":""}${MORE.includes(page)?"":""}" data-more="1" aria-label="More" title="More"><span>${SVGI('<circle cx="5.5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="18.5" cy="12" r="1.4" fill="currentColor"/>')}</span></button>`;
$("#ms").innerHTML=`<div class="msg2">`+MORE.map(id=>{const p=PAGES.find(x=>x[0]===id);return `<button class="${id===page?"on":""}" data-go="${id}"><span>${ICONS[id]}</span><b>${p[1].replace("Family ","")}</b></button>`}).join("")+`</div>`;
$("#bn [data-more]").classList.toggle("on",MORE.includes(page));
$("#ms").classList.remove("open");
const me=S.members.find(m=>m.rel==="Self")||S.members[0];
$("#pm").innerHTML=me?`${av(me)}<span>${esc(me.name)}</span>`:"";
$("#bc").textContent=soon().length;$("#bc").style.display=soon().length?"":"none";
$("#v").innerHTML=(V[page]||V.dash)();document.title=S.settings.name+" · Family Connect";afterRender()}
function soon(){return occasions().filter(o=>o.days<=7)}
function occasions(){const r=[];S.members.forEach(m=>{if(m.dob&&!m.dod)r.push({t:"Birthday",who:m.name,id:m.id,days:nextOcc(m.dob),d:m.dob});if(m.marr&&!m.dod&&!M(m.spouse)?.dod)r.push({t:"Anniversary",who:m.name+" & "+nm(m.spouse),id:m.id,days:nextOcc(m.marr),d:m.marr})});return r.sort((a,b)=>a.days-b.days)}
const upEvents=()=>S.events.filter(e=>(e.dend||e.date)>=ds(0)).sort((a,b)=>a.date.localeCompare(b.date));
/* expenses math */
function shares(x){const p=x.parts.length?x.parts:[x.paid],o={};
if(x.mode==="custom")p.forEach(i=>o[i]=+x.split[i]||0);else if(x.mode==="percent")p.forEach(i=>o[i]=x.amt*(+x.split[i]||0)/100);else p.forEach(i=>o[i]=x.amt/p.length);return o}
function balances(list=S.expenses){const n={},paid={},share={};S.members.forEach(m=>{n[m.id]=0;paid[m.id]=0;share[m.id]=0});
list.forEach(x=>{const s=shares(x);paid[x.paid]=(paid[x.paid]||0)+x.amt;n[x.paid]=(n[x.paid]||0)+x.amt;for(const i in s){n[i]=(n[i]||0)-s[i];share[i]=(share[i]||0)+s[i]}});
S.settle.forEach(s=>{n[s.from]=(n[s.from]||0)+s.amt;n[s.to]=(n[s.to]||0)-s.amt});return{n,paid,share}}
const monthKey=d=>d.slice(0,7),thisMonth=()=>ds(0).slice(0,7);
/* ---------- views ---------- */
const V={};
const hd=(t,sub,btn="")=>`<div class="tools" style="justify-content:space-between"><div><h1>${t}</h1><div class="mut">${sub||""}</div></div><div>${btn}</div></div>`;
const people=()=>S.members.filter(m=>!m.ph).length;
const empty=t=>`<div class="empty">📭<br>${t}</div>`;
V.dash=()=>{const me=S.members.find(m=>m.rel==="Self")||S.members[0],mo=S.expenses.filter(x=>monthKey(x.date)===thisMonth()),mt=mo.reduce((a,x)=>a+x.amt,0),up=upEvents(),cat={};mo.forEach(x=>cat[x.cat]=(cat[x.cat]||0)+x.amt);
const cols=["#14B8A6","#8064E9","#4169E1","#FBBF24","#f472b6"];let acc=0;const ents=Object.entries(cat);
const grad=ents.length?ents.map(([k,v],i)=>{const a=acc;acc+=v/mt*100;return`${cols[i%5]} ${a}% ${acc}%`}).join(","):"#E8EAF0 0 100%";
const bd=occasions().filter(o=>o.t==="Birthday").slice(0,3);
return`<div class="hero"><div><h1>Welcome back, ${esc(me?.name||"Family")}! 👋</h1><div class="mut">Here's what's happening in ${esc(S.settings.name)} today.</div></div><img class="heroimg" src="assets/images/hero-family.jpg" alt="Family illustration"></div>
<div class="grid g4">
<div class="card link stat" data-go="members"><div class="ic" style="background:linear-gradient(135deg,#8064E9,#4169E1)">👥</div><div><b>${people()}</b><span class="mut">Family Members</span></div></div>
<div class="card link stat" data-go="events"><div class="ic" style="background:linear-gradient(135deg,#14B8A6,#2dd4bf)">📅</div><div><b>${up.length}</b><span class="mut">Upcoming Events</span><br><a style="color:var(--blue);font-size:13px">View Events →</a></div></div>
<div class="card link stat" data-go="expenses"><div class="ic" style="background:linear-gradient(135deg,#4169E1,#60a5fa)">₹</div><div><b>${money(mt)}</b><span class="mut">This Month Expenses</span><br><span class="mut" style="font-size:12px">Total ${money(S.expenses.reduce((a,x)=>a+x.amt,0))}</span></div></div>
<div class="card link stat" data-go="memories"><div class="ic" style="background:linear-gradient(135deg,#8064E9,#a78bfa)">★</div><div><b>${S.memories.length}</b><span class="mut">Memories</span><br><a style="color:var(--blue);font-size:13px">View Gallery →</a></div></div></div>
<div class="grid g3"><div class="card"><div class="ch"><h2>Upcoming Events</h2><a data-go="events">View All →</a></div>${up.slice(0,3).map(e=>`<div class="row"><div class="date">${evdt(e)}</div><div class="g"><b>${e.icon?e.icon+" ":""}${esc(e.title)}</b><div class="mut sm">${evr(e)}${e.time?" • "+esc(e.time):""}${e.venue?" • "+esc(e.venue):""}</div></div><button class="btn s" data-ev="${e.id}">RSVP</button></div>`).join("")||empty("No upcoming events")}</div>
<div class="card"><div class="ch"><h2>${esc((me?.name||"Our").split(" ")[0])}'s Family</h2><a data-act="thome">Explore all families →</a></div>${treeMini()}</div>
<div class="card"><div class="ch"><h2>Recent Activities</h2></div>${S.log.slice(0,4).map(l=>`<div class="row"><div class="av sm" style="background:var(--teal)">+</div><div class="g">${esc(l.t)}</div><span class="mut" style="font-size:12px">${ago(l.at)}</span></div>`).join("")||empty("No activity yet")}</div></div>
<div class="grid g2"><div class="card"><div class="ch"><h2>Expense Summary</h2><a data-go="expenses">View Details →</a></div><div class="row" style="border:0"><div class="donut" style="background:conic-gradient(${grad})"><div>${money(mt)}<br><small class="mut">This Month</small></div></div><div class="g">${ents.map(([k,v],i)=>`<div style="display:flex;justify-content:space-between"><span><span style="color:${cols[i%5]}">●</span> ${esc(k)}</span><b>${Math.round(v/mt*100)}%</b></div>`).join("")||empty("No expenses this month")}</div></div></div>
<div class="card"><div class="ch"><h2>Birthdays &amp; Anniversaries</h2><a data-go="events">View All →</a></div><div style="display:flex;gap:10px;justify-content:space-around">${bd.map(o=>`<div class="pc" data-prof="${o.id}" style="cursor:pointer">${av(M(o.id))}<b>${esc(o.who)}</b><div class="mut" style="font-size:12px">🎁 ${o.days?`in ${o.days} days`:"Today!"}</div></div>`).join("")||empty("None")}</div><div class="mut" style="font-size:13px;margin-top:10px">${occasions().filter(o=>o.t==="Anniversary").slice(0,2).map(o=>`💍 ${esc(o.who)} — ${o.days} days`).join("<br>")}</div></div>
</div>`};
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?"just now":m<60?m+" min ago":m<1440?Math.round(m/60)+" hours ago":Math.round(m/1440)+" days ago"};
/* members */
let mq="",mrel="",msort="name";
const MF=()=>{const o=S.members.map(m=>[m.id,m.name]);return[{k:"name",l:"Full Name",r:1},{k:"gender",l:"Gender",t:"select",o:[["M","Male"],["F","Female"],["O","Other"]]},{k:"dob",l:"Date of Birth",t:"date"},{k:"rel",l:"Relationship to family"},{k:"father",l:"Father",t:"select",o},{k:"mother",l:"Mother",t:"select",o},{k:"spouse",l:"Spouse",t:"select",o},{k:"marr",l:"Marriage date",t:"date"},{k:"photo",l:"Profile photograph",t:"file"},{k:"dod",l:"Date of passing (if deceased)",t:"date"},{k:"pob",l:"Place of birth"},{k:"native",l:"Native place"},{k:"marrPlace",l:"Marriage place"},{k:"blood",l:"Blood Group"},{k:"edu",l:"Education",t:"textarea"},{k:"occ",l:"Occupation"},{k:"work",l:"Workplace / current organisation"},{k:"career",l:"Career experience",t:"textarea"},{k:"travel",l:"Overseas travel",t:"textarea"},{k:"phone",l:"Phone"},{k:"email",l:"Email",t:"email"},{k:"addr",l:"Current address"},{k:"paddr",l:"Permanent address"},{k:"bio",l:"Biography",t:"textarea"},{k:"ach",l:"Achievements",t:"textarea"},{k:"hob",l:"Hobbies"},{k:"notes",l:"Notes",t:"textarea"}]};
const editMember=id=>{const m=id?M(id):{};form(id?"Edit Member":"Add Member",MF().filter(f=>f.k==="name"||true),m,o=>{if(S.members.some(x=>x.id!==id&&x.name.toLowerCase()===o.name.toLowerCase()&&x.dob===o.dob))return"A member with this name and birth date already exists";
if(id){if(o.father===id||o.mother===id||o.spouse===id)return"A person cannot be their own relative";Object.assign(m,o)}else{const n={id:uid(),...o};S.members.push(n);m.id=n.id;log("New member added: "+o.name)}
const s=M(m.id).spouse;if(s&&M(s)&&!M(s).spouse)M(s).spouse=m.id})};
V.members=()=>{let l=S.members.filter(m=>(m.name+(m.rel||"")+(m.occ||"")).toLowerCase().includes(mq.toLowerCase())&&(!mrel||m.rel===mrel));l.sort((a,b)=>msort==="age"?(a.dob||"9").localeCompare(b.dob||"9"):a.name.localeCompare(b.name));
const rels=[...new Set(S.members.map(m=>m.rel).filter(Boolean))];
return hd("Family Members",S.members.length+" members",`<button class="btn" data-act="addm">+ Add Member</button>`)+`<div class="tools"><input id="mq" placeholder="Search members…" value="${esc(mq)}"><select id="mrel"><option value="">All relations</option>${rels.map(r=>`<option ${r===mrel?"selected":""}>${esc(r)}</option>`).join("")}</select><select id="msort"><option value="name">Sort: Name</option><option value="age" ${msort==="age"?"selected":""}>Sort: Age (eldest first)</option></select></div>
<div class="mg">${l.map(m=>`<div class="card link pc" data-prof="${m.id}">${av(m)}<b>${esc(m.name)}</b><div class="mut">${esc(m.rel||"")}</div><div class="mut" style="font-size:13px">${age(m.dob,m.dod)!=null?age(m.dob,m.dod)+" yrs"+(m.dod?" †":""):""}</div>${m.sample?'<span class="pill">sample</span>':""}${m.ph?'<span class="pill">name needed</span>':""}</div>`).join("")||empty("No members found")}</div>`};
const relNames=(m,fn)=>S.members.filter(fn).map(x=>`<a class="rn" data-prof="${x.id}" tabindex="0">${esc(x.name)}</a>`).join("")||"—";
V.profile=()=>{const m=M(arg);if(!m)return V.members();const hs=S.history.filter(h=>h.mid===m.id).sort((a,b)=>a.year-b.year);
const F=(l,v)=>v?`<tr><td class="mut">${l}</td><td>${esc(v)}</td></tr>`:"";
return hd(esc(m.name),esc(m.rel||""),`<button class="btn o" data-back="1">← Back</button> <button class="btn" data-act="editm" data-id="${m.id}">Edit</button> <button class="btn d" data-act="delm" data-id="${m.id}">Delete</button>`)+`<div class="grid g2"><div class="card"><div style="display:flex;gap:16px;align-items:center">${av(m,"lg")}<div><h2>${esc(m.name)}</h2><div class="mut">${age(m.dob,m.dod)!=null?age(m.dob,m.dod)+" years"+(m.dod?" (passed away)":"")+" • ":""}${fd(m.dob)}${m.dod?" – "+fd(m.dod):""}</div></div></div><div class="tw"><table class="pf">${F("Place of birth",m.pob)}${F("Native place",m.native)}${F("Passed away",m.dod&&fd(m.dod))}${F("Blood group",m.blood)}${F("Education",m.edu)}${F("Occupation",m.occ)}${F("Current organisation",m.work)}${F("Career experience",m.career)}${F("Overseas travel",m.travel)}${F("Phone",m.phone)}${F("Email",m.email)}${F("Current address",m.addr)}${F("Permanent address",m.paddr)}${F("Hobbies",m.hob)}${F("Marriage",(m.marr||M(m.spouse)?.marr)&&fd(m.marr||M(m.spouse)?.marr)+((m.marrPlace||M(m.spouse)?.marrPlace)?" · "+(m.marrPlace||M(m.spouse).marrPlace):""))}${F("Notes",m.notes)}</table></div></div>
<div class="card"><h3>Relationships</h3><div class="rel"><div class="rr"><span class="rl">Father</span><div class="rc">${m.father&&M(m.father)?`<a class="rn" data-prof="${m.father}" tabindex="0">${nm(m.father)}</a>`:"—"}</div></div><div class="rr"><span class="rl">Mother</span><div class="rc">${m.mother&&M(m.mother)?`<a class="rn" data-prof="${m.mother}" tabindex="0">${nm(m.mother)}</a>`:"—"}</div></div><div class="rr"><span class="rl">Spouse</span><div class="rc">${m.spouse&&M(m.spouse)?`<a class="rn" data-prof="${m.spouse}" tabindex="0">${nm(m.spouse)}</a>`:"—"}</div></div><div class="rr"><span class="rl">Children</span><div class="rc">${relNames(m,x=>x.father===m.id||x.mother===m.id)}</div></div><div class="rr"><span class="rl">Siblings</span><div class="rc">${relNames(m,x=>x.id!==m.id&&((m.father&&x.father===m.father)||(m.mother&&x.mother===m.mother)))}</div></div></div><h3>Biography</h3><p>${esc(m.bio)||'<span class="mut">Not added yet.</span>'}</p><h3>Achievements</h3><p>${esc(m.ach)||'<span class="mut">Not added yet.</span>'}</p></div></div>
<div class="card"><div class="ch"><h2>Timeline</h2><button class="btn s" data-act="addh" data-id="${m.id}">+ Add entry</button></div><div class="tl">${hs.map(h=>`<div class="row"><b>${h.year}</b><div class="g">${esc(h.text)}</div><button class="btn o s" data-act="edith" data-id="${h.id}">Edit</button><button class="btn d s" data-act="delh" data-id="${h.id}">✕</button></div>`).join("")||empty("No history entries")}</div></div>
<div class="card" style="margin-top:16px"><h3>Memories</h3>${S.memories.filter(p=>(p.mids||[]).includes(m.id)).map(p=>`<div>🖼️ ${esc(p.title)} — ${fd(p.date)}</div>`).join("")||'<span class="mut">None yet.</span>'}</div>`};
/* tree */
/* Layout: people are grouped in "units" (a couple, or a single person), placed in rows by generation.
   Rows are ordered and spaced automatically so parents sit above their children; lines connect them. */
const TFULL={CW:124,CH:128,HG:34,UG:26,VG:96,PAD:28},TMINI={CW:92,CH:94,HG:24,UG:14,VG:50,PAD:8};
const TCOL=["#4169E1","#8064E9","#14B8A6","#f59e0b","#ec4899","#0ea5e9","#65a30d"];
let tview="explore",autoFit=true,tfocus=null,tdepth=1,tlay="chart";
function treeKit(list){const byId={};list.forEach(m=>byId[m.id]=m);
const sp=m=>byId[m.spouse]||list.find(x=>x.spouse===m.id);
const pars=m=>[byId[m.father],byId[m.mother]].filter(Boolean);
const kids=m=>list.filter(x=>x.father===m.id||x.mother===m.id);
const lv={};list.forEach(m=>lv[m.id]=0);
for(let it=0;it<80;it++){let ch=false;const up=(m,v)=>{if(v>lv[m.id]){lv[m.id]=v;ch=true}};
list.forEach(m=>{const p=pars(m);if(p.length)up(m,Math.max(...p.map(x=>lv[x.id]))+1);const s=sp(m);if(s)up(m,lv[s.id])});
list.forEach(m=>{if(!pars(m).length){const k=kids(m);if(k.length)up(m,Math.min(...k.map(x=>lv[x.id]))-1)}});
if(!ch)break}
const roots=list.filter(m=>!pars(m).length&&!(sp(m)&&pars(sp(m)).length)).sort((a,b)=>lv[a.id]-lv[b.id]);
return{byId,sp,pars,kids,lv,roots}}
function pav(z){const b=[];z.forEach(v=>{b.push({s:v,n:1});while(b.length>1&&b[b.length-2].s/b[b.length-2].n>b[b.length-1].s/b[b.length-1].n){const t=b.pop();b[b.length-1].s+=t.s;b[b.length-1].n+=t.n}});const y=[];b.forEach(k=>{for(let i=0;i<k.n;i++)y.push(k.s/k.n)});return y}
function treeLayout(list,c){const K=treeKit(list),{sp,pars,kids,lv}=K;const units=[],uOf={};
const mk=m=>{if(uOf[m.id])return uOf[m.id];const s=sp(m),ms=[m];if(s&&!uOf[s.id]&&lv[s.id]===lv[m.id])ms.push(s);const u={id:units.length,ms,lv:lv[m.id],w:ms.length*c.CW+(ms.length-1)*c.HG,x:0,nb:new Set()};ms.forEach(x=>uOf[x.id]=u);units.push(u);return u};
const rows={},seen=new Set();
const visit=u=>{if(seen.has(u.id))return;seen.add(u.id);(rows[u.lv]??=[]).push(u);u.ms.forEach(m=>kids(m).forEach(k=>visit(mk(k))))};
K.roots.forEach(m=>visit(mk(m)));list.forEach(m=>visit(mk(m)));
units.forEach(u=>u.ms.forEach(m=>{pars(m).forEach(p=>{const q=uOf[p.id];if(q&&q!==u){u.nb.add(q);q.nb.add(u)}});kids(m).forEach(k=>{const q=uOf[k.id];if(q&&q!==u){u.nb.add(q);q.nb.add(u)}})}));
const R=Object.keys(rows).map(Number).sort((a,b)=>a-b);
R.forEach(r=>{let x=0;rows[r].forEach(u=>{u.x=x+u.w/2;x+=u.w+c.UG})});
const flo=u=>u.lv>R[0]&&!u.ms.some(m=>pars(m).length);
const place=(r,des)=>{const a=rows[r].map((u,i)=>({u,i,d:des(u)??u.x,f:flo(u)}));const nf=a.filter(e=>!e.f),mean=nf.length?nf.reduce((t,e)=>t+e.d,0)/nf.length:0;
/* a person with no parents on the chart (e.g. in-laws) goes to the nearest end of the row, so they never sit between other families */
a.forEach(e=>{e.k=e.f?(e.d<mean?-1:1):0});a.sort((p,q)=>p.k-q.k||p.d-q.d||p.i-q.i);
a.forEach((e,i)=>{if(e.f&&i>0){const lo=a[i-1];const gap=(lo.u.w+e.u.w)/2+c.UG;if(e.k>0)e.d=Math.max(e.d,lo.d+gap)}});
for(let i=a.length-2;i>=0;i--){const e=a[i];if(e.f&&e.k<0){const hi=a[i+1];e.d=Math.min(e.d,hi.d-((hi.u.w+e.u.w)/2+c.UG))}}
const o=[0];for(let i=1;i<a.length;i++)o[i]=o[i-1]+(a[i-1].u.w+a[i].u.w)/2+c.UG;const y=pav(a.map((e,i)=>e.d-o[i]));a.forEach((e,i)=>e.u.x=y[i]+o[i]);rows[r]=a.map(e=>e.u)};
const avg=(u,f)=>{const v=[...u.nb].filter(f).map(n=>n.x);return v.length?v.reduce((a,b)=>a+b)/v.length:undefined};
for(let it=0;it<14;it++){R.slice(1).forEach(r=>place(r,u=>avg(u,n=>n.lv<u.lv)));[...R].reverse().slice(1).forEach(r=>place(r,u=>avg(u,n=>n.lv>u.lv)))}
for(let it=0;it<6;it++)R.forEach(r=>place(r,u=>avg(u,()=>true)));
const minX=Math.min(...units.map(u=>u.x-u.w/2)),maxX=Math.max(...units.map(u=>u.x+u.w/2)),sh=c.PAD-minX;units.forEach(u=>u.x+=sh);
const rowOf={};R.forEach((r,i)=>rowOf[r]=i);units.forEach(u=>u.y=c.PAD+rowOf[u.lv]*(c.CH+c.VG));
const W=maxX-minX+2*c.PAD,H=R.length*(c.CH+c.VG)-c.VG+2*c.PAD;
/* order the two people of a couple by where their own parents sit, so lines don't cross */
const px=m=>{const p=pars(m).map(x=>uOf[x.id]).filter(Boolean);return p.length?p.reduce((a,u)=>a+u.x,0)/p.length:null};
const cards={};units.forEach(u=>{const ms=u.ms.slice();if(ms.length===2){const a=px(ms[0]),b=px(ms[1]);if(a==null&&b!=null||(a!=null&&b!=null&&b<a))ms.reverse()}
u.ord=ms;ms.forEach((m,i)=>cards[m.id]={m,x:u.x-u.w/2+i*(c.CW+c.HG),y:u.y})});
/* connectors: from the parents' marriage line, down to a bus line, across, then down to each child */
const busIdx={};R.forEach(r=>{rows[r].filter(u=>u.ms.some(m=>kids(m).length)).forEach((u,i)=>busIdx[u.id]=i)});
const padv=Math.max(8,c.VG*.16),step=(c.VG-2*padv)/3,paths=[];
list.forEach(k=>{const seenU=new Set();pars(k).forEach(p=>{const pu=uOf[p.id];if(!pu||seenU.has(pu.id))return;seenU.add(pu.id);
const sy=pu.ms.length>1?pu.y+c.CH/2:pu.y+c.CH,by=pu.y+c.CH+padv+(busIdx[pu.id]%4)*step,cd=cards[k.id],tx=cd.x+c.CW/2;
let d=`M${pu.x} ${sy}V${by}H${tx}V${cd.y}`;
/* child more than one row below (e.g. a man who married a lower-generation relative): drop through a free gap between the cards of the rows in between, so the line never runs over a card */
if(cd.y>pu.y+c.CH+c.VG+1){const m=Math.min(8,(c.UG-3)/2),mg=[];Object.values(cards).filter(q=>q.y>pu.y&&q.y<cd.y).map(q=>[q.x-m,q.x+c.CW+m]).sort((a,b)=>a[0]-b[0]).forEach(v=>{const l=mg[mg.length-1];if(l&&v[0]<=l[1])l[1]=Math.max(l[1],v[1]);else mg.push(v.slice())});
const free=x=>!mg.some(v=>x>v[0]&&x<v[1]);let gx=tx;if(!free(gx)){gx=mg.flatMap(v=>v).filter(free).sort((a,b)=>Math.abs(a-tx)-Math.abs(b-tx))[0]??tx}
const y2=cd.y-c.VG+padv+((busIdx[pu.id]%3)+.5)*step;d=`M${pu.x} ${sy}V${by}H${gx}V${y2}H${tx}V${cd.y}`}
paths.push({d,col:TCOL[pu.id%TCOL.length]})})});
const links=units.filter(u=>u.ms.length===2).map(u=>({x1:u.x-c.HG/2,x2:u.x+c.HG/2,y:u.y+c.CH/2,cx:u.x}));
return{W,H,cards,paths,links,count:R.length}}
function treeChart(list,mini){if(!list.length)return empty("Add members to build the tree");const c=mini?TMINI:TFULL,L=treeLayout(list,c);
const svg=`<svg width="${L.W}" height="${L.H}" style="position:absolute;left:0;top:0;pointer-events:none" aria-hidden="true">${L.paths.map(p=>`<path d="${p.d}" fill="none" stroke="${p.col}" stroke-width="2" stroke-opacity=".75" stroke-linejoin="round"/>`).join("")}${L.links.map(l=>`<line x1="${l.x1-c.HG/2+1}" x2="${l.x2+c.HG/2-1}" y1="${l.y}" y2="${l.y}" stroke="#ef4444" stroke-opacity=".5" stroke-width="2"/><circle cx="${l.cx}" cy="${l.y}" r="${mini?8:11}" fill="var(--bg)" stroke="#fca5a5"/><text x="${l.cx}" y="${l.y+(mini?4:5)}" text-anchor="middle" font-size="${mini?11:14}" fill="#ef4444">♥</text>`).join("")}</svg>`;
const yr=m=>m.dob?(m.dod?m.dob.slice(0,4)+" – "+m.dod.slice(0,4):"b. "+m.dob.slice(0,4)):"";
const cards=Object.values(L.cards).map(({m,x,y})=>`<div class="tn${m.dod?" dead":""}${m.rel==="Self"?" me":""}" style="left:${x}px;top:${y}px;width:${c.CW}px;height:${c.CH}px" data-prof="${m.id}">${av(m)}<b>${esc(m.name)}</b><span class="r">${esc(m.rel||"")}</span>${mini?"":`<span class="y">${esc(yr(m))}</span>`}${m.dod?'<i class="dg" title="Passed away">†</i>':""}</div>`).join("");
return`<div class="tree${mini?" tmini":""}"><div class="tzw" style="width:${L.W}px;height:${L.H}px"><div class="tz" ${mini?'data-fit="1"':'id="tz"'} data-w="${L.W}" data-h="${L.H}" style="width:${L.W}px;height:${L.H}px">${svg}${cards}</div></div></div>`}
function setZoom(z,el){const t=el||$("#tz");if(!t)return;const s=Math.max(.2,Math.min(2,z));if(!el)zoom=s;t.style.transform=`scale(${s})`;const w=t.parentElement;w.style.width=t.dataset.w*s+"px";w.style.height=t.dataset.h*s+"px";return s}
function fitTree(min){const t=$("#tz");if(!t)return;const avail=t.closest(".tree").clientWidth-40;setZoom(Math.max(min,Math.min(1,avail/t.dataset.w)))}
function afterRender(){if(page==="tree"&&tview==="explore"){const f=$(".ft"),u=f&&f.firstElementChild;if(u){u.style.zoom="";if(!f.classList.contains("v")){const need=u.offsetWidth,have=f.clientWidth-36;if(need>have)u.style.zoom=Math.max(.72,have/need).toFixed(3);f.scrollLeft=(f.scrollWidth-f.clientWidth)/2}}}
if(page==="tree"&&tview==="chart"&&$("#tz")){if(autoFit){autoFit=false;if(innerWidth<700)setZoom(.62);else fitTree(.62)}else setZoom(zoom)}
document.querySelectorAll(".tz[data-fit]").forEach(t=>{const w=t.closest(".tree").clientWidth;setZoom(Math.min(1,w/t.dataset.w),t)})}
/* list (outline) view - easy to read on a phone */
function treeList(list){const K=treeKit(list),{sp,kids}=K,seen=new Set();
const chip=m=>`<span class="oc${m.dod?" dead":""}" data-prof="${m.id}">${av(m,"sm")}<span><b>${esc(m.name)}${m.dod?" †":""}</b>${m.rel?`<small>${esc(m.rel)}</small>`:""}</span></span>`;
const head=(m,s)=>`<div class="oh">${chip(m)}${s?`<span class="heart">♥</span>${chip(s)}`:""}</div>`;
const unit=m=>{const s=sp(m);if(seen.has(m.id)||(s&&seen.has(s.id)))return`<div class="ol ref">${head(m,s)}<small class="mut">↑ already shown above</small></div>`;
seen.add(m.id);s&&seen.add(s.id);const ch=[...new Map([...kids(m),...(s?kids(s):[])].map(x=>[x.id,x])).values()];
if(!ch.length)return`<div class="ol">${head(m,s)}</div>`;
return`<details class="ol" open><summary>${head(m,s)}<em>${ch.length} ${ch.length>1?"children":"child"}</em></summary><div class="olc">${ch.map(unit).join("")}</div></details>`};
const out=K.roots.map(unit);list.forEach(m=>{if(!seen.has(m.id))out.push(unit(m))});
return out.join("")||empty("Add members to build the tree")}
const closeFamily=()=>{const me=S.members.find(m=>m.rel==="Self")||S.members[0];if(!me)return[];const k=new Set();const spo=m=>M(m.spouse)||S.members.find(x=>x.spouse===m.id);
const add=m=>{if(m&&!k.has(m.id)){k.add(m.id);const s=spo(m);s&&k.add(s.id)}};add(me);
[M(me.father),M(me.mother)].forEach(add);
S.members.filter(x=>x.id!==me.id&&((me.father&&x.father===me.father)||(me.mother&&x.mother===me.mother))).forEach(add);
const s0=spo(me);S.members.filter(x=>x.father===me.id||x.mother===me.id||(s0&&(x.father===s0.id||x.mother===s0.id))).forEach(add);
return S.members.filter(x=>k.has(x.id))};
function branchList(id){const keep=new Set(),spo=m=>M(m.spouse)||S.members.find(x=>x.spouse===m.id);const add=m=>{if(m&&!keep.has(m.id)){keep.add(m.id);const s=spo(m);s&&keep.add(s.id)}};
const down=m=>{add(m);S.members.filter(x=>x.father===m.id||x.mother===m.id).forEach(down);const s=spo(m);s&&S.members.filter(x=>x.father===s.id||x.mother===s.id).forEach(down)};
const m=M(id);down(m);[M(m.father),M(m.mother)].forEach(add);return S.members.filter(x=>keep.has(x.id))}
const treeMini=()=>S.members.length?treeChart(closeFamily(),true):empty("Add members to build the tree");
/* ---------- Explore: one family at a time. Click a person to open their family, go as deep as you like ---------- */
const spouseOf=m=>M(m.spouse)||S.members.find(x=>x.spouse===m.id);
const kidsOf=(a,b)=>S.members.filter(x=>x.father===a.id||x.mother===a.id||(b&&(x.father===b.id||x.mother===b.id)));
const parentHead=a=>M(a.father)||M(a.mother)||null;
/* "M. Paulraj" -> "Paulraj", "Subba Naidu" -> "Subba", "Saravanan (s/o X)" -> "Saravanan" */
const short=n=>{const w=String(n).replace(/\(.*?\)/g,"").trim().split(/\s+/),k=w.filter(x=>!/^([A-Za-z]\.)+$/.test(x));return(k[0]||w[0]||"")};
const unitName=a=>{const b=spouseOf(a);return short(a.name)+(b?" & "+short(b.name):"")};
const chainOf=a=>{const c=[];let x=a,g=0;while(x&&g++<12){c.unshift(x);x=parentHead(x)}return c};
const treeRoots=()=>{const seen=new Set(),out=[];S.members.forEach(m=>{if(seen.has(m.id)||M(m.father)||M(m.mother))return;const s=spouseOf(m);if(s&&(M(s.father)||M(s.mother)))return;seen.add(m.id);s&&seen.add(s.id);if(kidsOf(m,s).length)out.push(m)});return out};
const descCount=(a,seen=new Set())=>{let n=0;kidsOf(a,spouseOf(a)).forEach(k=>{if(seen.has(k.id))return;seen.add(k.id);n++;const s=spouseOf(k);if(s&&!seen.has(s.id)){seen.add(s.id);n++}n+=descCount(k,seen)});return n};
function fnode(a,depth,ctx,seen,top){
const b=spouseOf(a),kids=kidsOf(a,b),pair=[a,b].filter(Boolean),drill=!top&&kids.length>0,key=pair.map(x=>x.id).sort().join("+"),here=new Set(pair.map(x=>x.id));
const card=x=>{const p=parentHead(x),up=p&&!(ctx&&(ctx.has(x.father)||ctx.has(x.mother)))?`<span class="fup" data-tgo="${p.id}" title="Open the parents' family">↑ ${esc(unitName(p))}</span>`:"";
return`<div class="fc${x.dod?" dead":""}${x.rel==="Self"?" me":""}${x.ph?" ph":""}${drill?" go":""}" ${drill?`data-tgo="${a.id}" title="Open ${esc(short(a.name))}'s family"`:`data-prof="${x.id}" title="Open profile"`}>${av(x)}<span class="ft-t"><b>${esc(x.name)}${x.dod?" †":""}</b><span class="r">${esc(x.rel||"")}</span>${up}</span>${drill?`<button type="button" class="fi" data-prof="${x.id}" title="Profile" aria-label="Profile of ${esc(x.name)}">ⓘ</button>`:""}</div>`};
let sub="";
if(kids.length){if(depth>0&&!seen.has(key)){seen.add(key);sub=`<ul>${kids.map(k=>`<li>${fnode(k,depth-1,here,seen)}</li>`).join("")}</ul>`}
else if(!top)sub=`<button type="button" class="fmore" data-tgo="${a.id}">${depth>0?"↺ same family shown above":"▾ "+kids.length+(kids.length>1?" children":" child")} · open</button>`}
else if(!a.ph)sub=`<span class="fend">End</span>`;
return`<div class="fcp">${card(a)}${b?`<span class="fh"><i>♥</i></span>${card(b)}`:""}</div>${sub}`}
function exploreHome(){const me=S.members.find(m=>m.rel==="Self"),roots=treeRoots();
const row=(a,cls,att,t1,t2,go)=>{const b=spouseOf(a);return`<div class="card link fr ${cls}" ${att}><div class="fra">${av(a)}${b?av(b):""}</div><div class="g"><b>${t1}</b><div class="mut sm">${t2}</div></div><span class="fgo">${go}</span></div>`};
const fam=a=>{const b=spouseOf(a),k=kidsOf(a,b);return row(a,"",`data-tgo="${a.id}"`,esc(a.name)+(b?" &amp; "+esc(b.name):""),`${k.length} ${k.length===1?"child":"children"} · ${descCount(a)} more people below`,"Open →")};
return`<div class="tools"><span class="mut" style="font-size:13px">Pick a family. Then click any person to open <i>their</i> family, as deep as you want. ⓘ opens a profile.</span></div>
<div class="frs">${me?row(M(me.father)||me,"fjag",'data-act="tjag"',"⭐ "+esc(short(me.name))+"'s family",esc(unitName(M(me.father)||me))+" → "+esc(unitName(me))+" → "+esc(kidsOf(me,spouseOf(me)).map(k=>short(k.name)).join(", ")||"…"),"Open →"):""}
<h3 class="frh">Start from the elders</h3>${roots.map(fam).join("")}</div>`}
function exploreView(){const F=tfocus&&M(tfocus);if(!F)return exploreHome();
const ch=chainOf(F),heads=[],su=new Set();S.members.forEach(m=>{if(su.has(m.id))return;const s=spouseOf(m);su.add(m.id);s&&su.add(s.id);if(kidsOf(m,s).length)heads.push(m)});
const lab=x=>esc(unitName(x)),P=parentHead(F);
return`<div class="fcr"><button data-act="thome">🏠 All families</button>${ch.map((x,i)=>`<span>›</span>${i===ch.length-1?`<b>${lab(x)}</b>`:`<button data-tgo="${x.id}">${lab(x)}</button>`}`).join("")}</div>
<div class="tools"><button class="btn o" data-act="tup">← ${P?"Parents' family":"All families"}</button><div class="seg">${[[1,"Children"],[2,"+ Grandchildren"],[9,"All levels"]].map(([v,l])=>`<button class="${tdepth===v?"on":""}" data-act="tdep" data-v="${v}">${l}</button>`).join("")}</div>
<div class="seg tlay" title="Layout">${[["chart","▦ Chart"],["outline","☰ Outline"]].map(([v,l])=>`<button class="${tlay===v?"on":""}" data-act="tlay" data-v="${v}">${l}</button>`).join("")}</div>
<select id="tjump" aria-label="Open a family"><option value="">Open a family…</option>${heads.map(m=>`<option value="${m.id}" ${m.id===F.id||spouseOf(m)?.id===F.id?"selected":""}>${esc(unitName(m))}</option>`).join("")}</select></div>
<div class="ft${tlay==="outline"||innerWidth<=760?" v":""}"><ul><li>${fnode(F,tdepth,null,new Set(),true)}</li></ul></div>
<p class="mut" style="font-size:12.5px;margin:8px 2px">Click a person (or “open”) to go into their family · ↑ links go to a person's parents · ⓘ opens a profile · “End” = no further family recorded.</p>`}
V.tree=()=>{const seg=`<div class="seg">${[["explore","🌳 Explore"],["list","☰ List"],["chart","🗺 Full chart"]].map(([v,l])=>`<button class="${tview===v?"on":""}" data-act="tv" data-v="${v}">${l}</button>`).join("")}</div>`;
if(tview==="explore")return hd("Family Tree",`${people()} people · tap a family to go deeper`,seg)+exploreView();
const list=arg?branchList(arg):S.members;const gens=new Set(Object.values(treeKit(list).lv)).size;
return hd("Family Tree",`${people()} people · ${gens} generations`,seg+(tview==="chart"?` <span class="zb"><button class="btn o" data-act="zo" title="Zoom out">−</button><button class="btn o" data-act="zi" title="Zoom in">+</button><button class="btn o" data-act="zf">Fit</button></span>`:""))
+`<div class="tools"><select id="tbr"><option value="">Full family tree</option>${S.members.filter(m=>!m.ph).map(m=>`<option value="${m.id}" ${arg===m.id?"selected":""}>Branch: ${esc(m.name)}</option>`).join("")}</select>${tview==="chart"?'<span class="mut" style="font-size:13px">Tap a person to open their profile · pinch or use +/− to zoom · drag to move around</span>':""}</div>`
+(tview==="chart"?treeChart(list):`<div class="card olw">${treeList(list)}</div>`)};
/* history */
let hm="";
V.history=()=>{const l=S.history.filter(h=>!hm||h.mid===hm).sort((a,b)=>a.year-b.year);return hd("Family History","Timeline by member",`<button class="btn" data-act="addh">+ Add Entry</button>`)+`<div class="tools"><select id="hm"><option value="">All members</option>${S.members.map(m=>`<option value="${m.id}" ${hm===m.id?"selected":""}>${esc(m.name)}</option>`).join("")}</select></div><div class="card"><div class="tl">${l.map(h=>`<div class="row"><b>${h.year}</b><div class="g">${esc(h.text)}<div class="mut" style="font-size:12px">${nm(h.mid)}</div></div><button class="btn o s" data-act="edith" data-id="${h.id}">Edit</button><button class="btn d s" data-act="delh" data-id="${h.id}">✕</button></div>`).join("")||empty("No history entries yet")}</div></div>`};
const editH=(id,mid)=>{const h=id?S.history.find(x=>x.id===id):{mid:mid||hm,year:new Date().getFullYear()};form(id?"Edit Entry":"Add History Entry",[{k:"mid",l:"Member",t:"select",o:S.members.map(m=>[m.id,m.name]),r:1},{k:"year",l:"Year",t:"number",r:1},{k:"text",l:"What happened",t:"textarea",r:1}],h,o=>{o.year=+o.year;if(id)Object.assign(h,o);else{S.history.push({id:uid(),...o});log("History added for "+nm(o.mid))}})};
/* events */
let eq="",ecat="",ewhen="all",calM=new Date().toISOString().slice(0,7);
const ECATS=["Birthday","Wedding","Anniversary","Family Gathering","Family Trip","Religious/Cultural","Festival","Work","Family Meeting","Other"];
const MON=d=>new Date(d+"T00:00").toLocaleString("en",{month:"short"}).toUpperCase();
const evr=e=>e.dend&&e.dend!==e.date?`${fd(e.date)} – ${fd(e.dend)}`:fd(e.date);
const evdt=e=>{const a=e.date,z=e.dend;if(z&&z!==a){const sm=a.slice(5,7)===z.slice(5,7);return`<small>${MON(a)}${sm?"":"–"+MON(z)}</small><b>${+a.slice(8)}–${+z.slice(8)}</b><i>${a.slice(0,4)}</i>`}return`<small>${MON(a)}</small><b>${+a.slice(8)}</b><i>${a.slice(0,4)}</i>`};
V.events=()=>{let l=S.events.filter(e=>e.title.toLowerCase().includes(eq.toLowerCase())&&(!ecat||e.cat===ecat)&&(ewhen==="all"||(ewhen==="up"?(e.dend||e.date)>=ds(0):(e.dend||e.date)<ds(0)))).sort((a,b)=>a.date.localeCompare(b.date));
const going=e=>Object.values(e.rsvp||{}).filter(x=>x==="Going").length;
let body;if(calMode){const [y,mo]=calM.split("-").map(Number),first=new Date(y,mo-1,1).getDay(),dim=new Date(y,mo,0).getDate();let c="";for(let i=0;i<first;i++)c+="<div></div>";for(let d=1;d<=dim;d++){const k=`${calM}-${String(d).padStart(2,"0")}`;c+=`<div><b>${d}</b>${l.filter(e=>e.date<=k&&(e.dend||e.date)>=k).map(e=>`<div class="e" data-ev="${e.id}">${e.icon?e.icon+" ":""}${esc(e.title)}</div>`).join("")}${occasions().filter(o=>o.d.slice(5)===k.slice(5)).map(o=>`<div class="e oc2">${o.t==="Birthday"?"🎂":"💍"} ${esc(o.who)}</div>`).join("")}</div>`}
body=`<div class="card"><div class="ch"><button class="btn o s" data-act="pm">‹</button><h2>${new Date(y,mo-1).toLocaleString("en",{month:"long",year:"numeric"})}</h2><button class="btn o s" data-act="nm">›</button></div><div class="cal">${"SMTWTFS".split("").map(d=>`<small class="mut">${d}</small>`).join("")}${c}</div></div>`}
else body=`<div class="evgrid">${l.map(e=>`<div class="card link evc${e.fest?" fest":""}" data-ev="${e.id}" style="--ac:${esc(e.ac||"#4169E1")}">${e.fest&&e.icon?`<span class="wm" aria-hidden="true">${e.icon}</span>`:""}<div class="evd">${evdt(e)}</div><div class="evb"><div class="evt"><span class="pill">${esc(e.cat)}</span>${e.icon?`<span class="evi" aria-hidden="true">${e.icon}</span>`:""}</div><h3>${esc(e.title)}</h3><div class="mut sm">📅 ${evr(e)}${e.time?" • "+esc(e.time):""}</div>${e.venue?`<div class="mut sm">📍 ${esc(e.venue)}</div>`:""}${e.desc&&e.desc.replace(/\.$/,"")!==e.title?`<p class="evp">${esc(e.desc)}</p>`:""}<div class="evg">✅ ${going(e)} going</div></div></div>`).join("")||empty("No events found")}</div>
<div class="card"><h3>Birthday &amp; anniversary reminders</h3>${occasions().slice(0,6).map(o=>`<div class="row"><span>${o.t==="Birthday"?"🎂":"💍"}</span><div class="g">${esc(o.who)} — ${o.t}<div class="mut sm">${fd(nextDate(o.d))}</div></div><span class="mut dys">${o.days?o.days+" days":"Today"}</span></div>`).join("")||empty("Add birth dates to see reminders")}</div>`;
return hd("Family Events","Recent & upcoming events, in date order",`<button class="btn" data-act="adde">+ Create Event</button>`)+`<div class="tools"><input id="eq" placeholder="Search events…" value="${esc(eq)}"><select id="ecat"><option value="">All categories</option>${ECATS.map(c=>`<option ${c===ecat?"selected":""}>${c}</option>`).join("")}</select><select id="ewhen"><option value="all">All</option><option value="up" ${ewhen==="up"?"selected":""}>Upcoming</option><option value="past" ${ewhen==="past"?"selected":""}>Past</option></select><button class="btn o" data-act="cal">${calMode?"List view":"Calendar view"}</button></div>`+body};
const editE=id=>{const e=id?S.events.find(x=>x.id===id):{date:ds(0)};form(id?"Edit Event":"Create Event",[{k:"title",l:"Title",r:1},{k:"cat",l:"Category",t:"select",o:ECATS,r:1},{k:"date",l:"Date",t:"date",r:1},{k:"dend",l:"End date (only for multi-day events)",t:"date"},{k:"time",l:"Start time",t:"time"},{k:"end",l:"End time",t:"time"},{k:"venue",l:"Venue"},{k:"org",l:"Organiser",t:"select",o:S.members.map(m=>[m.id,m.name])},{k:"parts",l:"Participants",t:"multi",o:S.members.map(m=>[m.id,m.name])},{k:"desc",l:"Description",t:"textarea"},{k:"notes",l:"Notes",t:"textarea"},{k:"photo",l:"Event photograph",t:"file",idb:1}],e,o=>{if(id)Object.assign(e,o);else{S.events.push({id:uid(),rsvp:{},...o});log("Event created: "+o.title)}})};
const evView=id=>{const e=S.events.find(x=>x.id===id);if(!e)return;const r=e.rsvp||{},who=S.members[0]&&(S.members.find(m=>m.rel==="Self")||S.members[0]);
dlg.innerHTML=`<h3>${e.icon?e.icon+" ":""}${esc(e.title)}</h3><p><span class="pill">${esc(e.cat)}</span><br>📅 ${evr(e)} ${esc(e.time||"")}${e.end?" – "+esc(e.end):""}<br>📍 ${esc(e.venue||"—")}<br>Organiser: ${e.org?nm(e.org):"—"}</p>${pic(e.photo)?`<img class="gimg" style="height:160px" data-pimg="${esc(e.photo)}" src="${esc(pic(e.photo))}" alt="">`:""}<p>${esc(e.desc)}</p>
<p>✅ Going: <b>${Object.values(r).filter(x=>x==="Going").length}</b> · Maybe: ${Object.values(r).filter(x=>x==="Maybe").length} · Not going: ${Object.values(r).filter(x=>x==="Not Going").length}</p>
<label>RSVP for</label><select id="rm">${S.members.map(m=>`<option value="${m.id}" ${m.id===who?.id?"selected":""}>${esc(m.name)}${r[m.id]?" ("+r[m.id]+")":""}</option>`).join("")}</select><div class="rsvpb">${["Going","Maybe","Not Going"].map(x=>`<button class="btn o s" data-rsvp="${x}">${x}</button>`).join(" ")}</div>
<div class="dact"><button class="btn o" data-act="ede" data-id="${id}">Edit</button><button class="btn d" data-act="dele" data-id="${id}">Delete</button><button class="btn o" id="cx2">Close</button></div>`;dlg.showModal();$("#cx2").onclick=closeDlg;dlg.dataset.eid=id};
/* expenses */
const XC=["Food","Groceries","Travel","Family Functions","Medical","Shopping","House Maintenance","Education","Other"];let xf={mo:"",m:"",c:""};
V.expenses=()=>{let l=S.expenses.filter(x=>(!xf.mo||monthKey(x.date)===xf.mo)&&(!xf.m||x.paid===xf.m||x.parts.includes(xf.m))&&(!xf.c||x.cat===xf.c)).sort((a,b)=>b.date.localeCompare(a.date));const b=balances(l),yr=new Date().getFullYear(),ytd=S.expenses.filter(x=>x.date.startsWith(yr)).reduce((a,x)=>a+x.amt,0),mth=S.expenses.filter(x=>monthKey(x.date)===thisMonth()).reduce((a,x)=>a+x.amt,0),B=balances();
const ids=S.members.filter(m=>b.paid[m.id]||b.share[m.id]||B.n[m.id]);
return hd("Family Expenses",`Total ${money(l.reduce((a,x)=>a+x.amt,0))} · This month ${money(mth)} · ${yr}: ${money(ytd)}`,`<button class="btn" data-act="addx">+ Add Expense</button> <button class="btn o" data-act="adds">Record Settlement</button>`)+`<div class="tools"><input type="month" id="xmo" value="${xf.mo}"><select id="xm"><option value="">All members</option>${S.members.map(m=>`<option value="${m.id}" ${xf.m===m.id?"selected":""}>${esc(m.name)}</option>`).join("")}</select><select id="xc"><option value="">All categories</option>${XC.map(c=>`<option ${c===xf.c?"selected":""}>${c}</option>`).join("")}</select></div>
<div class="grid g2"><div class="card tw"><h3>Balances</h3><table><tr><th>Member</th><th>Paid</th><th>Share</th><th>Owes</th><th>Receives</th></tr>${ids.map(m=>{const n=B.n[m.id];return`<tr><td>${esc(m.name)}</td><td>${money(b.paid[m.id])}</td><td>${money(b.share[m.id])}</td><td class="neg">${n<-.005?money(-n):"—"}</td><td class="pos">${n>.005?money(n):"—"}</td></tr>`}).join("")||`<tr><td colspan=5>${empty("No data")}</td></tr>`}</table><small class="mut">Balances include all expenses, net of recorded settlements. Nothing is auto-settled.</small></div>
<div class="card"><h3>Settlement history</h3>${S.settle.map(s=>`<div class="row"><div class="g">${esc(nm(s.from))} paid ${esc(nm(s.to))} <b>${money(s.amt)}</b><div class="mut" style="font-size:12px">${fd(s.date)}</div></div><button class="btn d s" data-act="dels" data-id="${s.id}">✕</button></div>`).join("")||empty("No settlements recorded")}</div></div>
<div class="card tw"><h3>Expense history</h3><table><tr><th>Date</th><th>Title</th><th>Category</th><th>Paid by</th><th>Split</th><th>Amount</th><th></th></tr>${l.map(x=>`<tr><td>${fd(x.date)}</td><td>${esc(x.title)}</td><td>${esc(x.cat)}</td><td>${esc(nm(x.paid))}</td><td>${x.mode} (${x.parts.length})</td><td>${money(x.amt)}</td><td>${pic(x.receipt)?`<button class="btn o s" data-pimg="${esc(x.receipt)}">🧾</button> `:""}<button class="btn o s" data-act="editx" data-id="${x.id}">Edit</button> <button class="btn d s" data-act="delx" data-id="${x.id}">✕</button></td></tr>`).join("")||`<tr><td colspan=7>${empty("No expenses")}</td></tr>`}</table></div>`};
const editX=id=>{const x=id?S.expenses.find(e=>e.id===id):{date:ds(0),mode:"equal"};const v={...x,split:Object.entries(x.split||{}).map(([k,v])=>nm(k)+"="+v).join("\n")};
form(id?"Edit Expense":"Add Expense",[{k:"title",l:"Title",r:1},{k:"amt",l:"Amount",t:"number",r:1},{k:"cat",l:"Category",t:"select",o:XC,r:1},{k:"date",l:"Payment date",t:"date",r:1},{k:"paid",l:"Paid by",t:"select",o:S.members.map(m=>[m.id,m.name]),r:1},{k:"parts",l:"Participants",t:"multi",o:S.members.map(m=>[m.id,m.name])},{k:"mode",l:"Split type",t:"select",o:[["equal","Equal"],["custom","Custom amounts"],["percent","Percentages"]],r:1},{k:"split",l:"Custom / percent values",t:"textarea",h:"One per line, e.g. Jagan=2500 (amount or %). Ignored for equal split."},{k:"method",l:"Payment method",t:"select",o:["Cash","UPI","Card","Bank Transfer"]},{k:"receipt",l:"Receipt photograph (optional)",t:"file",idb:1},{k:"desc",l:"Description",t:"textarea"}],v,o=>{o.amt=+o.amt;if(!(o.amt>0))return"Amount must be greater than 0";if(!o.parts.length)return"Select at least one participant";
const sp={};if(o.mode!=="equal"){for(const ln of o.split.split("\n").filter(Boolean)){const[n,val]=ln.split("=");const m=S.members.find(m=>m.name.toLowerCase()===(n||"").trim().toLowerCase());if(!m||!o.parts.includes(m.id)||isNaN(val))return"Invalid split line: "+ln;sp[m.id]=+val}
const tot=o.parts.reduce((a,i)=>a+(sp[i]||0),0),want=o.mode==="percent"?100:o.amt;if(Math.abs(tot-want)>.01)return`Split values total ${tot}, must equal ${want}`}
o.split=sp;if(id)Object.assign(x,o);else{S.expenses.push({id:uid(),...o});log("Expense added: "+o.title)}})};
const editS=()=>form("Record Settlement",[{k:"from",l:"Paid by",t:"select",o:S.members.map(m=>[m.id,m.name]),r:1},{k:"to",l:"Paid to",t:"select",o:S.members.map(m=>[m.id,m.name]),r:1},{k:"amt",l:"Amount",t:"number",r:1},{k:"date",l:"Date",t:"date"}],{date:ds(0)},o=>{o.amt=+o.amt;if(o.from===o.to)return"Choose two different people";if(!(o.amt>0))return"Amount must be positive";S.settle.push({id:uid(),...o,date:o.date||ds(0)});log("Settlement recorded")});
/* memories */
let mmq="",mmy="",mmc="";
V.memories=()=>{const l=S.memories.filter(p=>(p.title+p.desc+p.loc).toLowerCase().includes(mmq.toLowerCase())&&(!mmy||(p.date||"").slice(0,4)===mmy)&&(!mmc||p.cat===mmc));return hd("Family Memories","Albums & stories",`<button class="btn" data-act="addp">+ Add Memory</button>`)+`<div class="tools"><input id="mmq" placeholder="Search memories…" value="${esc(mmq)}"><select id="mmy"><option value="">All years</option>${[...new Set(S.memories.map(p=>(p.date||"").slice(0,4)).filter(Boolean))].sort().map(y=>`<option ${y===mmy?"selected":""}>${y}</option>`).join("")}</select><select id="mmc"><option value="">All categories</option>${["Trip","Birthday","Wedding","Festival","Other"].map(c=>`<option ${c===mmc?"selected":""}>${c}</option>`).join("")}</select></div><div class="mg">${l.map(p=>`<div class="card">${pic(p.photo)?`<img class="gimg" data-pimg="${esc(p.photo)}" src="${esc(pic(p.photo))}" alt="${esc(p.title)}">`:`<div class="gph">🖼️</div>`}<h3 style="margin-top:10px">${esc(p.title)}</h3><div class="mut" style="font-size:13px">${fd(p.date)} • ${esc(p.loc||"")}</div><span class="pill">${esc(p.cat||"Memory")}</span><p>${esc(p.desc)}</p><button class="btn o s" data-act="editp" data-id="${p.id}">Edit</button> <button class="btn d s" data-act="delp" data-id="${p.id}">Delete</button></div>`).join("")||empty("No memories yet")}</div>`};
const editP=id=>{const p=id?S.memories.find(x=>x.id===id):{date:ds(0)};form(id?"Edit Memory":"Add Memory",[{k:"title",l:"Title",r:1},{k:"cat",l:"Category",t:"select",o:["Trip","Birthday","Wedding","Festival","Other"]},{k:"date",l:"Date",t:"date"},{k:"loc",l:"Location"},{k:"desc",l:"Description",t:"textarea"},{k:"photo",l:"Photograph",t:"file",idb:1},{k:"mids",l:"Family members",t:"multi",o:S.members.map(m=>[m.id,m.name])}],p,o=>{if(id)Object.assign(p,o);else{S.memories.push({id:uid(),...o});log("New memory added: "+o.title)}})};
/* announcements */
V.ann=()=>hd("Announcements","",`<button class="btn" data-act="adda">+ New Announcement</button>`)+(S.ann.map(a=>`<div class="card" style="margin-bottom:12px"><span class="pill ${a.pri==="Urgent"?"u":a.pri==="Important"?"i":""}">${esc(a.pri||"Normal")}</span> <span class="mut">${fd(a.date)} ${esc(a.cat||"")}${a.ev?" · "+esc(S.events.find(e=>e.id===a.ev)?.title||""):""}</span><h3 style="margin-top:6px">${esc(a.title)}</h3><p>${esc(a.desc)}</p><button class="btn o s" data-act="edita" data-id="${a.id}">Edit</button> <button class="btn d s" data-act="dela" data-id="${a.id}">Delete</button></div>`).join("")||empty("No announcements"));
const editA=id=>{const a=id?S.ann.find(x=>x.id===id):{date:ds(0),pri:"Normal"};form(id?"Edit Announcement":"New Announcement",[{k:"title",l:"Title",r:1},{k:"desc",l:"Description",t:"textarea"},{k:"date",l:"Date",t:"date"},{k:"pri",l:"Priority",t:"select",o:["Normal","Important","Urgent"]},{k:"cat",l:"Category"},{k:"ev",l:"Related event",t:"select",o:S.events.map(e=>[e.id,e.title])}],a,o=>{if(id)Object.assign(a,o);else{S.ann.unshift({id:uid(),...o});log("Announcement: "+o.title)}})};
/* settings */
V.settings=()=>{const s=S.settings;return hd("Settings","")+`<div class="card" style="max-width:640px"><label>Family name</label><input id="sn" value="${esc(s.name)}"><label>Description</label><textarea id="sd">${esc(s.desc)}</textarea><label>Currency</label><select id="sc">${["₹","$","€","£"].map(c=>`<option ${c===s.cur?"selected":""}>${c}</option>`).join("")}</select><label>Date format</label><select id="sf" disabled title="All dates use this format"><option value="en-GB" selected>DD-MM-YYYY</option></select><p><button class="btn" data-act="sets">Save settings</button></p></div>
<div class="card" style="max-width:640px;margin-top:16px"><h3>Data</h3><p class="mut">Data is stored in this browser on this device only (LocalStorage). It is <b>not</b> protected from other people using this browser, so back up regularly. Sign-in and shared access are planned for Phase 2.</p><button class="btn" data-act="exp">Export backup (JSON)</button> <label class="btn o" style="display:inline-block;margin:0">Restore backup<input type="file" id="imp" accept=".json" hidden></label> <button class="btn" data-act="exd">Load example data</button> <button class="btn o" data-act="seed">Reload original family data</button> <button class="btn o" data-act="clrs">Clear sample data</button> <button class="btn d" data-act="rst">Reset everything</button></div>`};
/* ---------- assistant (separate module-style object, swappable for an AI API) ---------- */
const Bot={NO:"I don't have this information in our family records yet.",
ask(q0){
const q=q0.toLowerCase().replace(/[’']/g,"'").replace(/[?.!,;:]/g," ").replace(/-/g," ").replace(/\s+/g," ").trim();
const words=new Set(q.split(/[^a-z0-9]+/).filter(Boolean)),has=r=>r.test(q),NO=this.NO,R=(t,link)=>({t,link});
const me=S.members.find(m=>m.rel==="Self")||S.members[0];
const sp=m=>m&&(M(m.spouse)||S.members.find(x=>x.spouse===m.id));
const par=m=>m?[M(m.father),M(m.mother)].filter(Boolean):[];
const kids=m=>{const s=sp(m);return S.members.filter(x=>x.father===m.id||x.mother===m.id||(s&&(x.father===s.id||x.mother===s.id)))};
const sibs=m=>S.members.filter(y=>y.id!==m.id&&((m.father&&y.father===m.father)||(m.mother&&y.mother===m.mother)));
const uniq=a=>[...new Map(a.map(x=>[x.id,x])).values()];
const label=m=>m.name+(m.rel?` — ${m.rel}`:""),names=a=>a.map(x=>x.name).join(", "),bl=t=>String(t).split("\n").map(x=>"  • "+x).join("\n");
const mw=has(/\b(fathers?|uncles?|brothers?|sons?|husbands?|grandfathers?)\b/),fw=has(/\b(mothers?|aunt(y|ie)?s?|sisters?|daughters?|wife|wives|grandmothers?)\b/);
const gfilter=a=>mw&&!fw?a.filter(x=>x.gender==="M"):fw&&!mw?a.filter(x=>x.gender==="F"):a;
const side=a=>has(/father'?s side|paternal/)?a.filter(x=>/father's side|paternal/i.test(x.rel||"")):has(/mother'?s side|maternal/)?a.filter(x=>/mother's side|maternal/i.test(x.rel||"")):a;
/* ---- who is the question about? ---- */
const GEN=new Set(["naidu","ammal"]);
const cp=(x,y)=>{let i=0;while(i<x.length&&i<y.length&&x[i]===y[i])i++;return i};
const score=m=>{const T=m.name.toLowerCase().split(/[^a-z]+/).filter(t=>t.length>=3);let s=0;T.forEach(t=>{const w=GEN.has(t)?.1:1;if(words.has(t))s+=w;else if([...words].some(x=>x.length>=4&&t.length>=4&&cp(x,t)>=Math.max(4,Math.min(x.length,t.length)-1)))s+=.8*w});return s?s+s/T.length*.01:0};
let c=S.members.map(m=>({m,s:score(m)})).filter(x=>x.s>0);const top=Math.max(0,...c.map(x=>x.s));c=c.filter(x=>x.s===top).map(x=>x.m);
if(c.length>1)return R("I found more than one person for that name. Which one do you mean?\n"+c.map(x=>"• "+label(x)).join("\n")+"\n\nTry again with the full name.",["members"]);
const named=c[0]||null,selfQ=has(/\b(my|mine|myself|who am i|about me)\b/);
const caps=q0.replace(/[^A-Za-z' ]/g," ").split(/\s+/).slice(1).map(w=>w.replace(/'s$/i,"")).filter(w=>/^[A-Z][a-z]{2,}$/.test(w));
if(!named&&!selfQ&&caps.length)return R(`I couldn't find "${caps[0]}" in our family records yet. You can add them from Family Members → Add Member.`,["members"]);
/* ---- questions about the whole family ---- */
if(!named&&!selfQ){
if(has(/\b(tree|generation)/)){const g=new Set(Object.values(treeKit(S.members).lv)).size;return R(`The family tree has ${S.members.length} people across ${g} generations. Opening it for you.`,["tree"])}
if(has(/how many (members|people|persons|relatives)|total members|family size/))return R(`There are ${S.members.length} people in our family records.`,["members"]);
if(has(/\b(list|all|everyone|every one|everybody)\b.*\b(members?|people|family|relatives)\b|\b(members?|relatives)\b.*\b(list|all)\b|^(family )?members$/))return R(`Family members (${S.members.length}):\n`+S.members.map(x=>`• ${x.name}${x.dod?" †":""}${x.rel?" — "+x.rel:""}`).join("\n"),["members"]);
if(has(/eldest|oldest/)){const l=S.members.filter(x=>x.dob&&!x.dod).sort((a,b)=>a.dob.localeCompare(b.dob));return l[0]?R(`${l[0].name} is the eldest living member with a recorded birth date (${age(l[0].dob)} years).`,["prof",l[0].id]):R(NO)}
if(has(/youngest/)){const l=S.members.filter(x=>x.dob&&!x.dod).sort((a,b)=>b.dob.localeCompare(a.dob)).slice(0,3);return l.length?R("Youngest: "+l.map(x=>`${x.name} (${age(x.dob)})`).join(", ")):R(NO)}
if(has(/birthday/)){const o=occasions().find(o=>o.t==="Birthday");return o?R(`Next birthday: ${o.who} on ${fd(o.d).slice(0,6)} (${o.days?"in "+o.days+" days":"today"}).`,["prof",o.id]):R(NO)}
if(has(/anniversar/)){const o=occasions().find(o=>o.t==="Anniversary");return o?R(`Next anniversary: ${o.who} in ${o.days} days.`):R(NO)}
if(has(/\bevents?\b/)){const u=upEvents().slice(0,4);return u.length?R("Upcoming events:\n"+u.map(e=>`• ${e.title} — ${fd(e.date)}, ${e.venue||""}`).join("\n"),["events"]):R("There are no upcoming events yet.",["events"])}
if(has(/highest|most/)&&has(/paid|expense/)){const b=balances().paid,t=Object.entries(b).sort((a,b)=>b[1]-a[1])[0];return t&&t[1]?R(`${nm(t[0])} has paid the most: ${money(t[1])}.`,["expenses"]):R(NO)}
if(has(/spen|expense|cost/)){const t=S.expenses.filter(x=>monthKey(x.date)===thisMonth()).reduce((a,x)=>a+x.amt,0);return R(`The family spent ${money(t)} this month.`,["expenses"])}
if(has(/histor|timeline/)){const h=S.history.slice(0,8);return h.length?R(h.map(x=>`${x.year} – ${nm(x.mid)}: ${x.text}`).join("\n"),["history"]):R(NO)}
if(has(/memor/)){const p=S.memories.slice(-3);return p.length?R("Recent memories:\n"+p.map(x=>`• ${x.title} (${fd(x.date)})`).join("\n"),["memories"]):R("No memories have been added yet.",["memories"])}}
/* ---- questions about one person (default: you) ---- */
const m=named||me;if(!m)return R(NO);
const P=named?named.name+"'s":"Your",link=x=>x.length===1?["prof",x[0].id]:["members"];
const ans=(what,arr,pl)=>arr.length?R(arr.length===1?`${P} ${what} is ${arr[0].name}.`:`${P} ${pl||what+"s"}: ${arr.map(label).join(", ")}.`,link(arr)):R(`I don't have ${P==="Your"?"your":P} ${what} in our family records yet.`);
const s=sp(m),ps=par(m);
if(has(/in law/)){if(!s)return R(NO);return ans(has(/father/)?"father in law":has(/mother/)?"mother in law":"parent in law",gfilter(par(s)),"parents in law")}
if(has(/great grand/)){const a=uniq(ps.flatMap(par).flatMap(par));return ans("great-grandparent",gfilter(a),"great-grandparents")}
if(has(/grand ?(father|mother|parent|pa|ma)|grandparent/)){let a=ps;if(has(/father'?s side|paternal/))a=[M(m.father)].filter(Boolean);if(has(/mother'?s side|maternal/))a=[M(m.mother)].filter(Boolean);return ans("grandparent",gfilter(uniq(a.flatMap(par))),"grandparents")}
if(!has(/great (uncle|aunt)/)&&has(/uncle|aunt/)){const a=uniq(ps.flatMap(p=>sibs(p)));return ans("uncle/aunt",gfilter(side(a)),"uncles/aunts")}
if(has(/\bcousin/))return R(NO);
if(has(/\bfather\b|\bdad\b|\bappa\b/)&&!has(/\bmother\b/))return ans("father",[M(m.father)].filter(Boolean));
if(has(/\bmother\b|\bmom\b|\bamma\b/)&&!has(/\bfather\b/))return ans("mother",[M(m.mother)].filter(Boolean));
if(has(/\bparents?\b/))return ans("parent",ps,"parents");
if(has(/\b(wife|husband|spouse|partner)\b|married to/))return ans(has(/wife/)?"wife":has(/husband/)?"husband":"spouse",s?[s]:[]);
if(has(/\bsons?\b|daughter|child|children|\bkids?\b/)){return ans(has(/\bsons?\b/)&&!fw?"son":has(/daughter/)&&!mw?"daughter":"child",gfilter(kids(m)),has(/\bsons?\b/)&&!fw?"sons":has(/daughter/)&&!mw?"daughters":"children")}
if(has(/sibling|brother|sister/))return ans(has(/brother/)&&!fw?"brother":has(/sister/)&&!mw?"sister":"sibling",gfilter(sibs(m)));
if(has(/died|death|passed|demise|expired|\blate\b|cause of/)){return m.dod?R(`${m.name} passed away on ${fd(m.dod)}.${m.notes&&/passed away/i.test(m.notes)?"\n"+m.notes:""}`,["prof",m.id]):R(`${m.name} is not marked as passed away in our records.`,["prof",m.id])}
if(has(/where.*born|birth ?place|place of birth|born (in|at)/))return m.pob?R(`${m.name} was born in ${m.pob}.`,["prof",m.id]):R(NO);
if(has(/marri|wedding|anniversar/)){const d=m.marr||s?.marr,pl=m.marrPlace||s?.marrPlace;return d||s?R(`${m.name} ${s?"is married to "+s.name:"is married"}${d?", married on "+fd(d):""}${pl?" in "+pl:""}.`,["prof",m.id]):R(NO)}
if(has(/born|birthday|birth|\bdob\b|\bage\b|how old/))return m.dob?R(`${m.name} was born on ${fd(m.dob)}${m.pob?" in "+m.pob:""} (${age(m.dob,m.dod)} years${m.dod?" at passing":" old"}).`,["prof",m.id]):R(NO);
if(has(/native|hometown|village|origin|from where|where.*from/))return m.native?R(`${m.name}'s native place is ${m.native}.`,["prof",m.id]):R(NO);
if(has(/study|studied|educat|degree|qualif|school|college|graduat|marks|percent/))return m.edu?R(`${m.name}'s education:\n${bl(m.edu)}`,["prof",m.id]):R(NO);
if(has(/career|experience|previous compan|worked at|worked in/))return m.career?R(`${m.name}'s career:\n${bl(m.career)}`,["prof",m.id]):(m.occ||m.work)?R(`${m.name}: ${[m.occ,m.work&&"at "+m.work].filter(Boolean).join(" ")}.`,["prof",m.id]):R(NO);
if(has(/job|work|occupation|company|organi[sz]ation|employer|profession|designation|role/))return m.occ||m.work?R(`${m.name}: ${[m.occ,m.work&&"Current organisation: "+m.work].filter(Boolean).join("\n")}`,["prof",m.id]):R(NO);
if(has(/travel|overseas|abroad|countr|foreign|visited/))return m.travel?R(`${m.name}'s overseas travel:\n${bl(m.travel)}`,["prof",m.id]):R(NO);
if(has(/address|live|stay|reside|residence|home|house|location/)){const L=[m.addr&&"Current address: "+m.addr,m.paddr&&"Permanent address: "+m.paddr].filter(Boolean);return L.length?R(`${m.name}\n`+L.join("\n"),["prof",m.id]):R(NO)}
if(has(/religion|nationality|caste|community|notes?/))return m.notes?R(`${m.name}:\n${bl(m.notes)}`,["prof",m.id]):R(NO);
if(has(/phone|mobile|contact|email/)){const L=[m.phone&&"Phone: "+m.phone,m.email&&"Email: "+m.email].filter(Boolean);return L.length?R(L.join("\n"),["prof",m.id]):R(NO)}
/* ---- full profile ---- */
if(named||selfQ){
const mr=m.marr||s?.marr,pl=m.marrPlace||s?.marrPlace,ks=kids(m),sb=sibs(m),L=[];
L.push(`${m.name}${m.rel?" — "+m.rel:""}${m.dod?" †":""}`);
if(m.dob)L.push(`Born: ${fd(m.dob)} (${age(m.dob,m.dod)} yrs${m.dod?" at passing":""})${m.pob?", "+m.pob:""}`);else if(m.pob)L.push("Birth place: "+m.pob);
if(m.dod)L.push("Passed away: "+fd(m.dod));if(m.native)L.push("Native place: "+m.native);
if(ps.length)L.push("Parents: "+names(ps));if(s)L.push("Spouse: "+s.name);if(mr)L.push("Married: "+fd(mr)+(pl?", "+pl:""));
if(ks.length)L.push("Children: "+names(ks));if(sb.length)L.push("Siblings: "+names(sb));
if(m.edu)L.push("Education:\n"+bl(m.edu));if(m.occ)L.push("Occupation: "+m.occ);if(m.work)L.push("Current organisation: "+m.work);
if(m.career)L.push("Career:\n"+bl(m.career));if(m.travel)L.push("Overseas travel:\n"+bl(m.travel));
if(m.addr)L.push("Current address: "+m.addr);if(m.paddr)L.push("Permanent address: "+m.paddr);
if(m.phone)L.push("Phone: "+m.phone);if(m.email)L.push("Email: "+m.email);if(m.hob)L.push("Hobbies: "+m.hob);
if(m.bio)L.push(m.bio);if(m.ach)L.push("Achievements: "+m.ach);if(m.notes)L.push("Notes:\n"+bl(m.notes));
return R(L.join("\n"),["prof",m.id])}
/* ---- by relation label, e.g. "great uncles" ---- */
const base=x=>(x.rel||"").replace(/\(.*\)/,"").trim().toLowerCase().replace(/-/g," ");
let rl=S.members.filter(x=>base(x)&&q.includes(base(x)));
if(rl.length){const mx=Math.max(...rl.map(x=>base(x).length));rl=side(rl.filter(x=>base(x).length===mx));if(rl.length)return R(rl.map(label).join("\n"),link(rl))}
return R(NO)}};
let chat=[];const SUG=["Tell me about Jagan","Who is Jagan's father?","Who is my wife?","Tell me about my son","Who are my grandparents?","Where was Jagan born?","What did Jagan study?","Where does Jagan live?","Who are my uncles and aunts?","List all family members","Whose birthday is coming next?","Tell me about Indira"];
const cm=c=>`<div class="msg ${c.u?"u":"b"}">${esc(c.t)}${c.link?`<br><button class="btn s" style="margin-top:6px" data-bl='${JSON.stringify(c.link)}'>Open →</button>`:""}</div>`;
function paint(typing){const me=S.members.find(m=>m.rel==="Self")||S.members[0];const h=(chat.length?chat.map(cm).join(""):`<div class="msg b">Hi${me?" "+esc(me.name):""}! 👋 I'm your family assistant. Ask me about members, events, birthdays or expenses.</div>`)+(typing?'<div class="msg b typing"><i></i><i></i><i></i></div>':"");["#cwm"].forEach(k=>{const c=$(k);if(c){c.innerHTML=h;c.scrollTop=1e9}})}
function sendQ(q){q=(q||"").trim();if(!q)return;["#cq","#cwq","#dq"].forEach(k=>{const e=$(k);if(e)e.value=""});chat.push({u:1,t:q});S.chat=chat;save();if(!$("#cw").classList.contains("open"))openCW(true);paint(true);setTimeout(()=>{const r=Bot.ask(q);chat.push({t:r.t,link:r.link});S.chat=chat=chat.slice(-60);save();paint(false)},500)}
const openCW=on=>{const w=$("#cw"),o=on??!w.classList.contains("open");w.classList.toggle("open",o);$("#fab").textContent=o?"✕":"💬";if(o){paint(false);setTimeout(()=>$("#cwq").focus({preventScroll:true}),260)}};
function initCW(){$("#cws").innerHTML=SUG.map(x=>`<button class="btn o s" data-sug="${esc(x)}">${esc(x)}</button>`).join("");$("#cwc").onclick=()=>openCW(false);$("#cwd").onclick=()=>{chat=S.chat=[];save();paint(false)};$("#cwb").onclick=()=>sendQ($("#cwq").value);$("#fab").onclick=()=>openCW();let seen=0;try{seen=sessionStorage.getItem("fc_cw");sessionStorage.setItem("fc_cw","1")}catch(e){}if(!seen&&innerWidth>900)setTimeout(()=>openCW(true),900)}
/* pinch-to-zoom on the tree (touch screens) */
let pz=null;const tdist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
document.addEventListener("touchstart",e=>{if(e.touches.length===2&&e.target.closest&&e.target.closest("#v .tree:not(.tmini)"))pz={d:tdist(e.touches),z:zoom}},{passive:true});
document.addEventListener("touchmove",e=>{if(pz&&e.touches.length===2){e.preventDefault();setZoom(pz.z*tdist(e.touches)/pz.d)}},{passive:false});
document.addEventListener("touchend",e=>{if(e.touches.length<2)pz=null});
/* ---------- events ---------- */
document.addEventListener("click",e=>{if(!e.target.closest("#ms .msg2,[data-more]"))$("#ms").classList.remove("open");const t=e.target.closest("[data-more],[data-back],[data-go],[data-prof],[data-tgo],[data-ev],[data-act],[data-rsvp],[data-sug],[data-bl],[data-pimg]");if(!t)return;const D=t.dataset;
if(D.pimg){if(dlg.open)dlg.close();dlg.classList.add("lbx");dlg.innerHTML=`<img class="lb" src="${esc(pic(D.pimg))}" alt=""><div class="dact"><button class="btn o" id="cx4">Close</button></div>`;dlg.showModal();$("#cx4").onclick=closeDlg;return}
if(D.more){$("#ms").classList.toggle("open");return}if(D.back)return goBack();if(D.tgo){tfocus=D.tgo;return go("tree")}if(D.go)return go(D.go);if(D.prof)return go("profile",D.prof);if(D.ev)return evView(D.ev);
if(D.sug)return sendQ(D.sug);if(D.bl){const l=JSON.parse(D.bl);return go(l[0]==="prof"?"profile":l[0],l[1])}
if(D.rsvp){const ev=S.events.find(x=>x.id===dlg.dataset.eid);ev.rsvp=ev.rsvp||{};ev.rsvp[$("#rm").value]=D.rsvp;save();evView(ev.id);return render()}
const id=D.id,a=D.act,del=(m,fn)=>confirmDo(m,()=>{fn();save();render();toast("Deleted")});
({addm:()=>editMember(),editm:()=>editMember(id),delm:()=>del("Delete "+nm(id)+"? Relationships pointing to them will be cleared.",()=>{S.members=S.members.filter(m=>m.id!==id);S.members.forEach(m=>["father","mother","spouse"].forEach(k=>{if(m[k]===id)m[k]=""}));S.history=S.history.filter(h=>h.mid!==id);go("members")}),
addh:()=>editH(null,id),edith:()=>editH(id),delh:()=>del("Delete this history entry?",()=>S.history=S.history.filter(h=>h.id!==id)),
adde:()=>editE(),ede:()=>{dlg.close();editE(id)},dele:()=>{dlg.close();del("Delete this event?",()=>S.events=S.events.filter(x=>x.id!==id))},cal:()=>{calMode=!calMode;render()},
pm:()=>{const d=new Date(calM+"-01");d.setMonth(d.getMonth()-1);calM=d.toISOString().slice(0,7);render()},nm:()=>{const d=new Date(calM+"-01");d.setMonth(d.getMonth()+1);calM=d.toISOString().slice(0,7);render()},
addx:()=>editX(),editx:()=>editX(id),delx:()=>del("Delete this expense?",()=>S.expenses=S.expenses.filter(x=>x.id!==id)),adds:editS,dels:()=>del("Delete this settlement?",()=>S.settle=S.settle.filter(x=>x.id!==id)),
addp:()=>editP(),editp:()=>editP(id),delp:()=>del("Delete this memory?",()=>{const p=S.memories.find(x=>x.id===id);if(p&&(p.photo||"").startsWith("idb:")){idbDel(p.photo.slice(4));delete IMG[p.photo.slice(4)]}S.memories=S.memories.filter(x=>x.id!==id)}),
adda:()=>editA(),edita:()=>editA(id),dela:()=>del("Delete this announcement?",()=>S.ann=S.ann.filter(x=>x.id!==id)),
zi:()=>setZoom(zoom+.12),zo:()=>setZoom(zoom-.12),zf:()=>fitTree(.2),tv:()=>{tview=D.v;autoFit=true;render()},thome:()=>{tfocus=null;tview="explore";go("tree")},tdep:()=>{tdepth=+D.v;render()},tlay:()=>{tlay=D.v;render()},tup:()=>{const P=tfocus&&M(tfocus)&&parentHead(M(tfocus));tfocus=P?P.id:null;go("tree")},tjag:()=>{const me=S.members.find(m=>m.rel==="Self")||S.members[0];tfocus=(M(me.father)||me).id;tdepth=2;tview="explore";go("tree")},

sets:()=>{Object.assign(S.settings,{name:$("#sn").value||"Family",desc:$("#sd").value,cur:$("#sc").value,fmt:"en-GB"});save();render();toast("Settings saved")},
exp:()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify({...S,_images:IMG},null,2)],{type:"application/json"}));a.download="family-connect-backup.json";a.click()},
clrs:()=>confirmDo("Remove all sample records?",()=>{["members","events","expenses","memories","settle"].forEach(k=>S[k]=S[k].filter(x=>!x.sample));S.history=S.history.filter(h=>M(h.mid));S.ann=S.ann.filter(a=>a.id!=="a1");S.memories=S.memories.filter(p=>p.id!=="p1");S.settings.name=S.settings.name==="Sample Family"?"Our Family":S.settings.name;save();render()}),
exd:()=>{const B=window.FAMILY_SEED;if(!B){toast("Example data file not loaded - hard refresh (Ctrl+F5)");return}const c=JSON.parse(JSON.stringify(B));let n=0;["events","expenses","settle","memories","ann"].forEach(k=>{S[k]=S[k]||[];const have=new Set(S[k].map(x=>x.id));c[k].forEach(x=>{if(!have.has(x.id)){S[k].push(x);n++}})});S.log=S.log||[];if(!S.log.length)S.log=c.log;S.baseData=B.baseData;save();go("dash");toast(n+" example records added (your data is kept)")},
seed:()=>confirmDo("Replace ALL data in this browser with the original family data from js/data.js?",()=>{S=sample();chat=S.chat=[];save();go("dash");toast("Family data reloaded")}),
rst:()=>confirmDo("This permanently erases ALL data in this browser. Continue?",()=>{S={...sample(),members:[],history:[],events:[],expenses:[],settle:[],memories:[],ann:[],log:[]};S.settings.name="Our Family";save();go("dash")})}[a]||(()=>{}))()});
/* date fields: typed DD-MM-YYYY <-> native calendar picker (stores ISO in the named input) */
document.addEventListener("input",e=>{const t=e.target;if(t.classList&&t.classList.contains("dtx")){let v=t.value.replace(/[^\d]/g,"").slice(0,8);if(v.length>4)v=v.slice(0,2)+"-"+v.slice(2,4)+"-"+v.slice(4);else if(v.length>2)v=v.slice(0,2)+"-"+v.slice(2);t.value=v;const pk=t.closest(".dfw").querySelector(".dpk"),iso=toISO(v);pk.value=iso;t.classList.toggle("bad",!!v&&v.length===10&&!iso)}
else if(t.classList&&t.classList.contains("dpk")){t.closest(".dfw").querySelector(".dtx").value=fd(t.value);t.closest(".dfw").querySelector(".dtx").classList.remove("bad")}},true);
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".dbtn");if(!b)return;const pk=b.querySelector(".dpk");if(pk&&e.target!==pk){try{pk.showPicker()}catch(x){pk.focus()}}});
document.addEventListener("input",e=>{const i=e.target.id,v=e.target.value,keep=()=>{const p=e.target.selectionStart;render();const n=$("#"+i);n&&(n.focus(),n.setSelectionRange(p,p))};
if(i==="mq"){mq=v;keep()}else if(i==="eq"){eq=v;keep()}else if(i==="mmq"){mmq=v;keep()}});
document.addEventListener("change",e=>{const i=e.target.id,v=e.target.value;
if(i==="mrel"){mrel=v;render()}else if(i==="msort"){msort=v;render()}else if(i==="ecat"){ecat=v;render()}else if(i==="ewhen"){ewhen=v;render()}else if(i==="hm"){hm=v;render()}else if(i==="tbr"){arg=v||null;render()}else if(i==="tjump"){tfocus=v||null;go("tree")}
else if(i==="mmy"){mmy=v;render()}else if(i==="mmc"){mmc=v;render()}else if(i==="xmo"){xf.mo=v;render()}else if(i==="xm"){xf.m=v;render()}else if(i==="xc"){xf.c=v;render()}
else if(i==="imp"){const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{const d=JSON.parse(t);if(!d.settings||!Array.isArray(d.members)||!Array.isArray(d.events)||!Array.isArray(d.expenses))throw 0;confirmDo("Replace all current data with this backup?",()=>{const im=d._images||{};delete d._images;Object.assign(IMG,im);Object.entries(im).forEach(([k,v])=>idbPut(k,v));S={...sample(),...d};chat=S.chat||(S.chat=[]);save();render();toast("Backup restored")})}catch(x){toast("Invalid backup file")}})}});
document.addEventListener("keydown",e=>{if(e.key!=="Enter")return;if(e.target.id==="cq"||e.target.id==="cwq")sendQ(e.target.value);else if(e.target.id==="dq")sendQ(e.target.value);else if(e.target.id==="gs")globalSearch(e.target.value)});
function globalSearch(q){q=q.toLowerCase().trim();if(!q)return;const m=S.members.find(x=>x.name.toLowerCase().includes(q));if(m)return go("profile",m.id);const ev=S.events.find(x=>x.title.toLowerCase().includes(q));if(ev){go("events");return evView(ev.id)}toast("No match found")}
{let w=innerWidth<=760,t;addEventListener("resize",()=>{clearTimeout(t);t=setTimeout(()=>{const n=innerWidth<=760;if(n!==w){w=n;if(page==="tree"&&tview==="explore")render()}},150)})}
document.getElementById("themeBtn").onclick=toggleTheme;applyTheme(getTheme());
$("#bell").onclick=()=>{const s=soon();dlg.innerHTML=`<h3>Reminders (next 7 days)</h3>${s.map(o=>`<div class="row">${o.t==="Birthday"?"🎂":"💍"} <div class="g">${esc(o.who)} — ${o.t}<div class="mut sm">${fd(nextDate(o.d))}</div></div><span class="mut dys">${o.days?o.days+" days":"Today"}</span></div>`).join("")||empty("Nothing coming up")}<div class="dact"><button class="btn o" id="cx3">Close</button></div>`;dlg.showModal();$("#cx3").onclick=closeDlg};
$("#pm").onclick=()=>{const m=S.members.find(x=>x.rel==="Self");m&&go("profile",m.id)};
load();S.chat=[];save();(function(){let ch=0;const c={};S.members.forEach(m=>{if(m.ph&&m.name==="(Name to add)"){const k=(m.father||"")+"|"+(m.mother||"");c[k]=(c[k]||0)+1;m.name="Child "+String.fromCharCode(64+c[k]);ch=1}});if(ch)save()})();chat=S.chat||(S.chat=[]);render();initCW();idbAll().then(o=>{Object.assign(IMG,o);render()});

;(function(){const a=document.querySelector("aside"),b=document.getElementById("sbt");if(!a||!b)return;const ap=()=>{const c=sbCol();a.classList.toggle("col",c);b.setAttribute("aria-label",c?"Expand sidebar":"Collapse sidebar");b.title=c?"Expand sidebar":"Collapse sidebar"};ap();b.addEventListener("click",()=>{try{localStorage.setItem("fc_sb",sbCol()?"0":"1")}catch(e){}ap()})})();

;(function(){const f=document.getElementById("fab"),w=document.getElementById("cw");if(!f)return;const rm=matchMedia("(prefers-reduced-motion:reduce)");
const tick=()=>{setTimeout(()=>{if(!rm.matches&&!document.hidden&&!(w&&w.classList.contains("open"))&&!document.querySelector("dialog[open]")){f.classList.remove("hop");void f.offsetWidth;f.classList.add("hop");setTimeout(()=>f.classList.remove("hop"),1100)}tick()},5000+Math.random()*5000)};tick()})();
