(() => {
"use strict";

/* ===== SETTINGS ===== */
const NAME = "Vasundhara";
const YEAR = 2026;

/* ===== THE MONTH ===== [title, icon, kind, praise, extra] */
const DAYS = [
 ["Your month begins","🎀","note","December is lucky to have you in it. This whole month is yours: one little surprise every day, made to remind you how wonderful you are."],
 ["A fortune for you","🥠","fortune","You carry good luck around with you, and it rubs off on people.","Something you have been quietly hoping for is closer than it looks."],
 ["Pop the balloons","🎈","balloons","Every one of those words is true.",["You","are","so","very","loved","!"]],
 ["Secret scratch card","🎟️","scratch","Scratch gently. Something shiny is underneath.","Your smile has a way of making an ordinary day feel like a good one."],
 ["Jar of reasons","🫙","jar","There are far more reasons than fit in one jar.",["You notice the little things.","Your laugh is a gift to a room.","You keep going, even on slow days.","You make people feel welcome.","Your kindness is real.","You are braver than you give yourself credit for.","You are simply good to have around."]],
 ["Light the stars","✨","stars","You shine like this even on days when you can't see it."],
 ["Catch the hearts","💗","hearts","Look at that. Love really does come your way."],
 ["Spin for a treat","🎡","wheel","One week in, and you deserve something nice. Spin it.",["Your favourite drink, made slowly","A song you love, played loud","A guilt-free nap","Something sweet, no reason needed","A walk under the open sky","An hour of doing exactly what you like"]],
 ["A little melody","🎵","music","Some people are like a favourite tune. You feel better for having them around."],
 ["Take a soft breath","🌬️","breathe","You do not have to earn rest. Breathe with the circle for a moment."],
 ["Official award","🏆","award","The judges did not need long.","Most Radiant Human of the Season"],
 ["How well do you know you?","💡","quiz","There was never a wrong answer about how great you are.",[["Who deserves good things this month?",["You","Also you","Definitely you"]],["How much have you grown this year?",["A lot","More than I notice","Both"]],["What should you be to yourself today?",["Kind","Gentle","Proud"]]]],
 ["Make a wish","🏮","wish","Write it down, then let it float up. Wishes like being taken seriously."],
 ["Halfway-there flowers","💐","note","Two weeks of surprises, and you are still the best part of all of them. Go back up and arrange yourself a fresh bouquet in a new colour. You deserve new flowers."],
 ["Another fortune","🥠","fortune","The cookie has been thinking about you.","The effort nobody saw is about to pay you back."],
 ["Permission slip","📜","award","Signed, sealed and completely valid.","Permission to say no, rest, and enjoy yourself without explaining"],
 ["Balloon message","🎈","balloons","Keep that one in your pocket.",["Your","dreams","are","worth","chasing","🌟"]],
 ["Scratch and smile","🎟️","scratch","A reminder hiding in plain sight.","You have already survived every hard day you thought you couldn't."],
 ["Compliment jar, refilled","🫙","jar","Take as many as you like.",["Your presence is calming.","You have lovely taste.","You are wiser than you think.","You make effort look graceful.","Your heart is in the right place.","You are fun to talk to.","The world is warmer with you in it."]],
 ["Your own constellation","🌌","stars","Name it after yourself. It has earned it."],
 ["Heart rain","💞","hearts","Basket full. So is your fan club."],
 ["Treat wheel, round two","🎡","wheel","Fate would like to spoil you again.",["A cosy movie evening","Hot chocolate with extra everything","Call someone who makes you laugh","Wear the outfit you love most","Buy yourself a flower","Ten minutes of dancing badly"]],
 ["The things you forget","💌","note","You forget how far you have come. You forget how many times your being there made someone's day lighter. You forget that you are allowed to be proud. So here it is in writing: be proud."],
 ["Cosy evening","🕯️","music","Dim the lights, press play, and let the evening be slow."],
 ["Gift of the day","🎁","fortune","Unwrap this one carefully.","Joy is going to find you in a small, unexpected place."],
 ["Trophy shelf","🥇","award","A second award. People are starting to talk.","Lifetime Achievement in Being a Lovely Person"],
 ["Gentle reset","🫧","breathe","The year has been long. Let your shoulders drop."],
 ["Wish for next year","🌠","wish","What would you love the new year to bring you?"],
 ["Quiz of cheer","💡","quiz","Full marks, as expected.",[["What carries into the new year with you?",["Courage","Joy","All of it"]],["Who is cheering for you?",["More people than I think","Whoever made this page","Both"]],["What do you owe yourself?",["Patience","Celebration","Love"]]]],
 ["Almost new year","🎈","balloons","One more sleep until the finale.",["The","best","is","still","to","come"]],
 ["The grand finale","🎆","finale","Thirty-one days, and not one of them was enough to say how special you are. May your new year be bright, brave, funny, restful and full of people who adore you. Happy new year, Vasundhara."]
];
const CAKE = ["A birthday month cake","🎂","cake","Happy birthday month! Make a wish. You can have this cake as many times as you like, because one day of celebrating you is not enough."];

/* a cute visitor and a letter for each day: [animal, name, letter] */
const VISITORS = [
 ["🐰","Bunny","Hello, you. I hopped all the way here to say December already feels brighter."],
 ["🐻","Bear","I saved you the biggest, warmest hug. Take it whenever you need it."],
 ["🐱","Kitten","I don't like many people, but I would absolutely sit in your lap."],
 ["🐶","Puppy","You're here! You're here! This is the best part of my whole day."],
 ["🐼","Panda","Go slowly today. You are lovely at every speed."],
 ["🐥","Chick","Tiny reminder from a tiny friend: you matter a very big amount."],
 ["🐧","Penguin","I picked the prettiest pebble I could find, and it's for you."],
 ["🦊","Fox","I'm clever, so trust me on this: you are rather wonderful."],
 ["🐨","Koala","Hold on to the soft moments today. You deserve a lot of them."],
 ["🦦","Otter","Let me hold your hand so your good mood doesn't float away."],
 ["🐹","Hamster","I stuffed my cheeks with compliments and they are all yours."],
 ["🐢","Turtle","Small steps still count. I'm very proud of yours."],
 ["🦉","Owl","A wise thought: the kindness you give others belongs to you too."],
 ["🦄","Unicorn","People say rare things don't exist. Then there's you."],
 ["🐝","Bee","Buzzing by to say you're sweeter than anything in my hive."],
 ["🦋","Butterfly","Look how much you've changed and grown, and how beautifully."],
 ["🐸","Frog","I made a very happy little leap when I saw you."],
 ["🦔","Hedgehog","Even on prickly days, you are completely loveable."],
 ["🐳","Whale","I have a very large heart and there's a big room in it for you."],
 ["🦌","Deer","Be gentle with yourself today, the way you are with others."],
 ["🐿️","Squirrel","I'm storing up your smiles for the cold days."],
 ["🐑","Lamb","Wrap yourself in something cosy. You've earned the comfort."],
 ["🦢","Swan","Grace is not being perfect. It's being you, and carrying on."],
 ["🐇","Snow bunny","I followed the twinkly lights and they led straight to you."],
 ["⛄","Snowman","I'm made of snow and you still managed to melt me."],
 ["🦭","Seal","Clap clap clap. That's for everything you managed this year."],
 ["🐦","Robin","I sang your name this morning and the whole garden perked up."],
 ["🐞","Ladybird","I'm landing here to leave you a little extra luck."],
 ["🐘","Elephant","I never forget, and I won't forget how special you are."],
 ["🦩","Flamingo","Stand tall, wear the bright thing, enjoy being looked at."],
 ["🧸","Teddy","We all came to say it together: you are so very cherished."]
];

const PRAISE = ["You are doing better than you think.","Your kindness leaves a mark.","You make ordinary moments brighter.","You are allowed to take up space.","Someone smiled today just remembering you.","Your effort counts, even the quiet kind.","You are lovely exactly as you are.","Good things look great on you.","You have a rare and warm kind of energy.","The way you care is a strength.","You are somebody's favourite notification.","You can do hard things, and you have.","Your ideas deserve to be heard.","You are a whole garden, still blooming.","Today is better with you in it."];
const BLOOMS = ["🌸","🌷","🌼","🌹","🌻","🌺","💐"];

/* ===== helpers ===== */
const $ = s => document.querySelector(s);
function el(tag, props = {}, ...kids){
  const n = document.createElement(tag);
  for (const [k,v] of Object.entries(props)) k === "style" ? n.style.cssText = v : n[k] = v;
  n.append(...kids); return n;
}
const btn = (text, onclick, cls = "") => el("button", {type:"button", textContent:text, onclick, className:cls});
const say = text => el("p", {className:"say", textContent:text});
function load(k, d){ try { return JSON.parse(localStorage.getItem("bday-" + k)) ?? d } catch { return d } }
function save(k, v){ try { localStorage.setItem("bday-" + k, JSON.stringify(v)) } catch {} }
let opened = load("opened", []);
const timers = new Set();
const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn() }, ms); timers.add(t); return t };

const preview = Number(new URLSearchParams(location.search).get("preview")) || 0;
function unlockedUpTo(){
  if (preview) return Math.min(31, preview);
  const now = new Date();
  if (now >= new Date(YEAR + 1, 0, 1)) return 31;
  if (now < new Date(YEAR, 11, 1)) return 0;
  return now.getDate();
}
const entry = d => DAYS[d - 1];

/* ===== confetti ===== */
const fx = el("canvas", {id:"fx"}); fx.setAttribute("aria-hidden","true");
let bits = [], running = false;
function confetti(host){
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  /* an open dialog sits in the top layer, so the canvas has to live inside it */
  (host || ($("#sheet").open ? $("#sheet") : document.body)).append(fx);
  fx.width = innerWidth; fx.height = innerHeight;
  for (let i = 0; i < 130; i++) bits.push({x:innerWidth/2, y:innerHeight*.45, vx:(Math.random()-.5)*13, vy:-Math.random()*13-2, a:Math.random()*6, s:5+Math.random()*7, c:`hsl(${Math.random()*360} 85% 68%)`});
  if (!running) { running = true; requestAnimationFrame(rain) }
}
function rain(){
  const g = fx.getContext("2d"); g.clearRect(0,0,fx.width,fx.height);
  bits = bits.filter(b => b.y < fx.height + 20);
  for (const b of bits){ b.vy += .28; b.vx *= .985; b.vy = Math.min(b.vy,6); b.x += b.vx; b.y += b.vy; b.a += .12;
    g.save(); g.translate(b.x,b.y); g.rotate(b.a); g.fillStyle = b.c; g.fillRect(-b.s/2,-b.s/4,b.s,b.s/2); g.restore() }
  if (bits.length) requestAnimationFrame(rain); else { running = false; fx.remove() }
}

/* ===== sound: an original little arpeggio, plus the traditional birthday tune ===== */
let audio;
function play(notes, step){
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  audio?.close(); audio = new A();
  notes.forEach((f,i) => {
    const o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime + i*step;
    o.type = "triangle"; o.frequency.value = f;
    v.gain.setValueAtTime(0,t); v.gain.linearRampToValueAtTime(.18,t+.03); v.gain.exponentialRampToValueAtTime(.001,t+step*1.8);
    o.connect(v).connect(audio.destination); o.start(t); o.stop(t+step*2);
  });
}
const LULLABY = [523,659,784,1047,784,659,587,740,880,1175,880,740,523,659,784,988,1047];
const BIRTHDAY_TUNE = [392,392,440,392,523,494,392,392,440,392,587,523,392,392,784,659,523,494,440,698,698,659,523,587,523];

/* ===== surprise kinds: each fills `box`; call done() when the reveal happens ===== */
const KINDS = {
  note(box, e, done){ done() },
  finale(box, e, done){ box.append(el("div",{className:"emoji",textContent:"🎆"}), btn("More fireworks", () => confetti(), "big")); done() },
  fortune(box, e, done){
    const b = btn("🥠", () => { b.replaceWith(el("div",{className:"paper",textContent:e[4]})); done() }, "emoji");
    b.setAttribute("aria-label","Crack the cookie"); box.append(b, el("p",{textContent:"Tap to open."}));
  },
  balloons(box, e, done){
    let left = e[4].length; const row = el("div",{className:"row"}), words = el("div",{className:"paper",textContent:"…"}), got = [];
    e[4].forEach((w,i) => { const b = btn("🎈", () => { got[i] = w; b.textContent = "💥"; b.disabled = true; words.textContent = [...e[4].keys()].map(j => got[j] ?? "___").join(" "); if (!--left) done() }, "emoji");
      b.style.filter = `hue-rotate(${i*57}deg)`; b.setAttribute("aria-label","Pop balloon " + (i+1)); row.append(b) });
    box.append(row, words);
  },
  scratch(box, e, done){
    const c = el("canvas"), wrap = el("div",{className:"scratch"}, el("div",{className:"paper",textContent:e[4]}), c);
    let ready = false, down = false, moves = 0, finished = false;
    const finish = () => { if (finished) return; finished = true; c.remove(); done() };
    box.append(wrap, btn("Reveal it for me", finish));
    requestAnimationFrame(() => { c.width = wrap.clientWidth; c.height = wrap.clientHeight; const g = c.getContext("2d");
      const gr = g.createLinearGradient(0,0,c.width,c.height); gr.addColorStop(0,"#d9b56a"); gr.addColorStop(.5,"#fff0c2"); gr.addColorStop(1,"#b58a3c");
      g.fillStyle = gr; g.fillRect(0,0,c.width,c.height); g.fillStyle = "#5c4216"; g.font = "600 18px Karla,sans-serif"; g.textAlign = "center"; g.fillText("Scratch here",c.width/2,c.height/2); ready = true });
    const rub = ev => { if (!ready || !down || finished) return; const r = c.getBoundingClientRect(), g = c.getContext("2d");
      g.globalCompositeOperation = "destination-out"; g.beginPath(); g.arc(ev.clientX-r.left, ev.clientY-r.top, 24, 0, 7); g.fill(); if (++moves > 45) finish() };
    c.onpointerdown = ev => { down = true; c.setPointerCapture(ev.pointerId); rub(ev) }; c.onpointermove = rub; c.onpointerup = () => down = false;
  },
  jar(box, e, done){
    let i = 0; const out = el("div",{className:"paper",textContent:"Tap the jar."});
    const b = btn("🫙", () => { out.textContent = e[4][i++ % e[4].length]; if (i === 3) done() }, "emoji"); b.setAttribute("aria-label","Take a note from the jar");
    box.append(b, out, el("p",{textContent:"Take at least three."}));
  },
  stars(box, e, done){
    const sky = el("div",{className:"sky"}); let left = 8;
    [[6,55],[17,22],[31,40],[44,12],[55,48],[68,25],[80,58],[48,72]].forEach(([x,y],i) => { const s = btn("⭐", () => { if (s.classList.contains("lit")) return; s.classList.add("lit"); if (!--left) done() });
      s.style.cssText = `left:${x}%;top:${y}%`; s.setAttribute("aria-label","Light star " + (i+1)); sky.append(s) });
    box.append(sky, el("p",{textContent:"Light all eight."}));
  },
  hearts(box, e, done){
    const field = el("div",{className:"field"}), score = el("p",{textContent:"Caught 0 of 10"}); let n = 0;
    const spawn = () => { if (!field.isConnected || n >= 10) return;
      const h = btn(["💗","💖","💝","💕"][Math.floor(Math.random()*4)], () => { h.remove(); if (n >= 10) return; score.textContent = `Caught ${++n} of 10`; if (n === 10) { field.replaceChildren(); done() } });
      h.style.cssText = `left:${Math.random()*80}%;top:${Math.random()*74}%`; h.setAttribute("aria-label","Catch heart"); field.append(h);
      later(() => h.remove(), 2600); later(spawn, 520) };
    box.append(field, score); later(spawn, 100);
  },
  wheel(box, e, done){
    const out = el("div",{className:"paper",textContent:"?"});
    const b = btn("Spin", () => { b.disabled = true; let i = Math.floor(Math.random()*e[4].length), n = 0;
      const tick = () => { out.textContent = e[4][i++ % e[4].length]; if (++n < 18) later(tick, 50 + n*12); else { b.disabled = false; b.textContent = "Spin again"; done() } }; tick() }, "big");
    box.append(out, b);
  },
  music(box, e, done){ box.append(el("div",{className:"emoji",textContent:"🎶"}), btn("Play the melody", () => { play(LULLABY,.28); done() }, "big")) },
  breathe(box, e, done){
    const orb = el("div",{className:"orb"}), cue = say("Ready?");
    const b = btn("Start", () => { b.hidden = true; let n = 0; const cycle = () => { if (n === 3) { cue.textContent = "Lovely. You did that."; b.hidden = false; b.textContent = "Again"; done(); return }
      cue.textContent = "Breathe in…"; orb.style.transform = "scale(1)"; later(() => { cue.textContent = "…and out."; orb.style.transform = "scale(.55)"; later(() => { n++; cycle() }, 4000) }, 4000) }; cycle() }, "big");
    box.append(orb, cue, b);
  },
  award(box, e, done){ box.append(el("div",{className:"paper"}, el("div",{textContent:"This certifies that"}), el("div",{textContent:NAME,style:"font:52px 'Great Vibes',cursive;color:#b94d68"}), el("div",{textContent:"is hereby granted"}), el("strong",{textContent:e[4]}))); done() },
  quiz(box, e, done){
    let q = 0; const area = el("div",{className:"sheet"});
    const show = () => { if (q === e[4].length) { area.replaceChildren(say("Score: 100 out of 100 💯")); done(); return }
      const [text, answers] = e[4][q]; area.replaceChildren(say(text), el("div",{className:"row"}, ...answers.map(a => btn(a, () => { q++; show() })))) };
    box.append(area); show();
  },
  wish(box, e, done){
    const t = el("textarea",{id:"wishbox",placeholder:"I wish…",value:load("wish-" + e.day, "")}); t.setAttribute("aria-label","Your wish");
    const out = el("p",{textContent:"Your wish stays on this device. Nobody else can read it."});
    box.append(t, btn("Release the lantern 🏮", () => { if (!t.value.trim()) { out.textContent = "Write a wish first."; return } save("wish-" + e.day, t.value); out.textContent = "Up it goes. May it come true. 🏮✨"; done() }, "big"), out);
  },
  cake(box, e, done){
    let left = 5; const candles = el("div",{className:"candles"});
    for (let i = 0; i < 5; i++){ const c = btn("🔥", () => { if (c.textContent !== "🔥") return; c.textContent = "💨"; if (!--left) { play(BIRTHDAY_TUNE,.34); done() } }); c.setAttribute("aria-label","Blow out candle " + (i+1)); candles.append(c) }
    box.append(el("div",{className:"cake"}, candles, el("div",{textContent:"🍰",style:"font-size:110px;line-height:1"})));
  }
};

/* ===== page ===== */
const month = el("section",{id:"month"});
const today = el("div",{className:"today"}), grid = el("div",{id:"days"}), garden = el("div",{id:"garden"}), count = el("p",{className:"lead"});
const praise = el("div",{id:"praise",textContent:"Need a little boost? Press the button."}); praise.setAttribute("aria-live","polite");
const good = el("textarea",{id:"good",placeholder:"Today something good happened…"}); good.setAttribute("aria-label","One good thing about today");
const kept = el("ul",{id:"kept"});
let lastPraise = -1;
month.append(
  el("div",{}, el("h2",{textContent:"Your December of Surprises"}), el("p",{className:"lead",textContent:`A new letter, a new friend and a new surprise every day, just for you, ${NAME}.`})),
  today, grid,
  el("div",{className:"center"}, el("h3",{textContent:"Cake, any day you like"}), btn("Light the candles 🎂", openCake, "big")),
  el("div",{className:"center"}, praise, btn("Tell me something nice", () => { let i; do i = Math.floor(Math.random()*PRAISE.length); while (i === lastPraise); lastPraise = i; praise.textContent = PRAISE[i] }, "big")),
  el("div",{className:"center"}, el("h3",{textContent:"Your garden"}), garden, count),
  el("div",{className:"center"}, el("h3",{textContent:"One good thing today"}), good, btn("Keep it", () => { const v = good.value.trim(); if (!v) return; const list = load("good", []); list.unshift([new Date().toLocaleDateString(undefined,{day:"numeric",month:"short"}), v]); save("good", list.slice(0,60)); good.value = ""; drawKept() }), kept)
);
const sheet = el("dialog",{id:"sheet"});
sheet.addEventListener("close", () => { timers.forEach(clearTimeout); timers.clear(); audio?.close(); audio = null; sheet.replaceChildren() });
document.querySelector("main").after(month, sheet);
document.querySelector("main").append(el("a",{className:"down",href:"#month",textContent:"Open today's surprise ↓"}));

function drawKept(){ kept.replaceChildren(...load("good", []).slice(0,10).map(([d,v]) => el("li",{textContent:`${d}: ${v}`}))) }

function visitor(d){
  const [animal, name, letter] = VISITORS[d - 1];
  const pet = btn(animal, () => hug(pet), "pet"); pet.setAttribute("aria-label", "Cuddle " + name);
  return el("div",{className:"visit"}, pet, el("div",{className:"bubble"}, el("p",{textContent:letter}), el("small",{textContent:`With love from ${name}. Tap me for a cuddle.`})));
}
function hug(from){
  const r = from.getBoundingClientRect(), host = from.closest("dialog") || document.body;
  for (let i = 0; i < 9; i++){
    const h = el("span",{className:"puff",textContent:["💗","💖","✨","🌸"][i % 4]}); h.setAttribute("aria-hidden","true");
    h.style.cssText = `left:${r.left + r.width/2}px;top:${r.top + r.height/3}px;--dx:${(Math.random()-.5)*150}px;animation-delay:${i*60}ms`;
    h.onanimationend = () => h.remove(); host.append(h);
  }
}
function openCake(){
  const box = el("div",{className:"sheet"}), after = el("p",{className:"say"});
  sheet.replaceChildren(el("div",{className:"sheet"}, el("h4",{textContent:CAKE[0]}), box, after, btn("Close", () => sheet.close())));
  sheet.showModal();
  KINDS.cake(box, CAKE, () => { after.textContent = CAKE[3]; confetti() });
}

function openDay(d){
  const e = entry(d); e.day = d;
  const box = el("div",{className:"sheet"}), after = el("p",{className:"say"});
  let finished = false;
  const done = () => { if (finished) return; finished = true; after.textContent = e[3];
    if (!opened.includes(d)) { opened.push(d); save("opened", opened); draw() }
    confetti() };
  sheet.replaceChildren(el("div",{className:"sheet"}, el("p",{textContent:`December ${d}`}), el("h4",{textContent:e[0]}), visitor(d), box, after, btn("Close", () => sheet.close())));
  sheet.showModal();
  /* the praise shows up front for notes, and as the reward for everything else */
  KINDS[e[2]](box, e, done);
}

function draw(){
  const max = unlockedUpTo();
  grid.replaceChildren(...DAYS.map((_, i) => {
    const d = i + 1, e = entry(d), locked = d > max, seen = opened.includes(d);
    const b = el("button",{type:"button",className:"day" + (seen ? " open" : "") + (d === max ? " now" : ""),disabled:locked,onclick:() => openDay(d)}, el("b",{textContent:d}), el("span",{textContent:locked ? "🔒" : seen ? e[1] : "🎁"}));
    b.setAttribute("aria-label", `December ${d}: ${locked ? "locked" : seen ? e[0] : "new surprise"}`); return b;
  }));
  if (max) { const e = entry(max);
    today.replaceChildren(el("div",{className:"peek",textContent:VISITORS[max - 1][0]}), el("p",{textContent:`${VISITORS[max - 1][1]} has a surprise for December ${max}`}), el("strong",{textContent:opened.includes(max) ? e[0] : "Something new is waiting"}), btn(opened.includes(max) ? "Open it again" : "Open today's surprise 🎁", () => openDay(max), "big"));
  } else today.replaceChildren(el("strong",{textContent:"The first surprise arrives on 1 December."}));
  garden.replaceChildren(...[...opened].sort((a,b) => a-b).map(d => el("span",{textContent:BLOOMS[d % BLOOMS.length],title:`December ${d}`})));
  count.textContent = opened.length ? `${opened.length} of 31 flowers grown. Every surprise you open plants one.` : "Open a surprise to plant your first flower.";
}
draw(); drawKept();
/* unlock the next day if the page is left open past midnight */
let seenMax = unlockedUpTo();
setInterval(() => { const m = unlockedUpTo(); if (m !== seenMax) { seenMax = m; draw() } }, 60000);
})();
