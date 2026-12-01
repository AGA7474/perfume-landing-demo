// رقم واتساب تجريبي. غيّره برقم العميل بصيغة دولية بدون + (مثال: 201000000000)
const WA_NUMBER = "201000000000";
const waLink = t => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`;

document.querySelectorAll(".wa").forEach(a => {
  const p = a.dataset.product, pr = a.dataset.price;
  const msg = p === "استفسار عام"
    ? "مرحبًا، عندي استفسار عن عطوركم."
    : `مرحبًا، أريد طلب: ${p}${pr ? " (" + pr + " ج.م)" : ""}`;
  a.href = waLink(msg); a.target = "_blank"; a.rel = "noopener";
});

document.querySelectorAll(".pill").forEach(p => p.addEventListener("click", () => {
  document.querySelectorAll(".pill").forEach(x => x.classList.remove("active")); p.classList.add("active");
  const f = p.dataset.filter;
  document.querySelectorAll("#grid .item").forEach(i => i.classList.toggle("hide", f !== "all" && i.dataset.category !== f));
}));
const nav = document.getElementById("nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 30), { passive: true });
document.querySelectorAll(".navbar-nav a").forEach(l => l.addEventListener("click", () => {
  const c = document.getElementById("menu"); if (c.classList.contains("show")) bootstrap.Collapse.getInstance(c)?.hide();
}));

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12 });
if (location.search.includes("static")) document.documentElement.classList.add("static");
if (location.search.includes("static")) document.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));
document.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + "ms"; io.observe(el); });

document.querySelectorAll("[data-count]").forEach(el => {
  const to = +el.dataset.count; let n = 0;
  const step = () => { n += Math.ceil(to / 30); if (n >= to) n = to; el.textContent = n; if (n < to) requestAnimationFrame(step); };
  setTimeout(step, 400);
});

// عداد العرض: 3 أيام من أول زيارة
let end = +localStorage.getItem("offerEnd");
if (!end || end < Date.now()) { end = Date.now() + 3 * 864e5; localStorage.setItem("offerEnd", end); }
const pad = n => String(n).padStart(2, "0");
function tick() {
  let t = Math.max(0, end - Date.now());
  d.textContent = pad(Math.floor(t / 864e5)); h.textContent = pad(Math.floor(t % 864e5 / 36e5));
  m.textContent = pad(Math.floor(t % 36e5 / 6e4)); s.textContent = pad(Math.floor(t % 6e4 / 1e3));
}
tick(); setInterval(tick, 1000);

document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const n = fn.value.trim(), p = fp.value.trim();
  if (n.length < 2) return err.textContent = "من فضلك اكتب اسمك.";
  if (!/^[0-9+\s-]{8,15}$/.test(p)) return err.textContent = "رقم الهاتف غير صحيح.";
  err.textContent = "";
  const txt = `مرحبًا، أنا ${n} (${p}). أريد طلب: ${fs.value}.${fm.value.trim() ? " ملاحظات: " + fm.value.trim() : ""}`;
  window.open(waLink(txt), "_blank", "noopener");
});
