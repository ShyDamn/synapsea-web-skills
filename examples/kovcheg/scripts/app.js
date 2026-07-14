// app.js — минимальное оживление. Никакой аналитики, ничего внешнего.
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- Часы в панели ---
  var clock = document.getElementById("clock");
  function tick() {
    if (!clock) return;
    var d = new Date();
    var p = function (n) { return String(n).padStart(2, "0"); };
    clock.textContent = p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds());
  }
  tick();
  if (!reduce) setInterval(tick, 1000);

  // --- Панель: прогресс пробного восстановления + счётчик снапшотов ---
  var bar = document.getElementById("restbar");
  var pct = document.getElementById("restpct");
  var snaps = document.getElementById("snaps");
  var integ = document.getElementById("integrity");

  function animateTo(target, ms, step) {
    if (reduce) { step(target); return; }
    var start = performance.now();
    function frame(now) {
      var t = Math.min(1, (now - start) / ms);
      var eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      step(eased * target);
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function runPanel() {
    animateTo(100, 1400, function (v) {
      var r = Math.round(v);
      if (bar) bar.style.setProperty("--p", r + "%");
      if (pct) pct.textContent = r + "%";
    });
    animateTo(342, 1200, function (v) {
      if (snaps) snaps.textContent = Math.round(v).toLocaleString("ru-RU");
    });
    setTimeout(function () {
      if (integ) integ.textContent = "подтверждена";
    }, reduce ? 0 : 1500);
  }

  // --- Reveal при скролле ---
  var revs = [].slice.call(document.querySelectorAll(".reveal"));
  if (reduce || !("IntersectionObserver" in window)) {
    revs.forEach(function (el) { el.classList.add("in"); });
    runPanel();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.18 });
    revs.forEach(function (el) { io.observe(el); });
    // панель запускаем сразу — она в hero, видна на старте
    runPanel();
  }

  // --- Форма листа ожидания (демо, без бэкенда) ---
  var form = document.getElementById("waitform");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = document.getElementById("email");
      var ok = document.getElementById("okmsg");
      var place = document.getElementById("place");
      var val = (input.value || "").trim();
      var valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val);
      if (!valid) {
        input.style.borderColor = "var(--status-warn)";
        input.focus();
        return;
      }
      input.style.borderColor = "var(--status-ok)";
      if (place) place.textContent = 100 + Math.floor(Math.random() * 400);
      if (ok) ok.hidden = false;
      form.querySelector("button").textContent = "В списке ✓";
      input.setAttribute("readonly", "readonly");
    });
  }
})();
