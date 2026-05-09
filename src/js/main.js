const portfolioItems = [
  { src: "./src/Assets/projeto-sala.png", alt: "Sala integrada com materiais naturais" },
  { src: "./src/Assets/projeto-biblioteca.png", alt: "Biblioteca residencial com marcenaria autoral" },
  { src: "./src/Assets/projeto-cozinha.png", alt: "Cozinha escultural com iluminacao indireta" },
  { src: "./src/Assets/projeto-banheiro.png", alt: "Banheiro com composicao mineral contemporanea" },
  { src: "./src/Assets/projeto-quarto.png", alt: "Suite principal com atmosfera intimista" },
  { src: "./src/Assets/projeto-terracota.png", alt: "Espaco de convivio com tons terrosos" },
  { src: "./src/Assets/projeto-sala-2.png", alt: "Estar social com linguagem arquitetonica limpa" }
];

function setupMenu() {
  const menu = document.getElementById("mobile-menu");
  const openButton = document.querySelector(".menu-toggle");
  const closeButton = document.querySelector(".menu-close");
  const links = menu.querySelectorAll("a");

  function openMenu() {
    menu.hidden = false;
    document.body.style.overflow = "hidden";
    openButton.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    menu.hidden = true;
    document.body.style.overflow = "";
    openButton.setAttribute("aria-expanded", "false");
  }

  openButton.addEventListener("click", openMenu);
  closeButton.addEventListener("click", closeMenu);
  links.forEach((link) => link.addEventListener("click", closeMenu));
}

function setupReveal() {
  const nodes = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.22 }
  );

  nodes.forEach((node) => observer.observe(node));
}

function renderPortfolio() {
  const loadingNode = document.getElementById("portfolio-loading");
  const gridNode = document.getElementById("portfolio-grid");
  const errorNode = document.getElementById("portfolio-error");
  const emptyNode = document.getElementById("portfolio-empty");

  setTimeout(() => {
    loadingNode.hidden = true;

    if (!portfolioItems.length) {
      emptyNode.hidden = false;
      return;
    }

    try {
      const markup = portfolioItems
        .map(
          (item) => `
            <figure class="portfolio-card">
              <img src="${item.src}" alt="${item.alt}" loading="lazy" />
            </figure>
          `
        )
        .join("");

      gridNode.innerHTML = markup;
      gridNode.hidden = false;
    } catch (error) {
      errorNode.hidden = false;
    }
  }, 900);
}

function setupForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const errors = {
      name: name.length < 3 ? "Informe seu nome completo." : "",
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Digite um email valido.",
      message: message.length < 20 ? "Descreva o projeto com pelo menos 20 caracteres." : ""
    };

    Object.entries(errors).forEach(([field, value]) => {
      const errorNode = document.querySelector(`[data-error-for="${field}"]`);
      errorNode.textContent = value;
    });

    const hasError = Object.values(errors).some(Boolean);
    if (hasError) {
      feedback.textContent = "Revise os campos destacados para continuar.";
      feedback.style.color = "#ffb4ab";
      return;
    }

    feedback.textContent = "Briefing enviado com sucesso. Nossa equipe retornara em ate 1 dia util.";
    feedback.style.color = "#f2ca50";
    form.reset();
  });
}

function setupScrollVideoMotion() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targets = [
    {
      video: document.querySelector(".hero-video"),
      section: document.querySelector(".hero"),
      maxShift: 90,
      baseScale: 1.08
    },
    {
      video: document.querySelector(".process-video-frame video"),
      section: document.querySelector(".process-video-frame"),
      maxShift: 60,
      baseScale: 1.06
    }
  ].filter((item) => item.video && item.section);

  if (!targets.length) return;

  targets.forEach(({ video }) => {
    video.pause();
    video.loop = false;
    video.playbackRate = 0;
  });

  let ticking = false;

  function updateMotion() {
    const viewportHeight = window.innerHeight || 1;

    targets.forEach(({ video, section, maxShift, baseScale }) => {
      const rect = section.getBoundingClientRect();
      const totalTravel = viewportHeight + rect.height;
      const progressRaw = (viewportHeight - rect.top) / totalTravel;
      const progress = Math.max(0, Math.min(1, progressRaw));
      const signed = progress * 2 - 1;
      const translateY = signed * maxShift;
      const scale = baseScale - Math.abs(signed) * 0.03;

      video.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;

      if (Number.isFinite(video.duration) && video.duration > 0) {
        const nextTime = progress * video.duration * 0.98;
        if (Math.abs(video.currentTime - nextTime) > 0.03) {
          video.currentTime = nextTime;
        }
      }
    });

    ticking = false;
  }

  function onScrollOrResize() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateMotion);
  }

  targets.forEach(({ video }) => {
    video.addEventListener("loadedmetadata", onScrollOrResize, { once: true });
  });

  updateMotion();
  window.addEventListener("scroll", onScrollOrResize, { passive: true });
  window.addEventListener("resize", onScrollOrResize);
}

setupMenu();
setupReveal();
renderPortfolio();
setupForm();
setupScrollVideoMotion();
