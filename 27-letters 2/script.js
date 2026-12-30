/* ========== EDIT YOUR CONTENT HERE ========== */
const SETTINGS = {
  devDate: "",        // testing only, e.g. "2027-01-10". MUST be "" before you share.
  catchUp: true,      // true = a missed day stays available
  greeting: "Dear ...", closing: "With love, ...", signature: ""
};
const CAFE = {
  name: "The Little Bloom Café",
  Drinks: ["Flat white", "Latte", "Cappuccino", "Hot chocolate", "Mint tea"],
  Milk: ["Full fat", "Oat", "Almond", "No milk"],
  "On the side": ["Croissant", "Date cake", "Cheesecake", "Fruit bowl"],
  Extras: ["Extra shot", "Vanilla", "Cinnamon", "Nothing extra"]
};
/* Any day may also have: greeting, closing, signature, message, photo ("assets/x.jpg"), notes.
   Use \n for a new line. In "choice", answer is the position of the right option (0 = first). */
const DAYS = [
{day:0, letterTitle:"Your first letter", letterBody:`WRITE YOUR LETTER HERE

(Explain: a little surprise each day until 27 January.)`, art:"letter"},
{day:1, letterTitle:"A little something to start", letterBody:`WRITE YOUR LETTER HERE`, giftName:"Home manicure and pedicure", giftDescription:"A little at-home pampering session.", art:"bottle",
 gameType:"choice", game:{q:"I have hands but cannot clap. What am I?", options:["A clock","A glove","A mug"], answer:0, hint:"Tick, tock."}},
{day:2, letterTitle:"Soft things", letterBody:`WRITE YOUR LETTER HERE`, giftName:"A new pyjama set", art:"shirt",
 gameType:"scramble", game:{q:"Something you do in pyjamas", answer:"SNUGGLE", hint:"Starts with S"}},
{day:3, letterTitle:"Stay in bed", letterBody:`WRITE YOUR LETTER HERE`, giftName:"Breakfast, served by the kids", giftDescription:"Your favourite breakfast. No cooking, cleaning or organising for you.", art:"cup",
 gameType:"memory", game:{q:"Lay the breakfast table: find the pairs", items:["cup","cake","flower","heart"]}},
{day:4, letterTitle:"Your usual?", letterBody:`WRITE YOUR LETTER HERE`, giftName:"BOON Coffee voucher", giftDescription:"A voucher for your favourite café, BOON Coffee.", art:"cup",
 gameType:"find", game:{q:"One heart is hiding among the cups", crowd:"cup", target:"heart"}},
{day:5, letterTitle:"Lights down", letterBody:`WRITE YOUR LETTER HERE`, giftName:"Family movie night", giftDescription:"You choose the film, snacks and seats. Everything is organised for you.", art:"film",
 choose:["Popcorn","Chips","Peanuts","Maltesers","All of the above"],
 gameType:"choice", game:{q:"Guess the film night: 🎬 🍿 🛋️ 👨‍👩‍👧", options:["A family movie night","A dentist visit","A school run"], answer:0, hint:"Get comfy."}},
{day:6, letterTitle:"Pages of us", letterBody:`WRITE YOUR LETTER HERE`, giftName:"A homemade scrapbook", giftDescription:"Photographs, memories and little personal notes.", art:"book",
 gameType:"jigsaw", game:{q:"Piece the flower together: tap two tiles to swap", art:"flower"}},
{day:7, letterTitle:"In bloom", letterBody:`WRITE YOUR LETTER HERE`, giftName:"Flowers", art:"flower",
 gameType:"match", game:{q:"Match each pair", pairs:[["Rose","Thorns"],["Sunflower","Seeds"],["Lavender","Calm"],["Jasmine","Evenings"]]}},
{day:8, letterTitle:"In their own words", letterBody:`WRITE YOUR LETTER HERE`, giftName:"Letters from the family", giftDescription:"Handwritten letters from different family members.", art:"letter",
 gameType:"scramble", game:{q:"Put the message in order", answer:"YOU ARE SO VERY LOVED", hint:"It begins with YOU"}},
{day:9, letterTitle:"Round two", letterBody:`WRITE YOUR LETTER HERE`, giftName:"A new pyjama set", art:"shirt",
 gameType:"memory", game:{q:"Bedtime pairs", items:["shirt","candle","book","heart"]}},
{day:10, letterTitle:"Now open: your café", letterBody:`WRITE YOUR LETTER HERE`, giftName:"The homemade café", giftDescription:"Your order, made at home.", art:"cup", gameType:"menu"},
{day:11, letterTitle:"On your wrist", letterBody:`WRITE YOUR LETTER HERE`, giftName:"An Apple Watch strap", art:"watch",
 gameType:"choice", game:{q:"What comes next? ☕ 🌸 ☕ 🌸 ☕ …", options:["☕","🌸","🎂"], answer:1, hint:"They take turns."}},
{day:12, letterTitle:"Dinner is served", letterBody:`WRITE YOUR LETTER HERE`, giftName:"A proper dinner at home", giftDescription:"A decorated table, prepared and served by the family.\n\nThe menu\nChicken tagine\nLentil soup\nFatteh salad", art:"plate",
 gameType:"find", game:{q:"Find the missing candle among the flowers", crowd:"flower", target:"candle"}},
{day:13, letterTitle:"A little sparkle", letterBody:`WRITE YOUR LETTER HERE`, giftName:"Cute earrings", art:"gem",
 gameType:"jigsaw", game:{q:"Rebuild the gem", art:"gem"}},
{day:14, letterTitle:"Untangled", letterBody:`WRITE YOUR LETTER HERE`, giftName:"A necklace organiser", art:"gem",
 gameType:"match", game:{q:"What goes where?", pairs:[["Necklace","Neck"],["Ring","Finger"],["Watch","Wrist"],["Earring","Ear"]]}},
{day:15, letterTitle:"After school", letterBody:`WRITE YOUR LETTER HERE`, giftName:"Namelaka cake shop", giftDescription:"A visit to Namelaka after the children's school day.", art:"cake",
 gameType:"choice", game:{q:"Which drink is espresso with steamed milk and little foam?", options:["Flat white","Americano","Cold brew"], answer:0, hint:"It isn't round."}},
{day:16, letterTitle:"Everything in its place", letterBody:`WRITE YOUR LETTER HERE`, giftName:"A fully organised jewellery cabinet", giftDescription:"The children organise it for you.", art:"gem",
 gameType:"scramble", game:{q:"How your cabinet will look", answer:"SPARKLING", hint:"It catches the light"}},
{day:17, letterTitle:"Something sweet", letterBody:`WRITE YOUR LETTER HERE`, giftName:"A little sweet something", giftDescription:"A box of your favourite chocolates, sweets and treats.", art:"heart",
 gameType:"memory", game:{q:"Sweet pairs", items:["cake","heart","cup","gem","flower"]}},
{day:18, letterTitle:"Something for you", letterBody:`WRITE YOUR LETTER HERE`, giftName:"Something for her", giftDescription:"A beautiful journal, notebook or stationery set.", art:"book",
 gameType:"choice", game:{q:"The more you take, the more you leave behind. What are they?", options:["Footsteps","Biscuits","Photos"], answer:0, hint:"Think of walking."}},
{day:19, letterTitle:"A finishing touch", letterBody:`WRITE YOUR LETTER HERE`, giftName:"A little accessory", giftDescription:"A pretty scarf, hair accessory or another small everyday piece.", art:"bow",
 gameType:"find", game:{q:"Spot the one that is different", crowd:"heart", target:"bow"}},
{day:20, letterTitle:"A little atmosphere", letterBody:`WRITE YOUR LETTER HERE`, giftName:"A scented candle or home fragrance", art:"candle",
 gameType:"match", game:{q:"Match the scent to its source", pairs:[["Vanilla","Pod"],["Coffee","Bean"],["Rose","Petal"],["Cinnamon","Bark"]]}},
{day:21, letterTitle:"Remember this?", letterBody:`WRITE YOUR LETTER HERE`, giftName:"A favourite memory", giftDescription:"A framed photograph of a very special family memory.", art:"frame",
 gameType:"jigsaw", game:{q:"Put the picture back together", art:"frame"}},
{day:22, letterTitle:"Tea time", letterBody:`WRITE YOUR LETTER HERE`, giftName:"Tea in the garden", art:"cup",
 gameType:"choice", game:{q:"Where are we going? 🫖 🌿 🌞", options:["Tea in the garden","A swim","The cinema"], answer:0, hint:"Bring a cup."}},
{day:23, letterTitle:"Get cosy", letterBody:`WRITE YOUR LETTER HERE`, giftName:"A cosy blanket", art:"blanket",
 gameType:"scramble", game:{q:"What you wrap yourself in", answer:"BLANKET", hint:"Starts with B"}},
{day:24, letterTitle:"A study break", letterBody:`WRITE YOUR LETTER HERE`, giftName:"A little treat", giftDescription:"A small coffee or dessert treat.", art:"cake",
 gameType:"memory", game:{q:"A quick little break", items:["cup","cake","heart"]}},
{day:25, letterTitle:"A little luxury", letterBody:`WRITE YOUR LETTER HERE`, giftName:"A little luxury", giftDescription:"A perfume, body mist or favourite beauty product.", art:"bottle",
 gameType:"find", game:{q:"Find the little bottle", crowd:"flower", target:"bottle"}},
{day:26, letterTitle:"The eve of 27", letterBody:`WRITE YOUR LETTER HERE`, giftName:"Something for tomorrow", giftDescription:"A special birthday-eve present to wear.", art:"shirt", countdown:true,
 gameType:"choice", game:{q:"I go up but never come down. What am I?", options:["Your age","A balloon","The sun"], answer:0, hint:"Tomorrow it changes."}},
{day:27, letterTitle:"Happy birthday", letterBody:`WRITE YOUR LETTER HERE`, giftName:"A trip to your favourite coffeehouse", art:"cup",
 gameType:"jigsaw", game:{q:"One last puzzle: your birthday cake", art:"cake"}}
];
/* ========== END OF EDITABLE CONTENT ========== */

const P={cup:"M20 35h50v25c0 35-50 35-50 0zM70 42c25-4 20 28-4 24M35 25q-8-9 0-17M53 25q-8-9 0-17",flower:"M50 50C20 45 25 10 50 30C75 10 80 45 50 50C85 55 70 90 50 62C30 90 15 55 50 50M50 66v30M50 86q22 0 26-16",heart:"M50 85C5 55 10 18 33 18q13 0 17 14q4-14 17-14c23 0 28 37-17 67z",letter:"M10 25h80v55H10zM10 25l40 32 40-32",bottle:"M35 40h30v50H35zM43 40V22h14v18M40 12h20v10H40z",shirt:"M32 15l-24 18 12 18 10-6v42h40V45l10 6 12-18-24-18q-18 16-36 0z",film:"M12 35h76v50H12zM12 35l8-20 76 6-8 14M35 17l6 18M62 19l6 16",book:"M50 25q-18-14-40-5v60q22-9 40 5q18-14 40-5V20q-22-9-40 5v60",watch:"M50 28a22 22 0 1 0 .1 0M38 31l4-23h16l4 23M38 69l4 23h16l4-23M50 38v12h9",plate:"M50 12a38 38 0 1 0 .1 0M50 28a22 22 0 1 0 .1 0",gem:"M28 20h44l18 22-40 45-40-45zM10 42h80M28 20l22 67 22-67",cake:"M15 55h70v35H15zM15 66q12 14 23 0q12 14 24 0q12 14 23 0M50 55V32M50 30q-10-9 0-20q10 11 0 20",bow:"M50 45L12 22v46zM50 45l38-23v46zM44 50l-16 38M56 50l16 38",candle:"M30 45h40v45H30zM50 45V34M50 34q-14-12 0-28q14 16 0 28",frame:"M10 15h80v70H10zM20 75l22-30 15 20 9-11 14 21zM68 28a7 7 0 1 0 .1 0",blanket:"M15 20h70v60q-9 14-18 0q-8 14-17 0q-9 14-18 0q-8 14-17 0zM15 40h70M15 58h70M38 20v60M62 20v60"};
const $=s=>document.querySelector(s), ic=n=>`<svg class="ic" viewBox="0 0 100 100" aria-hidden="true"><path d="${P[n]||P.letter}"/></svg>`;
const shuffle=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let S={opened:[],received:[],notes:{},choice:{}};
try{S={...S,...JSON.parse(localStorage.getItem("letters27"))}}catch(e){}
const save=()=>{try{localStorage.setItem("letters27",JSON.stringify(S))}catch(e){}};
const now=()=>SETTINGS.devDate?new Date(SETTINGS.devDate+"T12:00"):new Date();
const dateOf=n=>new Date(2026,11,31+n);
const today=()=>{const d=now();return Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-dateOf(0))/864e5)};
const fmt=n=>dateOf(n).toLocaleDateString("en-GB",{day:"numeric",month:"long"});
const status=n=>n>today()?"locked":S.opened.includes(n)?"opened":(n===today()||SETTINGS.catchUp)?"today":"locked";
function toast(t){const e=$("#toast");e.textContent=t;e.className="show";clearTimeout(toast.t);toast.t=setTimeout(()=>e.className="",2600)}
function confetti(){for(let i=0;i<40;i++){const b=document.createElement("i");b.className="bit";b.style.cssText=`left:${Math.random()*100}vw;background:var(--${["pink","sage","butter","blue"][i%4]});animation-delay:${Math.random()*.7}s`;document.body.append(b);setTimeout(()=>b.remove(),3600)}}

let tab="Letters",seen=today();
const TABS={Letters:"letter","Little moments":"heart","The journal":"book",About:"cup"};
function countdown(){const ms=new Date(2027,0,27)-now();if(ms<=0)return"<h2>Happy 27th birthday!</h2>";
return`<div class="count">${[[ms/864e5,"days"],[ms/36e5%24,"hours"],[ms/6e4%60,"minutes"]].map(([v,l])=>`<div>${v|0}<small>${l}</small></div>`).join("")}</div>`}
function render(){
 $("#nav").innerHTML=Object.entries(TABS).map(([t,i])=>`<button class="${t===tab?"on":""}" data-t="${t}">${ic(i)}${t}</button>`).join("");
 $("#nav").querySelectorAll("button").forEach(b=>b.onclick=()=>{tab=b.dataset.t;render();scrollTo(0,0)});
 const open=DAYS.filter(d=>status(d.day)==="opened");let h;
 if(tab==="Letters"){h=`<p class="mono">A little something for you</p><h1>27<br>Letters</h1><p>27 little days. 27 little surprises. One very special birthday.</p><div id="count">${countdown()}</div><div class="hero">${ic("cup")}</div><div class="letters">${DAYS.map(d=>{const s=status(d.day);return`<button class="env ${s}" data-d="${d.day}" style="animation-delay:${d.day*25}ms"><i>${s==="locked"?"🔒":s==="opened"?"✓":"✦"}</i><b>${d.day}</b><span>${fmt(d.day)}</span>${s==="locked"?"Sealed for now":d.letterTitle}</button>`}).join("")}</div>`}
 else if(tab==="Little moments"){h=`<h2>Little moments</h2>${open.filter(d=>d.giftName).map(d=>`<div class="paper">${ic(d.art)} <b>${d.giftName}</b>\n${fmt(d.day)}${S.choice[d.day]?"\n"+S.choice[d.day]:""}\n<button data-r="${d.day}">${S.received.includes(d.day)?"Received ✓":"Mark as received"}</button></div><br>`).join("")||"<p>Open a letter and its surprise will be kept here.</p>"}`}
 else if(tab==="The journal"){h=`<h2>The journal</h2>${open.map(d=>`<h3>${fmt(d.day)}: ${d.letterTitle}</h3><textarea data-n="${d.day}" placeholder="How did today feel?"></textarea>`).join("")||"<p>Your pages appear as you open letters.</p>"}`}
 else h=`<h2>About</h2><div class="paper">27 little letters, one for each day until a very special birthday.\n\nRead the letter, play a little game, then find your surprise. Opened letters are yours to revisit.</div>${SETTINGS.devDate?`<p>Testing date: ${SETTINGS.devDate}</p><button id="reset">Reset progress</button>`:""}`;
 const p=$("#page");p.innerHTML=h;
 p.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>openLetter(+b.dataset.d));
 p.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{const n=+b.dataset.r;S.received=S.received.includes(n)?S.received.filter(x=>x!==n):[...S.received,n];save();render()});
 p.querySelectorAll("[data-n]").forEach(t=>{t.value=S.notes[t.dataset.n]||"";t.oninput=()=>{S.notes[t.dataset.n]=t.value;save()}});
 const r=$("#reset");if(r)r.onclick=()=>{S={opened:[],received:[],notes:{},choice:{}};save();render();toast("Progress cleared")};
}
function stage(html){const s=$("#stage");s.hidden=false;s.innerHTML=`<div class="wrap"><button id="close">Close</button>${html}</div>`;s.scrollTop=0;$("#close").onclick=()=>{s.hidden=true;s.innerHTML="";render()};return s}
function openLetter(n){
 const d=DAYS[n];
 if(status(n)==="locked")return toast(n>today()?`No peeking! This one opens on ${fmt(n)}.`:"This day has passed.");
 stage(`<button class="big" aria-label="Open envelope"><span class="slip"></span><span class="front"></span><span class="flap"></span><span class="seal">${n}</span></button><p class="mono">Tap to open</p>`);
 $(".big").onclick=e=>{const b=e.currentTarget;b.onclick=null;b.classList.add("open");setTimeout(()=>b.isConnected&&read(d),1400)};
}
function read(d){
 stage(`<div class="paper"><span class="mono">${fmt(d.day)}</span><h2>${d.letterTitle}</h2>${d.greeting||SETTINGS.greeting}\n\n${d.letterBody}\n\n${d.closing||SETTINGS.closing}\n${d.signature||SETTINGS.signature}</div><button class="main" id="go">${d.day?"Let's see what's inside":"Keep this letter"}</button>`);
 $("#go").onclick=()=>{if(!d.day){mark(0);confetti();$("#close").click()}else if(status(d.day)==="opened")reveal(d);else play(d)};
}
const mark=n=>{if(n<=today()&&!S.opened.includes(n)){S.opened.push(n);save()}};
function play(d){
 const g=d.game;
 if(d.gameType==="menu")return cafe(d);
 stage(`<h2>${g.q}</h2><div id="g"></div><p id="f" class="mono"></p>${g.hint?'<button id="h">A hint</button>':""}`);
 const box=$("#g"),say=t=>$("#f").textContent=t;
 if(g.hint)$("#h").onclick=()=>say(g.hint);
 const no=el=>{say("Not quite! Have another little think.");el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake")};
 const win=()=>{say("Well done! You've unlocked today's surprise!");box.style.pointerEvents="none";confetti();setTimeout(()=>box.isConnected&&reveal(d),1600)};
 const btn=(html,fn,parent=box)=>{const b=document.createElement("button");b.innerHTML=html;b.onclick=()=>fn(b);parent.append(b);return b};
 const row=()=>{const r=document.createElement("div");r.className="pick";box.append(r);return r};
 const grid=c=>{box.className="grid";box.style.gridTemplateColumns=`repeat(${c},1fr)`};
 ({
 choice(){const r=row();g.options.forEach((o,i)=>btn(o,b=>{if(i===g.answer){b.className="ok";win()}else no(b)},r))},
 scramble(){const words=g.answer.includes(" "),want=words?g.answer.split(" "):[...g.answer],out=row(),bank=row();let got=[];
  let mix=shuffle(want);if(mix.join()===want.join())mix.reverse();
  const tiles=mix.map(t=>btn(t,b=>{b.disabled=true;got.push(t);out.textContent=got.join(words?" ":"");if(got.length===want.length){if(got.join()===want.join())win();else{no(out);setTimeout(clear,700)}}},bank));
  const clear=()=>{got=[];out.textContent="";tiles.forEach(b=>b.disabled=false)};btn("Start again",clear,row())},
 memory(){grid(3+(g.items.length>3));let first,busy,left=g.items.length;
  shuffle([...g.items,...g.items]).forEach(n=>btn("?",b=>{if(busy||b===first?.b||b.className)return;b.innerHTML=ic(n);if(!first){first={b,n};return}
   if(first.n===n){b.className=first.b.className="ok";first=null;if(!--left)win()}else{busy=true;const a=first.b;first=null;setTimeout(()=>{a.textContent=b.textContent="?";busy=false},800)}}))},
 find(){grid(5);const t=Math.random()*25|0;for(let i=0;i<25;i++)btn(ic(i===t?g.target:g.crowd),b=>i===t?(b.className="ok",win()):no(b))},
 match(){grid(2);box.querySelectorAll("*");let sel,left=g.pairs.length;const L=shuffle(g.pairs.map((p,i)=>[p[0],i,0])),R=shuffle(g.pairs.map((p,i)=>[p[1],i,1]));
  L.flatMap((l,i)=>[l,R[i]]).forEach(([t,k,side])=>{const b=btn(t,()=>{if(b.classList.contains("ok"))return;if(!sel||sel.side===side){sel?.b.classList.remove("on");sel={b,k,side};b.classList.add("on");return}
   sel.b.classList.remove("on");if(sel.k===k){b.classList.add("ok");sel.b.classList.add("ok");if(!--left)win()}else no(b);sel=null});b.style.aspectRatio="auto"})},
 jigsaw(){grid(3);box.style.gap="0";let order=shuffle([0,1,2,3,4,5,6,7,8]),sel=null;
  const url=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 100 100'><path d='${P[g.art]}' fill='#E94F91' stroke='#354F3D' stroke-width='4'/></svg>`)}")`;
  const draw=()=>{box.innerHTML="";order.forEach((p,i)=>{const b=btn("",()=>{if(sel===null){sel=i;b.classList.add("on");return}[order[sel],order[i]]=[order[i],order[sel]];sel=null;draw();if(order.every((v,j)=>v===j))win()});b.className="tile";b.setAttribute("aria-label","Tile "+(p+1));b.style.backgroundImage=url;b.style.backgroundPosition=`${p%3*50}% ${(p/3|0)*50}%`})};draw()}
 })[d.gameType]();
}
function cafe(d){
 const parts=Object.keys(CAFE).filter(k=>k!=="name"),order={};
 stage(`<div class="menu"><div style="font-size:60px">${ic("cup")}</div><h2>${CAFE.name}</h2>${parts.map(k=>`<h3>${k}</h3><div class="pick">${CAFE[k].map(v=>`<button data-k="${k}">${v}</button>`).join("")}</div>`).join("")}</div><button class="main" id="order">Place my order</button>`);
 const all=document.querySelectorAll("[data-k]");
 all.forEach(b=>b.onclick=()=>{all.forEach(x=>x.dataset.k===b.dataset.k&&x.classList.remove("on"));b.classList.add("on");order[b.dataset.k]=b.textContent});
 $("#order").onclick=()=>{if(!order.Drinks||!order["On the side"])return toast("Choose a drink and something on the side.");
  S.choice[d.day]=Object.values(order).join(", ");save();confetti();
  stage(`<h2>Your order has been placed!</h2><div class="paper">${S.choice[d.day]}</div><button class="main" id="go">Open my surprise</button>`);$("#go").onclick=()=>reveal(d)};
}
function reveal(d){
 if(d.day>today())return;
 const show=()=>{mark(d.day);stage(`<div class="gift"><div class="lid"></div></div><div class="art">${ic(d.art)}</div><div class="late"><p class="mono">Your little surprise</p><h2>${d.giftName}</h2><p style="white-space:pre-line">${d.giftDescription||""}</p><p>${d.message||""}</p>${d.photo?`<img class="photo" src="${d.photo}" alt="${d.giftName}">`:""}${d.choose?`<h3>Pick your snacks</h3><div class="pick">${d.choose.map(c=>`<button class="${S.choice[d.day]===c?"on":""}">${c}</button>`).join("")}</div>`:""}</div>`);
  setTimeout(confetti,1700);
  document.querySelectorAll(".late .pick button").forEach(b=>b.onclick=()=>{S.choice[d.day]=b.textContent;save();b.parentNode.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b))})};
 if(!d.countdown||S.opened.includes(d.day))return show();
 let c=3;stage(`<h1 id="c">3</h1><p>One more sleep...</p>`);
 const t=setInterval(()=>{const e=$("#c");if(!e)return clearInterval(t);if(--c)e.textContent=c;else{clearInterval(t);show()}},1000);
}
function tick(){if(today()!==seen){seen=today();if($("#stage").hidden)render()}const c=$("#count");if(c)c.innerHTML=countdown()}
setInterval(tick,20000);document.addEventListener("visibilitychange",tick);
render();
if("serviceWorker" in navigator)navigator.serviceWorker.register("service-worker.js");
