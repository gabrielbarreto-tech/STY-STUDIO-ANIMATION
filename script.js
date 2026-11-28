const EMAIL_CANDIDATURAS = "studiostyanimation@gmail.com";
let lang = "pt";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const t = k => (TEXT[k] && TEXT[k][lang]) || k;

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast.id);
  toast.id = setTimeout(() => el.classList.remove("show"), 2800);
}


function setLang(l) {
  if (!TEXT.title[l]) l = "pt";
  lang = l;
  document.documentElement.lang = l === "pt" ? "pt-BR" : l;
  document.title = t("title");
  $$("[data-i18n]").forEach(e => (e.textContent = t(e.dataset.i18n)));
  $$("[data-i18n-ph]").forEach(e => (e.placeholder = t(e.dataset.i18nPh)));
  $$(".lang button").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === l);
    b.setAttribute("aria-pressed", b.dataset.lang === l);
  });
  try { localStorage.setItem("sty-lang", l); } catch (e) {}
}
$$(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
let saved = "";
try { saved = localStorage.getItem("sty-lang") || ""; } catch (e) {}
setLang(saved || (navigator.language || "pt").slice(0, 2));


const menu = $("#menu"), menuBtn = $(".menu-btn");
menuBtn.addEventListener("click", () => {
  menuBtn.setAttribute("aria-expanded", menu.classList.toggle("open"));
});
$$("#menu a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));


const links = $$("#menu a");
const io = new IntersectionObserver(es => {
  es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => io.observe(s));


function copyText(text) {
  const ok = () => toast(t("copied"));
  const fallback = () => {
    const c = document.createElement("textarea");
    c.value = text; c.style.cssText = "position:fixed;left:-9999px";
    document.body.appendChild(c); c.select();
    let done = false;
    try { done = document.execCommand("copy"); } catch (e) {}
    c.remove();
    done ? ok() : toast(t("t_nocopy") + text);
  };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, fallback);
  else fallback();
}
$$("[data-copy]").forEach(b => b.addEventListener("click", () => copyText(b.dataset.copy)));


$$(".role").forEach(b => b.addEventListener("click", () => {
  b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
}));


$("#application-form").addEventListener("submit", e => {
  e.preventDefault();
  const areas = $$(".role[aria-pressed=true]").map(b => b.dataset.role);
  if (!areas.length) { toast(t("t_role")); return; }
  const body =
`NOVA CANDIDATURA - STY ANIMATION

Nome ou apelido: ${$("#app-name").value.trim()}
Idade: ${$("#app-age").value.trim()}
Contato: ${$("#app-contact").value.trim()}

Áreas de interesse: ${areas.join(", ")}

Sobre o candidato:
${$("#app-about").value.trim()}`;
  const url = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(EMAIL_CANDIDATURAS) +
    "&su=" + encodeURIComponent("Nova candidatura - STY Animation") + "&body=" + encodeURIComponent(body);
  window.open(url, "_blank", "noopener");
  toast(t("t_gmail"));
});

