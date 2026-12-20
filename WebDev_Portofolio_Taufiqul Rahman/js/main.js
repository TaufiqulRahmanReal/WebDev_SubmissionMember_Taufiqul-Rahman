/* Portofolio Taufiqul Rahman: interaksi halaman, satu fungsi init* untuk tiap fitur. */
(function () {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Header berlatar setelah digulir, bar progres mengikuti posisi gulir, dan garis timeline terisi bertahap.
  function initScroll() {
    const header = $(".site-header");
    const bar = $("#progress");
    const timeline = $("#timeline");
    let waiting = false;

    function update() {
      waiting = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      header.classList.toggle("is-scrolled", window.scrollY > 24);
      bar.style.transform = `scaleX(${max > 0 ? clamp(window.scrollY / max, 0, 1) : 0})`;

      const box = timeline.getBoundingClientRect();
      timeline.style.setProperty("--p", clamp((window.innerHeight * 0.65 - box.top) / box.height, 0, 1));
    }

    window.addEventListener("scroll", () => {
      if (!waiting) {
        waiting = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  // Menu layar penuh untuk layar kecil.
  function initMenu() {
    const button = $("#menu-btn");
    const menu = $("#menu");

    function setOpen(open) {
      menu.classList.toggle("is-open", open);
      document.body.classList.toggle("no-scroll", open);
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    button.addEventListener("click", () => setOpen(button.getAttribute("aria-expanded") !== "true"));
    menu.addEventListener("click", (event) => { if (event.target.closest("a")) setOpen(false); });
    window.addEventListener("keydown", (event) => { if (event.key === "Escape") setOpen(false); });
  }

  // Menu aktif mengikuti bagian yang sedang berada di tengah layar (kosong saat di hero).
  function initScrollSpy() {
    const links = $$("#menu a");
    const sections = new Map(links.map((link) => [$(link.getAttribute("href")), link]));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.toggle("is-active", link === sections.get(entry.target)));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    [$("#hero"), ...sections.keys()].forEach((section) => observer.observe(section));
  }

  // Elemen muncul pelan saat terlihat; urutan dalam satu daftar diberi jeda kecil agar tidak serentak.
  function initReveal() {
    const items = $$(".reveal");
    items.forEach((item) => {
      const index = [...item.parentElement.children].indexOf(item);
      item.style.setProperty("--i", Math.min(index, 4));
    });

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    items.forEach((item) => observer.observe(item));
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("#year").textContent = new Date().getFullYear();
    [initScroll, initMenu, initScrollSpy, initReveal].forEach((init) => init());
  });
})();
