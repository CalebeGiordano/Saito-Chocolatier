gsap.registerPlugin(ScrollTrigger);

const mq = {
  md: window.matchMedia("(min-width: 768px)"),
  lg: window.matchMedia("(min-width: 1024px)"),
  xl: window.matchMedia("(min-width: 1280px)"),
};

function splitChars(selector) {
  document.querySelectorAll(selector).forEach((el) => {
    if (el.querySelector(".char")) return;
    const text = el.textContent;
    el.innerHTML = text
      .split("")
      .map((c) => `<span class="char">${c === " " ? "&nbsp;" : c}</span>`)
      .join("");
  });
}

function splitWords(selector) {
  document.querySelectorAll(selector).forEach((el) => {
    if (el.querySelector(".word")) return;
    const text = el.textContent.trim();
    el.innerHTML = text
      .split(/\s+/)
      .map((w) => `<span class="word">${w}</span>`)
      .join(" ");
  });
}

function initHero() {
  splitChars(".hero-title");

  const tl = gsap.timeline({ delay: 1.2 });
  tl.from(".hero-brand-seal", {
    scale: 0.5,
    opacity: 0,
    duration: 0.9,
    ease: "back.out(1.6)",
  }).to(".hero-content", { opacity: 1, y: 0, ease: "power1.inOut" }, "-=0.5")
    .to(
      ".hero-text-scroll",
      {
        duration: 1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.out",
      },
      "-=0.5"
    )
    .from(
      ".hero-title .char",
      { yPercent: 200, stagger: 0.02, ease: "power2.out" },
      "-=0.5"
    )
    .from(".hero-badge", { opacity: 0, y: 20, stagger: 0.1 }, "-=0.3");

  gsap.to(".hero-container", {
    rotate: 7,
    scale: 0.9,
    yPercent: 30,
    ease: "power1.inOut",
    scrollTrigger: {
      trigger: ".hero-container",
      start: "1% top",
      end: "bottom top",
      scrub: true,
    },
  });

  gsap.to(".scroll-hint", {
    y: 12,
    repeat: -1,
    yoyo: true,
    duration: 1.2,
    ease: "sine.inOut",
  });
}

function initMessage() {
  splitWords(".first-message");
  splitWords(".second-message");
  splitWords(".message-paragraph");

  gsap.to(".first-message .word", {
    color: "#faeade",
    ease: "power1.in",
    stagger: 1,
    scrollTrigger: {
      trigger: ".message-content",
      start: "top center",
      end: "30% center",
      scrub: true,
    },
  });

  gsap.to(".second-message .word", {
    color: "#faeade",
    ease: "power1.in",
    stagger: 1,
    scrollTrigger: {
      trigger: ".second-message",
      start: "top center",
      end: "bottom center",
      scrub: true,
    },
  });

  gsap.to(".msg-text-scroll", {
    duration: 0.8,
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    ease: "circ.inOut",
    scrollTrigger: {
      trigger: ".msg-text-scroll",
      start: "top 60%",
      toggleActions: "play play reverse reverse",
    },
  });

  gsap.from(".message-paragraph .word", {
    yPercent: 300,
    rotate: 3,
    ease: "power1.inOut",
    duration: 1,
    stagger: 0.01,
    scrollTrigger: { trigger: ".message-paragraph", start: "top center" },
  });
}

function initFlavorSection() {
  splitChars(".first-text-split h1");
  splitChars(".second-text-split h1");

  gsap.from(".first-text-split .char", {
    yPercent: 200,
    stagger: 0.02,
    ease: "power1.inOut",
    scrollTrigger: {
      trigger: ".flavor-section",
      start: "top 30%",
      toggleActions: "play play reverse reverse",
    },
  });

  gsap.to(".flavor-text-scroll", {
    duration: 1,
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    scrollTrigger: {
      trigger: ".flavor-section",
      start: "top 10%",
      toggleActions: "play play reverse reverse",
    },
  });

  gsap.from(".second-text-split .char", {
    yPercent: 200,
    stagger: 0.02,
    ease: "power1.inOut",
    scrollTrigger: {
      trigger: ".flavor-section",
      start: "top 1%",
      toggleActions: "play play reverse reverse",
    },
  });

  gsap.from("#flavor-panel", {
    opacity: 0,
    x: -40,
    duration: 0.8,
    scrollTrigger: { trigger: ".flavor-section", start: "top 60%" },
  });

  if (!mq.md.matches) return;

  const slider = document.getElementById("flavor-slider");
  if (!slider) return;
  const scrollAmount = slider.scrollWidth - window.innerWidth;
  const isLg = mq.lg.matches || mq.xl.matches;
  const endVal = isLg
    ? `+=${scrollAmount + 1500}px`
    : `+=${scrollAmount - 1800}px`;
  const xVal = isLg ? -(scrollAmount + 1500) : -(scrollAmount - 1800);

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".flavor-section",
      start: "20% top",
      end: endVal,
      scrub: true,
      pin: true,
    },
  });

  tl.to(".flavor-section", { x: xVal });

  if (mq.xl.matches) {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: ".flavor-section",
          start: "10% top",
          end: "bottom 80%",
          scrub: true,
        },
      })
      .to(".first-text-split", { xPercent: -30, ease: "power1.inOut" })
      .to(".flavor-text-scroll", { xPercent: -22, ease: "power1.inOut" }, "<")
      .to(".second-text-split", { xPercent: -10, ease: "power1.inOut" }, "<");
  }
}

function initQuality() {
  splitChars(".quality-title");
  splitWords(".quality-desc");

  gsap.from(".quality-title .char", {
    yPercent: 200,
    stagger: 0.02,
    ease: "power1.inOut",
    scrollTrigger: {
      trigger: ".quality-section",
      start: "top 55%",
      toggleActions: "play play reverse reverse",
    },
  });

  gsap.from(".quality-desc .word", {
    yPercent: 200,
    stagger: 0.02,
    ease: "power1.inOut",
    scrollTrigger: {
      trigger: ".quality-section",
      start: "top 45%",
      toggleActions: "play play reverse reverse",
    },
  });

  gsap.from(".quality-highlight", {
    scale: 0.8,
    opacity: 0,
    duration: 0.6,
    scrollTrigger: {
      trigger: ".quality-section",
      start: "top 50%",
      toggleActions: "play play reverse reverse",
    },
  });
}

function initBenefits() {
  [10, 17, 24, 31].forEach((start, i) => {
    const classes = [
      "first-title",
      "second-title",
      "third-title",
      "fourth-title",
    ];
    const pul = mq.md.matches ? 7 : 2;
    gsap.to(`.${classes[i]}`, {
      duration: 1,
      opacity: 1,
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      ease: "circ.out",
      scrollTrigger: {
        trigger: ".benefit-section",
        start: `${start + pul}% 90%`,
        end: `${start + pul + 10}% 90%`,
        scrub: 0.5,
      },
    });
  });

  const pinTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".vd-pin-section",
      start: "-15% top",
      end: "200% bottom",
      scrub: 1.5,
      pin: true,
    },
  });

  if (mq.md.matches) {
    pinTl.to("#video-box", {
      duration: 5,
      clipPath: "circle(100% at 50% 50%)",
      ease: "power1.inOut",
    });
  }
  pinTl.to("#video-box", { duration: 10 });
}

function initTestimonials() {
  const startPoint = mq.md.matches ? 200 : 0;
  const cardStart = mq.md.matches ? "-10% bottom" : "20% bottom";

  gsap.to(".testimonials-section", {
    marginTop: "-190vh",
    scrollTrigger: {
      trigger: ".testimonials-section",
      start: `-${startPoint}% bottom`,
      scrub: true,
    },
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".testimonials-section",
      start: "top bottom",
      end: "200% top",
      scrub: true,
    },
  });

  tl.to(".t-first", { xPercent: 70 })
    .to(".t-second", { xPercent: 25 }, "<")
    .to(".t-third", { xPercent: -50 }, "<");

  gsap.timeline({
    scrollTrigger: {
      trigger: ".testimonials-section",
      start: cardStart,
      end: "+=300px",
      scrub: 1.5,
      pin: true,
    },
  }).from(".vd-card", {
    yPercent: 150,
    stagger: 0.2,
    ease: "power1.inOut",
  });
}

function initExtras() {
  gsap.utils.toArray(".process-step").forEach((step, i) => {
    gsap.from(step, {
      opacity: 0,
      y: 60,
      duration: 0.8,
      delay: i * 0.1,
      scrollTrigger: { trigger: step, start: "top 88%" },
    });
  });

  gsap.utils.toArray(".combo-card").forEach((card, i) => {
    gsap.from(card, {
      opacity: 0,
      y: 50,
      scale: 0.95,
      duration: 0.7,
      delay: i * 0.12,
      scrollTrigger: { trigger: card, start: "top 90%" },
    });
  });

  gsap.utils.toArray(".faq-item").forEach((item, i) => {
    gsap.from(item, {
      opacity: 0,
      x: i % 2 === 0 ? -30 : 30,
      duration: 0.6,
      scrollTrigger: { trigger: item, start: "top 92%" },
    });
  });

  gsap.from(".cta-banner-inner", {
    scale: 0.9,
    opacity: 0,
    duration: 1,
    scrollTrigger: { trigger: ".cta-banner", start: "top 80%" },
  });

  document.querySelectorAll(".stat-card").forEach((card) => {
    const valEl = card.querySelector(".stat-value");
    const target = parseFloat(valEl.dataset.target);
    const suffix = valEl.dataset.suffix || "";
    const decimals = parseInt(valEl.dataset.decimals, 10) || 0;

    ScrollTrigger.create({
      trigger: card,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(
          { v: 0 },
          {
            v: target,
            duration: 2,
            ease: "power2.out",
            onUpdate: function () {
              const n = this.targets()[0].v;
              valEl.textContent =
                (decimals ? n.toFixed(decimals) : Math.floor(n)) + suffix;
            },
          }
        );
      },
    });
  });
}

function init() {
  initHero();
  initMessage();
  initFlavorSection();
  initQuality();
  initBenefits();
  initTestimonials();
  initExtras();
  ScrollTrigger.refresh();
}

window.addEventListener("load", () => {
  setTimeout(init, 100);
});
window.addEventListener("resize", () => ScrollTrigger.refresh());
