/* ============ EDIT HERE ============ */

// 1. Photos: put a file in the images folder and write its path here,
//    for example  hero: "images/hero.jpg"
const PHOTOS = {
  hero: "", about: "images/image1.png",
  extensions: "images/image2.png", artistry: "images/image3.png",
  manicure: "images/image4.png", lashes: "images/image5.png", care: "images/image6.png",
  studio1: "images/image7.png", studio2: "images/image8.png",
  studio3: "images/image9.png", studio4: "images/image10.png",
  insta1: "", insta2: "", insta3: "", insta4: "", insta5: "", insta6: ""
};

// 2. Services
const SERVICES = [
  { id:"extensions", title:"Nail Extensions", text:"Added length and shape, built to suit your hands.", shot:"Almond extensions, side light",
    items:["Acrylic Nail Extensions","Gel Nail Extensions","Sculpted Nails","Nail Refills","Nail Extensions"] },
  { id:"artistry", title:"Nail Artistry", text:"From a clean French line to a set drawn entirely around your idea.", shot:"Hand-painted nail art in progress",
    items:["French Manicures","Chrome Nail Art","Cat-Eye Nails","Glitter Designs","Custom Nail Art","Creative Nail Designs"] },
  { id:"manicure", title:"Manicure & Pedicure", text:"Everyday upkeep, repairs and fresh colour.", shot:"Manicure at the station",
    items:["Gel Manicures","Classic Manicures","Pedicures","Nail Cut and Filing","Nail Painting","Nail Polish Changes","Nail Repair","Polish Removal"] },
  { id:"lashes", title:"Lash Services", text:"Lashes that frame your eyes, even on a bare-faced day.", shot:"Eyelash extensions close-up",
    items:["Eyelash Extensions"] },
  { id:"care", title:"Hand & Foot Care", text:"A slower moment for tired hands and feet.", shot:"Hand massage on linen",
    items:["Hand Massages","Foot Massages","Hand and Foot Treatments"] }
];

// 3. Gallery: set "src" to a photo path to replace a preview
const GALLERY = [
  { name:"French tip extensions",   finish:"french",   tags:["French Tips"],          h:1.35, src:"" },
  { name:"Nude luxury manicure",    finish:"nude",     tags:["Minimal"],              h:1.0,  src:"" },
  { name:"Chrome nail art",         finish:"chrome",   tags:["Chrome"],               h:1.2,  src:"" },
  { name:"Pink floral design",      finish:"floral",   tags:["Creative Art"],         h:1.5,  src:"" },
  { name:"Cat-eye magnetic polish", finish:"cateye",   tags:["Glam"],                 h:1.1,  src:"" },
  { name:"Bridal extensions",       finish:"bridal",   tags:["Bridal"],               h:1.4,  src:"" },
  { name:"3D nail art",             finish:"pearl",    tags:["Creative Art","Bridal"],h:1.0,  src:"" },
  { name:"Red luxury design",       finish:"red",      tags:["Glam"],                 h:1.3,  src:"" },
  { name:"Almond extensions",       finish:"rose",     tags:["Minimal","French Tips"],h:1.15, src:"" },
  { name:"Minimal short nails",     finish:"short",    tags:["Minimal"],              h:1.25, src:"" },
  { name:"Glitter and crystals",    finish:"glitter",  tags:["Glam","Bridal"],        h:1.05, src:"" },
  { name:"Black and gold",          finish:"blackgold",tags:["Glam","Chrome","Creative Art"], h:1.35, src:"" }
];
const FILTERS = ["All Designs","French Tips","Minimal","Chrome","Glam","Bridal","Creative Art"];

// 4. Reviews: paste only real Google reviews, word for word.
//    { name:"Reviewer name", stars:5, text:"Their words" }
const REVIEWS = [];

const WHATSAPP = "918368031340";
/* ============ END OF EDITABLE CONTENT ============ */

document.documentElement.classList.add("js");
const $ = s => document.querySelector(s);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!calm) $(".hero-video").autoplay = true;

function fillSlot(slot, src, shot, finish) {
  slot.textContent = "";
  slot.classList.toggle("filled", !!src);
  if (src) { const img = el("img"); img.src = src; img.alt = shot + ""; img.loading = "lazy"; slot.append(img); return; }
  slot.setAttribute("role", "img");
  slot.setAttribute("aria-label", "Preview placeholder: " + shot);
  if (finish) slot.append(el("i", "tip f-" + finish));
  else slot.append(el("span", "shot", shot), el("span", "soon", "Photo to come"));
}

/* services */
SERVICES.forEach(s => {
  const card = el("article", "card");
  const slot = el("div", "slot almond"); fillSlot(slot, PHOTOS[s.id], s.shot);
  const list = el("ul"); s.items.forEach(i => list.append(el("li", "", i)));
  const btn = el("a", "enquire", "Enquire now"); btn.href = "#book";
  btn.setAttribute("aria-label", "Enquire now about " + s.title);
  btn.addEventListener("click", () => { $("#form").service.value = s.title; });
  card.append(slot, el("h3", "", s.title), el("p", "", s.text), list, btn);
  $("#cards").append(card);
  const group = el("optgroup"); group.label = s.title;
  const any = el("option", "", s.title + " (any)"); any.value = s.title; group.append(any);
  s.items.forEach(i => group.append(el("option", "", i)));
  $("#form").service.append(group);
});

/* photo slots */
document.querySelectorAll("[data-photo]").forEach(s => fillSlot(s, PHOTOS[s.dataset.photo], s.dataset.shot));
if (PHOTOS.hero) {
  const img = el("img"); img.src = PHOTOS.hero; img.alt = "Hands with almond nail extensions";
  $("#heroArt").replaceChildren(img); $(".hero").classList.add("has-photo");
}
["nude","french","cateye","red","floral","chrome"].forEach((f, i) => {
  const a = el("a", "slot"); a.href = "https://www.instagram.com/thesassyco.vasantkunj/"; a.target = "_blank"; a.rel = "noopener";
  fillSlot(a, PHOTOS["insta" + (i + 1)], "Instagram preview " + (i + 1), f);
  a.removeAttribute("role"); a.setAttribute("aria-label", "Open our Instagram profile"); $("#instaGrid").append(a);
});

/* gallery + lightbox */
let shown = GALLERY.slice(), current = 0, opener = null;
const tiles = GALLERY.map(g => {
  const b = el("button", "tile"); b.type = "button";
  const slot = el("span", "slot bg-" + g.finish); slot.style.aspectRatio = "1 / " + g.h;
  fillSlot(slot, g.src, g.name, g.finish); slot.removeAttribute("role"); slot.removeAttribute("aria-label");
  b.append(slot, el("span", "cap", g.name));
  b.addEventListener("click", () => { opener = b; current = shown.indexOf(g); show(); $("#box").showModal(); });
  $("#masonry").append(b); return b;
});
FILTERS.forEach((f, i) => {
  const b = el("button", "chip", f); b.type = "button"; b.setAttribute("aria-pressed", i === 0);
  b.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b));
    shown = GALLERY.filter(g => i === 0 || g.tags.includes(f));
    tiles.forEach((t, n) => { t.hidden = !shown.includes(GALLERY[n]); t.classList.remove("enter"); void t.offsetWidth; t.classList.add("enter"); });
    $("#count").textContent = shown.length + " designs shown";
  });
  $("#filters").append(b);
});
if (GALLERY.every(g => g.src)) $("#galleryNote").hidden = true;
function show() {
  const g = shown[current];
  const slot = el("div", "slot big bg-" + g.finish); fillSlot(slot, g.src, g.name, g.finish);
  $("#boxMedia").replaceChildren(slot);
  $("#boxCap").textContent = `${g.name}  (${current + 1} of ${shown.length})`;
}
const move = d => { current = (current + d + shown.length) % shown.length; show(); };
$("#boxPrev").onclick = () => move(-1);
$("#boxNext").onclick = () => move(1);
$("#boxClose").onclick = () => $("#box").close();
$("#box").addEventListener("click", e => { if (e.target === $("#box")) $("#box").close(); });
$("#box").addEventListener("close", () => opener && opener.focus());
$("#box").addEventListener("keydown", e => { if (e.key === "ArrowLeft") move(-1); if (e.key === "ArrowRight") move(1); });

/* reasons (Lucide-style line icons) */
[["4.9-star Google rating",'<path d="m12 2 3.100 6.300 6.900 1-5 4.900 1.200 6.800-6.200-3.200L5.800 21 7 14.200 2 9.300l6.900-1Z"/>'],
 ["500+ customer reviews",'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>'],
 ["Detailed nail artistry",'<path d="m14 4 6 6-9 9c-2 2-6 2-8 2 0-2 0-6 2-8Z"/>'],
 ["Professional nail extensions",'<path d="M12 2c4 3 6 7 6 12v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6c0-5 2-9 6-12Z"/>'],
 ["Personalized service",'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'],
 ["Hygiene-conscious environment",'<path d="M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>'],
 ["Welcoming customer experience",'<path d="M19 14c1.500-1.500 3-3.200 3-5.500A5.500 5.500 0 0 0 12 5 5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4 3 5.500l7 7Z"/>']
].forEach(([t, d]) => {
  const li = el("li"); li.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg><span>${t}</span>`; $("#reasons").append(li);
});

/* reviews carousel: appears once REVIEWS has entries */
if (REVIEWS.length) {
  REVIEWS.forEach(r => {
    const q = el("blockquote");
    q.append(el("p", "stars", "★".repeat(r.stars) + "☆".repeat(5 - r.stars)), el("p", "", r.text), el("cite", "", r.name + ", Google review"));
    $("#track").append(q);
  });
  $("#carousel").hidden = false;
  const step = d => $("#track").scrollBy({ left: d * $("#track").clientWidth, behavior: "smooth" });
  $("#prevR").onclick = () => step(-1); $("#nextR").onclick = () => step(1);
}

/* booking */
const form = $("#form");
const pad = n => String(n).padStart(2, "0");
const now = new Date();
const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
form.date.min = today;
const nice = m => `${((Math.floor(m / 60) + 11) % 12) + 1}:${pad(m % 60)} ${m >= 720 ? "PM" : "AM"}`;
for (let m = 660; m <= 1170; m += 30) form.time.append(el("option", "", nice(m)));

function check(field) {
  const v = field.value.trim(); let msg = "";
  if (field.name === "name" && v.length < 2) msg = "Enter your full name.";
  if (field.name === "phone" && !/^(\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s()-]/g, ""))) msg = "Enter a 10-digit mobile number.";
  if (field.name === "service" && !v) msg = "Choose a service.";
  if (field.name === "date" && (!v || v < today)) msg = "Choose today or a later date.";
  if (field.name === "time") {
    if (!v) msg = "Choose a time.";
    else if (form.date.value === today) {
      const [h, rest] = v.split(":"), mins = ((+h % 12) + (rest.includes("PM") ? 12 : 0)) * 60 + parseInt(rest, 10);
      const d = new Date(); if (mins <= d.getHours() * 60 + d.getMinutes()) msg = "That time has passed today. Choose a later one.";
    }
  }
  field.setAttribute("aria-invalid", !!msg);
  field.parentElement.querySelector("small").textContent = msg;
  return !msg;
}
const required = ["name","phone","service","date","time"].map(n => form.elements[n]);
required.forEach(f => f.addEventListener("change", () => check(f)));
form.addEventListener("submit", e => {
  e.preventDefault(); $("#status").textContent = "";
  const bad = required.filter(f => !check(f));
  if (bad.length) { bad[0].focus(); return; }
  const [y, mo, d] = form.date.value.split("-");
  const msg = ["Hello The Sassy Co., I'd like to request an appointment.", "",
    "Name: " + form.elements.name.value.trim(), "Phone: " + form.phone.value.trim(), "Service: " + form.service.value,
    "Preferred date: " + `${d}/${mo}/${y}`, "Preferred time: " + form.time.value,
    "Additional requirements: " + (form.notes.value.trim() || "None")].join("\n");
  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank", "noopener");
  const link = el("a", "", "open WhatsApp"); link.href = url; link.target = "_blank"; link.rel = "noopener";
  $("#status").replaceChildren("Press send in WhatsApp to deliver your request. If it did not open, ", link, ". Your appointment request will be confirmed by our team.");
});

/* navigation */
const burger = $("#burger"), nav = $("#nav");
function menu(open) {
  nav.classList.toggle("open", open); document.body.classList.toggle("lock", open);
  burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
burger.onclick = () => menu(!nav.classList.contains("open"));
$("#menu").addEventListener("click", e => { if (e.target.closest("a")) menu(false); });
addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { menu(false); burger.focus(); } });
matchMedia("(min-width: 1041px)").addEventListener("change", () => menu(false));
const onScroll = () => {
  nav.classList.toggle("scrolled", scrollY > 30);
  if (!calm && scrollY < innerHeight) $("#heroArt").style.transform = `translateY(${scrollY * 0.08}px)`;
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();
$("#year").textContent = now.getFullYear();

/* gentle image reveal */
if (!calm && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".about-photo,.why .slot,.studio .slot").forEach(n => { n.classList.add("reveal"); io.observe(n); });
}
