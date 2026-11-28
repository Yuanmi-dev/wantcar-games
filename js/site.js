(function () {
  var btn = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  var carousel = document.querySelector("[data-carousel]");
  if (carousel) {
    var slides = Array.prototype.slice.call(carousel.querySelectorAll(".slide"));
    var dots = Array.prototype.slice.call(carousel.querySelectorAll(".dot"));
    var prev = carousel.querySelector("[data-prev]");
    var next = carousel.querySelector("[data-next]");
    var i = 0;
    var timer = null;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function show(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, idx) {
        s.classList.toggle("is-active", idx === i);
        s.setAttribute("aria-hidden", idx === i ? "false" : "true");
      });
      dots.forEach(function (d, idx) {
        if (idx === i) d.setAttribute("aria-current", "true");
        else d.removeAttribute("aria-current");
      });
    }
    function play() {
      if (reduce || slides.length < 2) return;
      stop();
      timer = setInterval(function () { show(i + 1); }, 7000);
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    if (prev) prev.addEventListener("click", function () { show(i - 1); play(); });
    if (next) next.addEventListener("click", function () { show(i + 1); play(); });
    dots.forEach(function (d, idx) {
      d.addEventListener("click", function () { show(idx); play(); });
    });
    carousel.addEventListener("mouseenter", stop);
    carousel.addEventListener("mouseleave", play);
    carousel.addEventListener("focusin", stop);
    carousel.addEventListener("focusout", play);
    carousel.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { show(i - 1); play(); }
      if (e.key === "ArrowRight") { show(i + 1); play(); }
    });

    var startX = null;
    carousel.addEventListener("touchstart", function (e) {
      startX = e.changedTouches[0].screenX;
      stop();
    }, { passive: true });
    carousel.addEventListener("touchend", function (e) {
      if (startX == null) return;
      var dx = e.changedTouches[0].screenX - startX;
      if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
      startX = null;
      play();
    }, { passive: true });

    show(0);
    play();
  }

  var filters = document.querySelector("[data-filters]");
  if (filters) {
    var buttons = Array.prototype.slice.call(filters.querySelectorAll(".filter-btn"));
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-category]"));
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        var cat = b.getAttribute("data-filter");
        buttons.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        cards.forEach(function (c) {
          var match = cat === "all" || c.getAttribute("data-category") === cat;
          c.classList.toggle("is-hidden", !match);
        });
      });
    });
  }
})();
