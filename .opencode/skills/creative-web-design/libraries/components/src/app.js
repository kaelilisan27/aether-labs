(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 01 Responsive navigation
  const menu = $("[data-menu]"), nav = $("[data-nav]");
  menu?.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open)); nav.classList.toggle("open", open);
  });
  $$(".nav a, .nav button").forEach(el => el.addEventListener("click", () => {
    nav.classList.remove("open"); menu?.setAttribute("aria-expanded", "false");
  }));

  // 02 Hero composition: restrained pointer tilt.
  const art = $("[data-hero-art]");
  if (art && !reduce && matchMedia("(pointer:fine)").matches) {
    art.addEventListener("pointermove", e => {
      const r = art.getBoundingClientRect();
      art.style.transform = `perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*5}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*4}deg)`;
    });
    art.addEventListener("pointerleave", () => art.style.transform = "");
  }

  // 03 Interactive card selection
  $$("[data-select-grid]").forEach(grid => $$(".select-card", grid).forEach(card => card.addEventListener("click", () => {
    $$(".select-card", grid).forEach(item => {
      const active = item === card; item.classList.toggle("selected", active); item.setAttribute("aria-pressed", String(active));
    });
  })));

  // 04 Custom cursor only on fine pointer devices.
  const dot = $(".cursor-dot");
  if (dot && !reduce && matchMedia("(pointer:fine)").matches) {
    document.addEventListener("pointermove", e => { dot.style.left = `${e.clientX}px`; dot.style.top = `${e.clientY}px`; dot.classList.add("visible"); });
    document.addEventListener("pointerleave", () => dot.classList.remove("visible"));
    $$("[data-cursor-demo]").forEach(target => {
      target.addEventListener("pointerenter", () => { dot.style.width = "34px"; dot.style.height = "34px"; });
      target.addEventListener("pointerleave", () => { dot.style.width = ""; dot.style.height = ""; });
    });
  }

  // 05 Scroll storytelling with IntersectionObserver.
  const storyItems = $$(".story-demo > div:not(.story-line)");
  if ("IntersectionObserver" in window && !reduce) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    }), {threshold:.5});
    storyItems.forEach(item => observer.observe(item));
  } else storyItems.forEach(item => item.classList.add("is-visible"));

  // 06 Page transition preview.
  $$("[data-transition]").forEach(button => button.addEventListener("click", () => {
    const screen = $("[data-transition-screen]"); screen.classList.remove("active"); void screen.offsetWidth; screen.classList.add("active");
  }));

  // 08 Modal and command panel.
  const modal = $("[data-modal]"), opener = $$("[data-open-modal]"), closeButtons = $$("[data-close-modal]");
  let previousFocus = null;
  const openModal = () => {
    previousFocus = document.activeElement; modal.hidden = false; document.body.classList.add("modal-open");
    $("[data-close-modal]", modal)?.focus();
  };
  const closeModal = () => {
    modal.hidden = true; document.body.classList.remove("modal-open"); previousFocus?.focus();
  };
  opener.forEach(button => button.addEventListener("click", openModal));
  closeButtons.forEach(button => button.addEventListener("click", closeModal));
  modal?.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  $$("[data-modal-link]").forEach(link => link.addEventListener("click", closeModal));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openModal(); }
    if (modal && !modal.hidden && e.key === "Tab") {
      const focusables = $$("a,button", modal).filter(el => !el.disabled);
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // 09 Local form validation only. No data is transmitted.
  $$("[data-form]").forEach(form => form.addEventListener("submit", e => {
    e.preventDefault();
    const email = $("#sample-email", form), topic = $("#sample-topic", form), feedback = $("[data-form-feedback]", form);
    if (!email.value.trim() || !email.validity.valid || !topic.value) {
      feedback.textContent = "Please enter a valid email address and choose a project type.";
      feedback.className = "form-feedback error";
      (!email.value.trim() || !email.validity.valid ? email : topic).focus();
      return;
    }
    feedback.textContent = "Details look complete. This demo has not sent or stored anything.";
    feedback.className = "form-feedback success";
  }));
})();