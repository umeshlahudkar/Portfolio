// Sideways-scrolling rows (project cards and screenshots):
//  - arrow buttons that appear only when there is more to scroll
//  - click-and-drag scrolling for mouse users, with momentum: a quick flick keeps gliding and slows down
(function () {
  var targets = document.querySelectorAll(".rail, .gallery");

  // Momentum tuning
  var FRICTION = 0.94;      // speed kept per 16.7 ms frame (lower = stops sooner)
  var MIN_FLICK = 0.1;      // px per ms needed on release to start gliding
  var MIN_SPEED = 0.03;     // px per ms at which the glide ends
  var SAMPLE_WINDOW = 100;  // ms of recent pointer movement used to measure the flick

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var ICON = {
    prev: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    next: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>'
  };

  Array.prototype.forEach.call(targets, function (row) {
    // Wrap the row so the arrows can sit on top of it.
    var wrap = document.createElement("div");
    wrap.className = "scroller";
    row.parentNode.insertBefore(wrap, row);
    wrap.appendChild(row);

    var raf = 0;
    function stopMomentum() {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
        row.classList.remove("dragging");
      }
    }

    function makeButton(direction) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "sbtn s" + direction;
      button.setAttribute("aria-label", direction === "prev" ? "Scroll left" : "Scroll right");
      button.innerHTML = ICON[direction];
      button.addEventListener("click", function () {
        stopMomentum();
        var step = Math.max(row.clientWidth * 0.8, 200);
        row.scrollBy({ left: direction === "prev" ? -step : step, behavior: reduceMotion.matches ? "auto" : "smooth" });
      });
      wrap.appendChild(button);
      return button;
    }
    var prev = makeButton("prev");
    var next = makeButton("next");

    function update() {
      var max = row.scrollWidth - row.clientWidth;
      var showPrev = row.scrollLeft > 4;
      var showNext = max > 4 && row.scrollLeft < max - 4;
      // keep keyboard focus when the arrow you are on is about to disappear
      if (!showNext && document.activeElement === next && showPrev) prev.focus({ preventScroll: true });
      if (!showPrev && document.activeElement === prev && showNext) next.focus({ preventScroll: true });
      prev.classList.toggle("show", showPrev);
      next.classList.toggle("show", showNext);
    }
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    if (window.ResizeObserver) new ResizeObserver(update).observe(row);
    Array.prototype.forEach.call(row.querySelectorAll("img"), function (img) {
      if (!img.complete) img.addEventListener("load", update);
    });
    update();

    // Glide after a flick: speed shrinks every frame until it is too slow to see.
    function startMomentum(speed) {
      var last = performance.now();
      function step(now) {
        var dt = Math.min(now - last, 32);
        last = now;
        var before = row.scrollLeft;
        row.scrollLeft = before + speed * dt;
        speed *= Math.pow(FRICTION, dt / 16.67);
        var hitEdge = Math.abs(row.scrollLeft - before) < 0.5;
        if (Math.abs(speed) < MIN_SPEED || hitEdge) {
          raf = 0;
          row.classList.remove("dragging"); // lets scroll-snap settle on the nearest card
          return;
        }
        raf = requestAnimationFrame(step);
      }
      raf = requestAnimationFrame(step);
    }

    // Click-and-drag (mouse only; touch screens and trackpads already have their own momentum).
    var startX = 0, startLeft = 0, down = false, moved = false, samples = [];
    row.addEventListener("pointerdown", function (event) {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      stopMomentum();
      down = true; moved = false;
      startX = event.clientX; startLeft = row.scrollLeft;
      samples = [{ t: performance.now(), x: event.clientX }];
    });
    window.addEventListener("pointermove", function (event) {
      if (!down) return;
      var dx = event.clientX - startX;
      if (!moved && Math.abs(dx) > 5) {
        moved = true;
        row.classList.add("dragging");
      }
      if (!moved) return;
      row.scrollLeft = startLeft - dx;
      var now = performance.now();
      samples.push({ t: now, x: event.clientX });
      while (samples.length > 2 && now - samples[0].t > SAMPLE_WINDOW) samples.shift();
    });
    window.addEventListener("pointerup", function () {
      if (!down) return;
      down = false;
      if (!moved) return;
      var now = performance.now();
      var first = samples[0], last = samples[samples.length - 1];
      var speed = 0;
      // Only glide if the pointer was still moving when released (not held still, then let go).
      if (last && first && last.t > first.t && now - last.t < 80) {
        speed = -(last.x - first.x) / (last.t - first.t); // scrollLeft moves opposite to the pointer
      }
      if (Math.abs(speed) > MIN_FLICK && !reduceMotion.matches) startMomentum(speed);
      else row.classList.remove("dragging");
    });

    // Anything else that scrolls the row takes over from the glide.
    row.addEventListener("wheel", stopMomentum, { passive: true });
    row.addEventListener("dragstart", function (event) { event.preventDefault(); });
    // A drag must not count as a click on the card or image underneath.
    row.addEventListener("click", function (event) {
      if (moved) {
        event.preventDefault();
        event.stopPropagation();
        moved = false;
      }
    }, true);
  });
})();
