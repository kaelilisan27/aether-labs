(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  // 01 Exploded View
  $$("[data-explode]").forEach(button => button.addEventListener("click", () => {
    const stage = $("[data-exploded]");
    const active = stage.classList.toggle("is-exploded");
    button.textContent = active ? "Reassemble layers" : "Explode layers";
    button.setAttribute("aria-pressed", String(active));
  }));

  // 02 Before / After range reveal
  $$("[data-compare]").forEach(box => {
    const range = $("[data-compare-range]", box);
    const before = $("[data-before]", box);
    const update = () => before.style.width = `${range.value}%`;
    range.addEventListener("input", update); update();
  });

  // 03 Liquid distortion uses a low-cost surface treatment.
  $$("[data-liquid]").forEach(tile => {
    tile.addEventListener("pointermove", event => {
      const rect = tile.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      tile.style.background = `radial-gradient(circle at ${x}% ${y}%, #efffbf, transparent 24%), linear-gradient(130deg,#253f31,#91b36a)`;
    });
    tile.addEventListener("pointerleave", () => {
      tile.style.background = "";
    });
  });

  // 04 Venom button follows the pointer with an organic accent.
  $$ (".venom-button").forEach(button => button.addEventListener("pointermove", event => {
    const rect = button.getBoundingClientRect();
    button.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    button.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }));

  // 05 Spiral Gallery
  $$("[data-spiral-next]").forEach(button => button.addEventListener("click", () => {
    const stage = $("[data-spiral]");
    const step = Number(stage.dataset.step || 0) + 1;
    stage.dataset.step = String(step % 2);
    const current = $("[data-spiral-current]", stage);
    current.textContent = String((Number(current.textContent) % 4) + 1).padStart(2, "0");
  }));

  // 06 Particle Portrait
  $$("[data-particles]").forEach(button => button.addEventListener("click", () => {
    button.classList.toggle("is-scattered");
  }));

  // 07 Image Accordion
  $$("[data-accordion]").forEach(group => $$(".accordion-panel", group).forEach(panel => {
    panel.addEventListener("click", () => {
      $$(".accordion-panel", group).forEach(item => {
        const active = item === panel;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
    });
  }));

  // 08 ASCII Animation
  const ascii = $("[data-ascii]");
  if (ascii) {
    const frames = ["  . . . . . .  \n . : + + : . \n. + # # # + .\n . : + + : . \n  . . . . . .", " . . : : . . .\n. : + # + : .\n: + # # # + :\n. : + # + : .\n . . : : . . ."];
    let frame = 0;
    ascii.textContent = frames[0];
    if (!reducedMotion) window.setInterval(() => { frame = (frame + 1) % frames.length; ascii.textContent = frames[frame]; }, 900);
  }

  // 09 3D Parallax
  $$("[data-parallax]").forEach(stage => {
    const move = (x, y) => { stage.style.transform = `perspective(600px) rotateX(${(0.5-y)*7}deg) rotateY(${(x-0.5)*7}deg)`; };
    stage.addEventListener("pointermove", e => {
      const r = stage.getBoundingClientRect(); move((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
    });
    stage.addEventListener("pointerleave", () => { stage.style.transform = ""; });
    stage.addEventListener("focus", () => stage.style.transform = "perspective(600px) rotateX(-2deg) rotateY(2deg)");
    stage.addEventListener("blur", () => stage.style.transform = "");
  });

  // 10 Dither Explosion
  $$("[data-dither]").forEach(button => button.addEventListener("click", () => {
    button.classList.toggle("is-dithered");
    button.style.backgroundSize = button.classList.contains("is-dithered") ? "15px 15px" : "";
  }));

  // 11 Dark Mode Wipe. Theme state changes immediately; overlay is decorative only.
  const themeButton = $("[data-theme-toggle]");
  if (themeButton) themeButton.addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    themeButton.setAttribute("aria-pressed", String(dark));
  });

  // 12 Number Odometer
  $$("[data-count]").forEach(button => button.addEventListener("click", () => {
    const output = $("[data-odometer]");
    const next = 84 + Math.floor(Math.random() * 900);
    output.textContent = String(next).padStart(4, "0");
  }));

  // 13 Text Decode
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789";
  $$("[data-decode]").forEach(button => button.addEventListener("click", () => {
    const finalText = "DESIGN WITH INTENT";
    if (reducedMotion) { button.textContent = finalText; return; }
    let tick = 0;
    const max = 14;
    const timer = window.setInterval(() => {
      button.textContent = finalText.split("").map((char, index) => {
        if (char === " " || index < tick / max * finalText.length) return char;
        return alphabet[Math.floor(Math.random() * alphabet.length)];
      }).join("");
      tick++;
      if (tick > max) { window.clearInterval(timer); button.textContent = finalText; }
    }, 45);
  }));

  // 14 Drag Lift: pointer drag plus keyboard arrows.
  $$("[data-drag]").forEach(tile => {
    let dragging = false, startX = 0, startY = 0, dx = 0, dy = 0;
    const render = () => tile.style.translate = `${dx}px ${dy}px`;
    tile.addEventListener("pointerdown", e => {
      dragging = true; startX = e.clientX - dx; startY = e.clientY - dy;
      tile.classList.add("is-dragging"); tile.setPointerCapture(e.pointerId);
    });
    tile.addEventListener("pointermove", e => {
      if (!dragging) return;
      dx = e.clientX - startX; dy = e.clientY - startY; render();
    });
    const stop = () => { dragging = false; tile.classList.remove("is-dragging"); };
    tile.addEventListener("pointerup", stop); tile.addEventListener("pointercancel", stop);
    tile.addEventListener("keydown", e => {
      const amount = e.shiftKey ? 20 : 8;
      if (["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)) {
        e.preventDefault();
        if (e.key === "ArrowLeft") dx -= amount;
        if (e.key === "ArrowRight") dx += amount;
        if (e.key === "ArrowUp") dy -= amount;
        if (e.key === "ArrowDown") dy += amount;
        render();
      }
      if (e.key === "Home") { dx = 0; dy = 0; render(); }
    });
  });

  // 15 Avatar Fan-Out
  $$("[data-avatars]").forEach(button => button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(expanded));
    $("[data-avatar-names]").hidden = !expanded;
  }));

  // 16 Toast Stack
  $$("[data-toast]").forEach(button => button.addEventListener("click", () => {
    const area = $("[data-toast-area]");
    const toast = document.createElement("div");
    toast.className = "toast";
    const message = document.createElement("span"); message.textContent = "Your changes are saved in this demo.";
    const close = document.createElement("button"); close.type = "button"; close.textContent = "Dismiss"; close.setAttribute("aria-label","Dismiss notification");
    close.addEventListener("click", () => toast.remove());
    toast.append(message, close); area.append(toast);
    window.setTimeout(() => toast.remove(), 5000);
  }));

  // 17 Swipe Actions: swipe is an enhancement; the button is the accessible alternative.
  $$("[data-swipe]").forEach(row => {
    let startX = null;
    row.addEventListener("pointerdown", e => { startX = e.clientX; });
    row.addEventListener("pointerup", e => {
      if (startX !== null && startX - e.clientX > 45) row.classList.add("swiped");
      if (startX !== null && e.clientX - startX > 45) row.classList.remove("swiped");
      startX = null;
    });
    $("[data-swipe-action]", row).addEventListener("click", () => {
      row.querySelector("span").textContent = "Archived in this demo";
      row.querySelector("button").disabled = true;
    });
  });

  // 18 Checkmark Draw
  $$("[data-check]").forEach(button => button.addEventListener("click", () => {
    const result = $("[data-check-result]");
    result.classList.add("is-done");
    button.textContent = "Completed";
    button.disabled = true;
  }));

  // 19 Carousel Depth
  $$("[data-carousel]").forEach(carousel => {
    let active = 0; const cards = $$(".depth-card", carousel);
    const update = () => cards.forEach((card, i) => card.classList.toggle("active", i === active));
    update();
    $("[data-carousel-prev]").addEventListener("click", () => { active = (active + cards.length - 1) % cards.length; update(); });
    $("[data-carousel-next]").addEventListener("click", () => { active = (active + 1) % cards.length; update(); });
  });

  // 20 Delete Collapse with undo.
  $$("[data-delete]").forEach(button => button.addEventListener("click", () => {
    const row = $("[data-delete-row]");
    const undo = $("[data-undo]");
    row.classList.add("is-deleted"); button.disabled = true; undo.hidden = false;
    undo.onclick = () => { row.classList.remove("is-deleted"); button.disabled = false; undo.hidden = true; };
  }));
})(); 
