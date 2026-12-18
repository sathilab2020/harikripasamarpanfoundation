/* ===== CONFIG: yahan apni details daalein ===== */
const CONFIG = {
  VIDEO: "https://youtu.be/XkkprgvVBaY?si=rvsodE7Qojblliqs", // YouTube / Vimeo / Drive / mp4 / webm / ogg / mov link
  POSTER: "images/video-poster.jpg", // optional
  BANNER_MOBILE: "images/2.jpg.webp", // mobile banner (file na mile to desktop banner dikhega)
  BANNER: "images/banner.webp", // banner image ka path ya poora link (https://...)
  RAZORPAY_KEY: "rzp_live_SwFbKWVLQVKsOb", // Razorpay Dashboard > API Keys > Key ID
  ORG_NAME: "Harikripa Samarpan Foundation",
  LOGO: "images/logo.png", THEME: "#0f6b55",
  RAISED: 460800, GOAL: 3000000,
  CREATE_ORDER_URL: null // backend ho to e.g. "/api/create-order" (POST {amount} -> {id})
};
/* ======= Content (EN | HI) – yahan se edit karein ======= */
const SEVA = [ // [English, Hindi, default amount]
  ["Roti aur Chara Daan Karen", "रोटी और चारा दान करें", 501], ["Bhus aur Hara Chara Daan Karen", "भूसा और हरा चारा दान करें", 1100],
  ["Nandi aur Vriddh Gaayon Ki Seva Daan Karen", "नंदी और वृद्ध गायों की सेवा दान करें", 2100], ["Gau Mata Ke Ilaaj Ke Liye Daan Karen", "गौ माता के इलाज के लिए दान करें", 1500],
  ["Gaushala Ke Shed Aur Rahanan-Sahan Ke Liye Daan Karen", "गौशाला के शेड और रहन-सहन के लिए दान करें", 2500], ["20 Gaayon Ke Bhojan Ka Daan Karen", "20 गायों के भोजन का दान करें", 5100],
  ["Ek Gau-Vanosh Ke Chare Ke Liye Daan Karen", "एक गौ-वंश के चारे के लिए दान करें", 1100], ["Gau Mata Ke Liye Medicine Kit Daan Karen", "गौ माता के लिए मेडिसिन किट दान करें", 1800], ["Hari Grass Aur Jau Daan Karen", "हरी घास और जौ दान करें", 1100]];
const SPEND = [["Shed Material", "शेड सामग्री", 189, "₹ 47,250"], ["Medical Kit", "मेडिकल किट", 190, "₹ 41,800"], ["Green Fodder", "हरा चारा", 190, "₹ 58,900"], ["Jaggery", "गुड़", 253, "₹ 63,250"], ["Animal Calcium", "पशु कैल्शियम", 228, "₹ 68,400"], ["Daliya", "दलिया", 184, "₹ 55,200"], ["Sugar Cane", "गन्ना", 242, "₹ 72,600"], ["Water Supply", "जल आपूर्ति", 178, "₹ 53,400"]];
const DONORS = [["Amar Agrawal", "अमर अग्रवाल", "₹11,000"], ["Nalneeesh Sinha", "नलनीश सिन्हा", "₹5,001"], ["Saurabh", "सौरभ", "₹2,500"], ["Harsh Shah", "हर्ष शाह", "₹2,500"], ["Kumar Manoj Nath", "कुमार मनोज नाथ", "₹2,500"], ["Manoj", "मनोज", "₹2,500"], ["Dillan Masraannii", "दिलन मसराननी", "₹2,500"], ["Amit", "अमित", "₹2,500"], ["Sumit Basudev Hore", "सुमित बसुदेव होरे", "₹2,500"]];
const TESTI = [
  ["Donating for cow welfare is a meaningful service. This organization sincerely works to preserve culture while ensuring safety for helpless cows.", "गौ कल्याण के लिए दान करना एक सार्थक सेवा है। यह संस्था संस्कृति को सहेजते हुए बेसहारा गायों की सुरक्षा के लिए ईमानदारी से कार्य करती है।", "Deepak Chaudhary", "दीपक चौधरी", "Businessman & Donor", "व्यवसायी व दानदाता"],
  ["Supporting Gau Seva is a matter of pride and good fortune for me. This noble work carries our culture and tradition forward while spreading the message of service and compassion in society.", "गो सेवा में सहयोग करना मेरे लिए गर्व और सौभाग्य की बात है। यह पुण्य कार्य हमारी संस्कृति, परंपरा और गौमाता की रक्षा करते हुए समाज में सेवा और करुणा का संदेश फैलाता है।", "Amit Gupta", "अमित गुप्ता", "Community Volunteer", "सामुदायिक स्वयंसेवक"],
  ["Contributing to Gau Seva is a noble responsibility. This mission supports cow protection and strengthens compassion within society for future generations.", "गौ सेवा में योगदान एक पवित्र ज़िम्मेदारी है। यह मिशन गौ रक्षा का समर्थन करता है और आने वाली पीढ़ियों के लिए समाज में करुणा को मजबूत करता है।", "Pooja Mehra", "पूजा मेहरा", "Philanthropist", "समाजसेवी"]];
const FAQ = [
  ["How will my donation help cows?", "मेरा दान गायों की कैसे मदद करेगा?", "Your donation goes to fodder, medicines, shed repair and clean water for the cows.", "आपका दान चारा, दवाइयों, शेड और स्वच्छ पानी पर खर्च होता है।"],
  ["Is Harikripa Samarpan Foundation trusted?", "क्या हरिकृपा समर्पण फाउंडेशन विश्वसनीय है?", "We show where every rupee is spent in the Transparency section above.", "हम हर रुपये का खर्च ऊपर पारदर्शिता सेक्शन में दिखाते हैं।"],
  ["Can I donate any amount?", "क्या मैं कोई भी राशि दान कर सकता हूँ?", "Yes. Every amount, small or large, helps a cow in need.", "हाँ, छोटी हो या बड़ी, हर राशि किसी जरूरतमंद गाय की मदद करती है।"],
  ["Do you provide treatment for injured cows?", "क्या आप घायल गायों का इलाज करते हैं?", "Yes. Injured and sick cows receive medical care and medicines.", "हाँ, घायल और बीमार गायों को चिकित्सा और दवाइयाँ दी जाती हैं।"],
  ["How can I support Gau Seva besides donation?", "दान के अलावा मैं गौ सेवा में कैसे सहयोग कर सकता हूँ?", "You can volunteer, or share this mission with family and friends.", "आप स्वयंसेवक बन सकते हैं या इस मिशन को दूसरों तक पहुँचा सकते हैं।"],
  ["Why is Gau Seva important?", "गौ सेवा क्यों महत्वपूर्ण है?", "It protects life, preserves our culture and builds a compassionate society.", "यह जीवन की रक्षा करती है, संस्कृति सहेजती है और करुणामय समाज बनाती है।"]];

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], fmt = n => Number(n).toLocaleString("en-IN");
const T = (en, hi) => `data-hi="${hi}">${en}`;

/* build dynamic content */
$("#cards").innerHTML = SEVA.map((s, i) => `<button class="card rv" data-i="${i}"><div class="img" style="--i:url(images/seva${i + 1}.jpg)"></div><div><b ${T(s[0], s[1])}</b><em ${T("Donate Now", "अभी दान करें")}</em></div></button>`).join("");
$("#spendrows").innerHTML = SPEND.map(r => `<tr><td ${T(r[0], r[1])}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("");
$("#donors").innerHTML = DONORS.map(d => `<div class="rv"><b ${T(d[0], d[1])}</b><span>${d[2]}</span></div>`).join("").replace(/<b (data-hi[^>]*)>([^<]*)<\/b>/g, '<p style="margin:0"><b $1>$2</b><small data-hi="दान की राशि">Amount Donated</small></p>');
$("#ttrack").innerHTML = TESTI.map(t => `<blockquote><p style="color:var(--ink)" ${T(t[0], t[1])}</p><div class="who"><i>${t[2][0]}</i><div><b ${T(t[2], t[3])}</b><small ${T(t[4], t[5])}</small></div></div></blockquote>`).join("");
$("#faqlist").innerHTML = FAQ.map(f => `<details><summary ${T(f[0], f[1])}</summary><p ${T(f[2], f[3])}</p></details>`).join("");
/* FAQ: ek open ho to baaki band */
$$("#faqlist details").forEach(d => d.addEventListener("toggle", () => { if (d.open) $$("#faqlist details").forEach(o => { if (o !== d) o.open = false; }); }));
const sel = $("#seva-select");
sel.innerHTML = `<option ${T("General Gau Seva", "सामान्य गौ सेवा")}</option>` + SEVA.map(s => `<option ${T(s[0], s[1])}</option>`).join("");

/* language toggle */
const els = $$("[data-hi]"); els.forEach(e => e.dataset.en = e.textContent);
const ph = { name: ["Full name", "पूरा नाम"], phone: ["10-digit number", "10 अंकों का नंबर"], email: ["name@email.com", "name@email.com"] };
function setLang(l) {
  els.forEach(e => e.textContent = l === "hi" ? e.dataset.hi : e.dataset.en);
  Object.entries(ph).forEach(([k, v]) => $("#" + k).placeholder = v[l === "hi" ? 1 : 0]);
  document.documentElement.lang = l;
  $$("#lang button").forEach(b => b.classList.toggle("on", b.dataset.l === l));
  try { localStorage.setItem("lang", l); } catch (e) { }
}
$$("#lang button").forEach(b => b.onclick = () => setLang(b.dataset.l));
let saved = "en"; try { saved = localStorage.getItem("lang") || "en"; } catch (e) { }
setLang(saved);

const bn = $("#banner"), mq = matchMedia("(max-width:700px)"); let mobileFailed = false;
const setBanner = () => { const m = mq.matches && CONFIG.BANNER_MOBILE && !mobileFailed; bn.src = m ? CONFIG.BANNER_MOBILE : CONFIG.BANNER; };
bn.onerror = () => { if (mq.matches && !mobileFailed) { mobileFailed = true; setBanner(); } };
setBanner(); mq.addEventListener("change", setBanner);
/* nav */
const nav = $("#nav"), menu = $("#menu"), burger = $("#burger");
burger.onclick = () => burger.setAttribute("aria-expanded", menu.classList.toggle("open"));
menu.onclick = e => { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); } };

/* reveal + counters */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; io.unobserve(e.target);
  if (e.target.dataset.count) {
    const el = e.target, to = +el.dataset.count, t0 = performance.now();
    (function tick(t) { const p = Math.min((t - t0) / 1600, 1); el.textContent = fmt(Math.round(to * (1 - (1 - p) ** 3))); if (p < 1) requestAnimationFrame(tick); })(t0);
  }
  else e.target.classList.add("in");
}), { threshold: .15 });
$$(".rv,[data-count]").forEach((el, i) => { if (el.classList.contains("card")) el.style.transitionDelay = (i % 3) * 90 + "ms"; io.observe(el); });

/* ring: animate 0 -> raised % */
const pct = CONFIG.RAISED / CONFIG.GOAL * 100, ring = $("#ring");
new IntersectionObserver((e, o) => {
  if (e[0].isIntersecting) {
    o.disconnect(); const t0 = performance.now();
    (function f(t) { const p = Math.min((t - t0) / 1600, 1); ring.style.setProperty("--p", (pct * (1 - (1 - p) ** 3)).toFixed(2)); if (p < 1) requestAnimationFrame(f); })(t0);
  }
}).observe(ring);

/* sliders */
$$("[data-s]").forEach(s => {
  const tr = s.querySelector(".track"), step = () => tr.firstElementChild.getBoundingClientRect().width + 18;
  const go = d => { const end = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4; tr.scrollTo({ left: d > 0 && end ? 0 : d < 0 && tr.scrollLeft < 4 ? tr.scrollWidth : tr.scrollLeft + d * step(), behavior: "smooth" }); };
  s.querySelector(".p").onclick = () => go(-1); s.querySelector(".n").onclick = () => go(1);
  if ("auto" in s.dataset || s.classList.contains("one")) { let h; const run = () => h = setInterval(() => go(1), 4500); run(); s.onmouseenter = () => clearInterval(h); s.onmouseleave = run; }
});

/* video: link dekh kar apne aap sahi player lagata hai */
(function () {
  const box = $("#videoBox"), u = (CONFIG.VIDEO || "").trim(); if (!box || !u) return;
  const frame = src => { box.innerHTML = `<iframe src="${src}" title="Video" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`; };
  let m;
  if ((m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/))) return frame("https://www.youtube.com/embed/" + m[1]);
  if ((m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/))) return frame("https://player.vimeo.com/video/" + m[1]);
  if ((m = u.match(/drive\.google\.com\/file\/d\/([\w-]+)/))) return frame("https://drive.google.com/file/d/" + m[1] + "/preview");
  const ext = (u.split("?")[0].split(".").pop() || "").toLowerCase();
  const type = { mp4: "video/mp4", m4v: "video/mp4", mov: "video/mp4", webm: "video/webm", ogg: "video/ogg", ogv: "video/ogg" }[ext] || "video/mp4";
  box.innerHTML = `<video controls playsinline preload="metadata"${CONFIG.POSTER ? ` poster="${CONFIG.POSTER}"` : ""}><source src="${u}" type="${type}">Your browser does not support this video.</video>`;
})();

/* seva card -> form */
const amount = $("#amount"), chips = $$("#chips button");
const sync = () => { $("#paylabel").textContent = fmt(+amount.value || 0); chips.forEach(c => c.classList.toggle("on", c.dataset.v === amount.value)); };
chips.forEach(c => c.onclick = () => { amount.value = c.dataset.v; sync(); }); amount.oninput = sync;
$$(".card").forEach(c => c.onclick = () => { sel.selectedIndex = +c.dataset.i + 1; amount.value = SEVA[c.dataset.i][2]; sync(); $("#donate").scrollIntoView({ behavior: "smooth" }); setTimeout(() => $("#name").focus({ preventScroll: true }), 700); });

/* Razorpay */
const err = $("#err"), btn = $("#pay"), M = (en, h) => document.documentElement.lang === "hi" ? h : en;
let busy = false;
// popup band hone ke baad page ko wapas normal karta hai (stuck hone se bachata hai)
const unlock = () => {
  busy = false; btn.disabled = false;
  [document.body, document.documentElement].forEach(n => { n.style.overflow = ""; n.style.position = ""; n.style.pointerEvents = ""; n.style.height = ""; });
  setTimeout(() => $$(".razorpay-container").forEach(c => c.remove()), 500);
};
if (location.protocol === "file:") console.warn("Razorpay file:// par theek se nahi chalta. Local server ya hosting par kholein.");
$("#dform").addEventListener("submit", async e => {
  e.preventDefault(); if (busy) return; err.textContent = "";
  const name = $("#name").value.trim(), phone = $("#phone").value.trim(), email = $("#email").value.trim(), amt = Math.round(+amount.value);
  if (!(amt >= 1)) return err.textContent = M("Minimum amount is ₹1.", "कम से कम ₹1 की राशि डालें।");
  if (name.length < 2) return err.textContent = M("Please enter your name.", "कृपया अपना नाम लिखें।");
  if (!/^[6-9]\d{9}$/.test(phone)) return err.textContent = M("Enter a valid 10-digit mobile number.", "सही 10 अंकों का मोबाइल नंबर डालें।");
  if (!/^\S+@\S+\.\S+$/.test(email)) return err.textContent = M("Enter a valid email.", "सही ईमेल डालें।");
  if (typeof Razorpay === "undefined") return err.textContent = M("Payment could not load. Check internet and retry.", "पेमेंट लोड नहीं हुआ। इंटरनेट जाँचकर फिर कोशिश करें।");
  busy = true; btn.disabled = true;
  try {
    let order_id;
    if (CONFIG.CREATE_ORDER_URL) { const r = await fetch(CONFIG.CREATE_ORDER_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ amount: amt }) }); order_id = (await r.json()).id; }
    const seva = sel.options[sel.selectedIndex].dataset.en;
    const rzp = new Razorpay({
      key: CONFIG.RAZORPAY_KEY, amount: amt * 100, currency: "INR", name: CONFIG.ORG_NAME, image: CONFIG.LOGO,
      description: seva, ...(order_id && { order_id }),
      prefill: { name, email, contact: phone }, readonly: { name: true, email: true, contact: true },
      notes: { seva }, theme: { color: CONFIG.THEME },
    handler: r => { unlock();
  try { sessionStorage.setItem("donation", JSON.stringify({name, email, phone, amt, seva, pid: r.razorpay_payment_id, t: Date.now()})); } catch (e) {}
  location.href = "thank-you.html?pid=" + encodeURIComponent(r.razorpay_payment_id); },
      modal: { ondismiss: unlock, escape: true }
    });
    rzp.on("payment.failed", r => { err.textContent = M("Payment failed: ", "पेमेंट विफल: ") + (r.error.description || ""); });
    rzp.open();
  } catch (x) { err.textContent = M("Something went wrong. Try again.", "कुछ गलत हुआ। दोबारा कोशिश करें।"); unlock(); }
});
sync();

/* images fix: relative path ko pakka (absolute) URL banata hai, taaki CSS folder ke hisaab se galat na ho */
$$(".img").forEach(el => {
  const m = /url\(["']?([^"')]+)["']?\)/.exec(el.getAttribute("style") || "");
  if (m) el.style.setProperty("--i", `url("${new URL(m[1], document.baseURI).href}")`);
});

/* video autoplay: dikhne par chalta hai, hatne par rukta hai (bina awaaz ke) */
$$("video").forEach(v => {
  v.muted = true; v.loop = true; v.playsInline = true;
  v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
  new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? v.play().catch(() => {}) : v.pause()), {threshold: .4}).observe(v);
});

/* mobile sticky Donate Now: form dikhe to hide, door jaye to show */
(function () {
  const st = document.querySelector(".sticky"), fm = document.querySelector("#dform");
  if (!st || !fm) return;
  new IntersectionObserver(es => st.classList.toggle("hide", es[0].isIntersecting), { threshold: 0 }).observe(fm);
})();
