/* UI, carrinho, modais e interações — sem backend */

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const cart = {
  items: JSON.parse(localStorage.getItem("saito-cart") || "[]"),
  save() {
    localStorage.setItem("saito-cart", JSON.stringify(this.items));
    this.updateUI();
  },
  add(flavor, qty = 1) {
    const existing = this.items.find((i) => i.id === flavor.id);
    if (existing) existing.qty += qty;
    else this.items.push({ id: flavor.id, name: flavor.name, price: flavor.price, qty });
    this.save();
    toast(`${flavor.name} adicionado ao carrinho!`);
  },
  remove(id) {
    this.items = this.items.filter((i) => i.id !== id);
    this.save();
  },
  changeQty(id, delta) {
    const item = this.items.find((i) => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) this.remove(id);
    else this.save();
  },
  total() {
    return this.items.reduce((s, i) => s + i.price * i.qty, 0);
  },
  count() {
    return this.items.reduce((s, i) => s + i.qty, 0);
  },
  updateUI() {
    const badge = $("#cart-count");
    if (badge) {
      const n = this.count();
      badge.textContent = n;
      badge.hidden = n === 0;
    }
    renderCart();
  },
};

function toast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("show"), 3200);
}

function formatMoney(v) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function buildMarquee() {
  const track = $("#marquee-track");
  if (!track) return;
  const items = [...MARQUEE, ...MARQUEE]
    .map((t) => `<span>${t}</span><span class="dot">◆</span>`)
    .join("");
  track.innerHTML = items + items;
}

function applySiteVideos() {
  const hero = document.querySelector(".hero-bg-video");
  if (hero && SITE_VIDEOS.hero) hero.src = SITE_VIDEOS.hero;

  const pin = document.querySelector("#video-box video");
  if (pin && SITE_VIDEOS.pin) pin.src = SITE_VIDEOS.pin;

  const footer = document.querySelector(".footer-video");
  if (footer && SITE_VIDEOS.footer) footer.src = SITE_VIDEOS.footer;
}

function buildFlavors() {
  const track = $("#flavors-track");
  const dots = $("#flavor-dots");
  if (!track) return;

  track.innerHTML = FLAVORS.map(
    (f, i) => `
    <article class="flavor-card ${f.rotation}" data-index="${i}" data-id="${f.id}" data-type="${f.type}">
      <span class="flavor-tag">${f.tag}</span>
      <img class="bg-shape" src="images/${f.color}-bg.svg" alt="" />
      <img class="elements" src="images/${f.color}-elements.webp" alt="" />
      <div class="flavor-media">
        <video class="flavor-video" src="${FLAVOR_VIDEOS[f.id]}" autoplay muted loop playsinline></video>
      </div>
      <div class="flavor-card-footer">
        <h3>${f.name}</h3>
        <p>${formatMoney(f.price)}</p>
        <button type="button" class="btn-add" data-id="${f.id}">+ Carrinho</button>
      </div>
    </article>`
  ).join("");

  if (dots) {
    dots.innerHTML = FLAVORS.map(
      (_, i) => `<button type="button" class="flavor-dot${i === 0 ? " active" : ""}" data-index="${i}" aria-label="Sabor ${i + 1}"></button>`
    ).join("");
  }

  updateFlavorPanel(0);

  track.querySelectorAll(".flavor-video").forEach((video) => {
    const fit = () => {
      video.style.width = "100%";
      video.style.height = "100%";
      video.style.objectFit = "cover";
      video.style.objectPosition = "center center";
    };
    video.addEventListener("loadedmetadata", fit, { once: true });
    if (video.readyState >= 1) fit();
  });

  track.querySelectorAll(".btn-add").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const f = FLAVORS.find((x) => x.id === btn.dataset.id);
      if (f) cart.add(f);
    });
  });
}

function updateFlavorPanel(index) {
  const f = FLAVORS[index];
  if (!f) return;
  const panel = $("#flavor-panel");
  if (!panel) return;
  const typeLabel = f.type === "brownie" ? "Brownie" : "Bonbon";
  panel.innerHTML = `
    <span class="panel-type">${typeLabel}</span>
    <span class="panel-tag">${f.tag}</span>
    <h3>${f.name}</h3>
    <div class="stars">★ ${f.rating} <small>(${f.reviews} avaliações)</small></div>
    <p class="panel-desc">${f.desc}</p>
    <ul class="panel-ingredients">${f.ingredients.map((i) => `<li>${i}</li>`).join("")}</ul>
    <div class="panel-actions">
      <span class="panel-price">${formatMoney(f.price)}</span>
      <button type="button" class="btn-primary" id="panel-order" data-id="${f.id}">Pedir agora</button>
      <button type="button" class="btn-ghost" id="panel-cart" data-id="${f.id}">Adicionar</button>
    </div>`;

  $("#panel-order")?.addEventListener("click", () => openOrderModal(f.id));
  $("#panel-cart")?.addEventListener("click", () => cart.add(f));

  $$(".flavor-dot").forEach((d, i) => d.classList.toggle("active", i === index));
  $$(".flavor-card").forEach((c, i) => c.classList.toggle("is-active", i === index));
}

function buildNutrients() {
  const list = $("#nutrients-list");
  if (!list) return;
  const items = window.matchMedia("(min-width: 768px)").matches
    ? NUTRIENTS
    : NUTRIENTS.slice(0, 3);
  list.innerHTML = items
    .map(
      (n) => `
    <div class="nutrient-item">
      <p class="amount">${n.amount}</p>
      <p>${n.label}</p>
    </div>`
    )
    .join("");
}

function buildCombos() {
  const grid = $("#combos-grid");
  if (!grid) return;
  grid.innerHTML = COMBOS.map(
    (c) => `
    <article class="combo-card ${c.featured ? "featured" : ""}">
      ${c.badge ? `<span class="combo-badge">${c.badge}</span>` : ""}
      <h3>${c.name}</h3>
      <p>${c.desc}</p>
      <ul>${c.items.map((i) => `<li>${i}</li>`).join("")}</ul>
      <div class="combo-prices">
        <span class="old">${formatMoney(c.oldPrice)}</span>
        <span class="current">${formatMoney(c.price)}</span>
      </div>
      <button type="button" class="btn-primary combo-btn" data-combo="${c.id}">Quero este combo</button>
    </article>`
  ).join("");

  grid.querySelectorAll(".combo-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const combo = COMBOS.find((c) => c.id === btn.dataset.combo);
      toast(`Coffret ${combo.name} — finalize pelo WhatsApp da Saito!`);
      openCart();
    });
  });
}

function buildProcess() {
  const el = $("#process-steps");
  if (!el) return;
  el.innerHTML = PROCESS.map(
    (p) => `
    <div class="process-step">
      <span class="process-num">${p.step}</span>
      <h3>${p.title}</h3>
      <p>${p.text}</p>
    </div>`
  ).join("");
}

function buildFAQ() {
  const el = $("#faq-list");
  if (!el) return;
  el.innerHTML = FAQ.map(
    (item, i) => `
    <div class="faq-item">
      <button type="button" class="faq-q" aria-expanded="false" data-faq="${i}">
        <span>${item.q}</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-a"><p>${item.a}</p></div>
    </div>`
  ).join("");

  el.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      $$(".faq-item").forEach((other) => {
        if (other !== item) {
          other.classList.remove("open");
          other.querySelector(".faq-q")?.setAttribute("aria-expanded", "false");
        }
      });
    });
  });
}

function buildTestimonials() {
  const box = $("#pin-box");
  if (!box) return;
  box.innerHTML = TESTIMONIALS.map(
    (c, i) => `
    <div class="vd-card" data-index="${i}">
      <video src="${c.src}" playsinline muted loop></video>
      <div class="vd-overlay">
        <strong>${c.name}</strong>
        <p>"${c.quote}"</p>
        <span>${c.city}</span>
      </div>
    </div>`
  ).join("");

  box.querySelectorAll("video").forEach((video) => {
    const card = video.closest(".vd-card");
    card.addEventListener("mouseenter", () => video.play());
    card.addEventListener("mouseleave", () => {
      video.pause();
      video.currentTime = 0;
    });
  });
}

function buildStats() {
  const el = $("#stats-grid");
  if (!el) return;
  el.innerHTML = STATS.map(
    (s, i) => `
    <div class="stat-card" data-stat="${i}">
      <span class="stat-value" data-target="${s.value}" data-suffix="${s.suffix}" data-decimals="${s.decimals || 0}">0</span>
      <span class="stat-label">${s.label}</span>
    </div>`
  ).join("");
}

function openOrderModal(flavorId) {
  const f = FLAVORS.find((x) => x.id === flavorId) || FLAVORS[0];
  const modal = $("#order-modal");
  $("#modal-body").innerHTML = `
    <button type="button" class="modal-close" id="modal-close" aria-label="Fechar">×</button>
    <h2>${f.name}</h2>
    <p>${f.desc}</p>
    <p class="modal-price">${formatMoney(f.price)}</p>
    <label>Quantidade
      <input type="number" id="modal-qty" min="1" max="20" value="1" />
    </label>
    <label>Observações
      <textarea id="modal-note" placeholder="Ex: sem nozes, embalagem presente..."></textarea>
    </label>
    <div class="modal-actions">
      <button type="button" class="btn-primary" id="modal-add">Adicionar ao carrinho</button>
      <a class="btn-whatsapp" id="modal-wa" href="#">Pedir no WhatsApp</a>
    </div>`;

  $("#modal-close").onclick = closeOrderModal;
  $("#modal-add").onclick = () => {
    const qty = parseInt($("#modal-qty").value, 10) || 1;
    cart.add(f, qty);
    closeOrderModal();
    openCart();
  };

  const note = () => $("#modal-note")?.value || "";
  const updateWa = () => {
    const qty = $("#modal-qty")?.value || 1;
    const text = encodeURIComponent(
      `Olá! Quero ${qty}x ${f.name} (${formatMoney(f.price)} cada). ${note() ? "Obs: " + note() : ""}`
    );
    $("#modal-wa").href = `https://wa.me/${BRAND.whatsapp}?text=${text}`;
  };
  $("#modal-qty")?.addEventListener("input", updateWa);
  $("#modal-note")?.addEventListener("input", updateWa);
  updateWa();

  modal.classList.add("open");
  document.body.classList.add("no-scroll");
}

function closeOrderModal() {
  $("#order-modal")?.classList.remove("open");
  document.body.classList.remove("no-scroll");
}

function renderCart() {
  const body = $("#cart-body");
  const totalEl = $("#cart-total");
  if (!body) return;

  if (!cart.items.length) {
    body.innerHTML = `<p class="cart-empty">Carrinho vazio. Escolha brownies ou bonbons no cardápio.</p>`;
    if (totalEl) totalEl.textContent = formatMoney(0);
    return;
  }

  body.innerHTML = cart.items
    .map(
      (item) => `
    <div class="cart-item" data-id="${item.id}">
      <div>
        <strong>${item.name}</strong>
        <span>${formatMoney(item.price)}</span>
      </div>
      <div class="cart-qty">
        <button type="button" data-action="minus" data-id="${item.id}">−</button>
        <span>${item.qty}</span>
        <button type="button" data-action="plus" data-id="${item.id}">+</button>
      </div>
      <button type="button" class="cart-remove" data-id="${item.id}">Remover</button>
    </div>`
    )
    .join("");

  body.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      cart.changeQty(btn.dataset.id, btn.dataset.action === "plus" ? 1 : -1);
    });
  });
  body.querySelectorAll(".cart-remove").forEach((btn) => {
    btn.addEventListener("click", () => cart.remove(btn.dataset.id));
  });

  if (totalEl) totalEl.textContent = formatMoney(cart.total());

  const wa = $("#cart-whatsapp");
  if (wa) {
    const lines = cart.items.map((i) => `${i.qty}x ${i.name}`).join(", ");
    wa.href = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(`Pedido SaitoChocolatier: ${lines}. Total: ${formatMoney(cart.total())}`)}`;
  }
}

function openCart() {
  $("#cart-drawer")?.classList.add("open");
  $("#cart-overlay")?.classList.add("active");
  document.body.classList.add("no-scroll");
  renderCart();
}

function closeCart() {
  $("#cart-drawer")?.classList.remove("open");
  $("#cart-overlay")?.classList.remove("active");
  if (!$("#order-modal")?.classList.contains("open"))
    document.body.classList.remove("no-scroll");
}

function initNav() {
  const nav = $("#main-nav");
  const toggle = $("#nav-toggle");
  const links = $("#nav-links");

  toggle?.addEventListener("click", () => {
    links?.classList.toggle("open");
    toggle.classList.toggle("active");
  });

  links?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle?.classList.remove("active");
    });
  });

  window.addEventListener("scroll", () => {
    nav?.classList.toggle("scrolled", window.scrollY > 80);
  });

  const sections = $$("section[id]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        $$(".nav-link").forEach((l) =>
          l.classList.toggle("active", l.getAttribute("href") === `#${id}`)
        );
      });
    },
    { rootMargin: "-40% 0px -45% 0px" }
  );
  sections.forEach((sec) => observer.observe(sec));
}

function initPreloader() {
  const loader = $("#preloader");
  if (!loader || typeof gsap === "undefined") return;
  const hide = () => {
    gsap.to(loader, {
      opacity: 0,
      duration: 0.6,
      delay: 0.6,
      pointerEvents: "none",
      onComplete: () => loader.remove(),
    });
  };
  if (document.readyState === "complete") hide();
  else window.addEventListener("load", hide);
}

function initScrollProgress() {
  if (typeof gsap === "undefined") return;
  gsap.to("#scroll-progress", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: {
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.3,
    },
  });
}

function initNewsletter() {
  $("#newsletter-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#newsletter-email")?.value?.trim();
    if (!email || !email.includes("@")) {
      toast("Digite um e-mail válido.");
      return;
    }
    localStorage.setItem("saito-newsletter", email);
    toast("Bem-vindo à SaitoChocolatier! Inscrição confirmada.");
    e.target.reset();
  });
}

function initCookie() {
  if (localStorage.getItem("saito-cookies")) return;
  $("#cookie-banner")?.classList.add("show");
  $("#cookie-accept")?.addEventListener("click", () => {
    localStorage.setItem("saito-cookies", "1");
    $("#cookie-banner")?.classList.remove("show");
  });
}

function initCatalogTabs() {
  $$(".catalog-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      $$(".catalog-tab").forEach((t) =>
        t.classList.toggle("active", t.dataset.filter === filter)
      );
      $$(".flavor-card").forEach((card) => {
        const match = filter === "all" || card.dataset.type === filter;
        card.classList.toggle("is-filtered-out", !match);
      });
      const idx = FLAVORS.findIndex(
        (f) => filter === "all" || f.type === filter
      );
      if (idx >= 0) updateFlavorPanel(idx);
    });
  });
}

function initFlavorSync() {
  document.addEventListener("click", (e) => {
    const dot = e.target.closest(".flavor-dot");
    if (dot) updateFlavorPanel(parseInt(dot.dataset.index, 10));
    const card = e.target.closest(".flavor-card");
    if (card && !e.target.closest(".btn-add") && !card.classList.contains("is-filtered-out")) {
      updateFlavorPanel(parseInt(card.dataset.index, 10));
    }
  });
}

function initCTAs() {
  $$("[data-scroll]").forEach((el) => {
    el.addEventListener("click", () => {
      const target = document.querySelector(el.dataset.scroll);
      target?.scrollIntoView({ behavior: "smooth" });
    });
  });

  $("#btn-cart")?.addEventListener("click", openCart);
  $("#cart-close")?.addEventListener("click", closeCart);
  $("#cart-overlay")?.addEventListener("click", closeCart);
  $("#order-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "order-modal") closeOrderModal();
  });
  $("#back-top")?.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );

  window.addEventListener("scroll", () => {
    $("#back-top")?.classList.toggle("visible", window.scrollY > 400);
  });

}

function initLenis() {
  if (typeof Lenis === "undefined") return;
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

function initApp() {
  applySiteVideos();
  buildMarquee();
  buildFlavors();
  buildNutrients();
  buildCombos();
  buildProcess();
  buildFAQ();
  buildTestimonials();
  buildStats();
  cart.updateUI();
  initNav();
  initPreloader();
  initScrollProgress();
  initNewsletter();
  initCookie();
  initCatalogTabs();
  initFlavorSync();
  initCTAs();
  initLenis();
}

document.addEventListener("DOMContentLoaded", initApp);
