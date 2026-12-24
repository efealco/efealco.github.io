// GoatCounter: çerezsiz ziyaret sayacı. Panel: https://efealco.goatcounter.com
// main.js'ten bağımsızdır; biri çalışmazsa diğeri etkilenmez. localhost sayılmaz (count.js eler).
(function () {
  var queue = [];

  function track(name, title) {
    var gc = window.goatcounter;
    if (gc && gc.count) gc.count({ path: name, title: title || name, event: true });
    else if (queue) queue.push([name, title]);
  }

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = "https://efealco.goatcounter.com/count";
  s.onload = function () {
    var waiting = queue;
    queue = null;
    waiting.forEach(function (e) { track(e[0], e[1]); });
  };
  s.onerror = function () { queue = null; }; // reklam engelleyici
  document.head.appendChild(s);

  // Bağlantı tıklamaları
  function linkEvent(a) {
    if (a.protocol === "mailto:") return "email";
    if (/\.pdf$/i.test(a.pathname)) return "cv-download";
    var parts = a.pathname.split("/").filter(Boolean);
    if (/(^|\.)linkedin\.com$/.test(a.hostname)) return "linkedin";
    if (a.hostname === "github.com") return parts[1] ? "github-" + parts[1] : "github-profile";
    if (a.classList.contains("card__demo")) return "demo-" + parts[0];
    return null; // sayfa içi bağlantılar
  }

  function onClick(e) {
    if (e.type === "auxclick" && e.button !== 1) return;
    var a = e.target.closest && e.target.closest("a[href]");
    var name = a && linkEvent(a);
    if (name) track(name);
  }
  document.addEventListener("click", onClick, true);
  document.addEventListener("auxclick", onClick, true); // orta tuş

  // Dil değiştirme: main.js düğmeyi işledikten sonra <html lang> yeni dili gösterir
  var toggle = document.getElementById("langToggle");
  if (toggle) toggle.addEventListener("click", function () {
    setTimeout(function () { track("lang-" + document.documentElement.lang); }, 0);
  });

  // Bölüm görüntüleme: ekranın ortasında 1 sn kalan bölüm, sayfa açılışı başına bir kez sayılır.
  // Bekleme, menüden atlarken üzerinden geçilen bölümleri eler.
  if (!("IntersectionObserver" in window)) return;
  var timers = {};
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var id = en.target.id;
      clearTimeout(timers[id]);
      if (en.isIntersecting) timers[id] = setTimeout(function () {
        io.unobserve(en.target);
        track("section-" + id);
      }, 1000);
    });
  }, { rootMargin: "-50% 0px -50% 0px" });
  document.querySelectorAll("section[id]:not(#hero)").forEach(function (el) { io.observe(el); });
})();
