document.documentElement.classList.add("js");

const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const navLinks = document.querySelector(".nav-links");
const languageToggle = document.querySelector("[data-language-toggle]");
const installButton = document.querySelector("[data-install-button]");
const parallaxItems = [...document.querySelectorAll("[data-parallax]")];
const videos = [...document.querySelectorAll("video")];
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const LANGUAGE_STORAGE_KEY = "maison-solene-language";
let ticking = false;
let deferredInstallPrompt = null;

const translations = {
  en: {
    "meta.title": "Maison Solène - Non-alcoholic botanical aperitif",
    "meta.description": "Conceptual landing page for Maison Solène, a French non-alcoholic botanical aperitif.",
    "meta.shareDescription": "Conceptual portfolio landing page for a French non-alcoholic botanical aperitif.",
    "meta.imageAlt": "Maison Solène bottle on pale stone with a glass and Mediterranean light.",
    "brand.homeAria": "Maison Solène home",
    "nav.aria": "Main navigation",
    "nav.ritual": "Ritual",
    "nav.composition": "Composition",
    "nav.taste": "Taste",
    "nav.sharing": "Sharing",
    "nav.launch": "Launch",
    "language.switchAria": "Switch site to French",
    "menu.open": "Open menu",
    "menu.close": "Close menu",
    "app.install": "Install",
    "header.cta": "Notify me",
    "hero.kicker": "The non-alcoholic botanical aperitif",
    "hero.title": "Sunlight, served without alcohol.",
    "hero.copy": "A French aperitif made with plants and fruits, designed for tables that keep the evening going.",
    "hero.proofsAria": "Product proofs",
    "hero.proof.alcohol": "0% alcohol",
    "hero.proof.sugar": "No added sugar",
    "hero.proof.france": "Made in France",
    "hero.primaryCta": "Notify me for launch",
    "hero.secondaryCta": "Discover the ritual",
    "image.hero": "Maison Solène bottle on pale stone with a glass and Mediterranean light.",
    "proofBand.aria": "Maison Solène product proofs",
    "proofBand.botanical": "Botanical",
    "proofBand.dry": "Dry",
    "proofBand.french": "French",
    "proofBand.chilled": "Serve well chilled",
    "ritual.label": "The ritual",
    "ritual.title": "A solar presence at the center of the table.",
    "ritual.copy": "Maison Solène keeps the ceremony of the aperitif: the bottle placed at the center, the glass catching the light, the first botanical, fruit-led sip.",
    "ritual.link": "Receive the launch invitation",
    "image.label": "Close-up of the textured Maison Solène label and amber reflections.",
    "composition.label": "Inside the bottle",
    "composition.title": "Plants, fruits, a clean finish.",
    "composition.copy": "A base of plants and fruits, shaped to preserve the gesture of the aperitif: a botanical opening, a measured roundness, then a dry finish that keeps the table light.",
    "composition.fact.alcohol": "Alcohol",
    "composition.fact.format": "Aperitif format",
    "composition.fact.france": "Made in France",
    "image.service": "Maison Solène served over ice with olives, fresh cheese, rosemary and citrus zest.",
    "service.label": "The Solène taste",
    "service.title": "Summer light, with structure.",
    "service.copy": "Maison Solène is served like a grown-up aperitif: cold, luminous, with enough structure to accompany the start of a meal without weighing it down.",
    "service.notesAria": "Tasting notes",
    "service.note1.title": "Botanical freshness",
    "service.note1.copy": "A clean botanical opening, designed to wake the palate.",
    "service.note2.title": "Fruit-led roundness",
    "service.note2.copy": "A supple mid-palate, without tipping into sugar.",
    "service.note3.title": "Dry finish",
    "service.note3.copy": "A clear, aperitif-style finish that invites conversation.",
    "service.ritual.title": "The serving ritual",
    "service.ritual.step1": "Serve well chilled.",
    "service.ritual.step2": "Pour over a large ice cube.",
    "service.ritual.step3": "Add a rosemary sprig or a citrus zest.",
    "service.ritual.end": "Then let the glass catch the light of the table.",
    "moments.label": "Solène moments",
    "moments.title": "The first glasses taste like evening.",
    "image.moments": "Sunset aperitif table with Maison Solène bottle, glasses and sharing plates.",
    "image.darkStill": "Nocturnal Maison Solène still life on dark stone with a glass, ice, rosemary and copper reflections.",
    "image.terrace": "Maison Solène bottle on a bright Mediterranean terrace with a sea view.",
    "order.label": "Maison Solène",
    "order.title": "The first glasses begin here.",
    "order.copy": "Receive first availability, pairing ideas and priority access to the Maison Solène launch.",
    "form.label": "Your email address",
    "form.placeholder": "you@example.com",
    "form.button": "Preview demo state",
    "form.loading": "Checking...",
    "form.note": "Portfolio demo: this form is not connected and does not collect emails.",
    "form.demo": "Demo only: this portfolio form is not connected to an email service, so no address is collected or saved.",
    "footer.aria": "Maison Solène footer",
    "footer.tagline": "Conceptual portfolio project for a non-alcoholic botanical aperitif.",
    "footer.linksAria": "Maison Solène project information",
    "footer.concept": "Concept project made for a portfolio",
    "footer.github": "View source code",
  },
  fr: {
    "meta.title": "Maison Solène - Apéritif botanique sans alcool",
    "meta.description": "Landing page conceptuelle pour Maison Solène, un apéritif botanique sans alcool français.",
    "meta.shareDescription": "Projet conceptuel de portfolio pour un apéritif botanique sans alcool français.",
    "meta.imageAlt": "Bouteille Maison Solène sur pierre claire, avec verre et lumière méditerranéenne.",
    "brand.homeAria": "Maison Solène accueil",
    "nav.aria": "Navigation principale",
    "nav.ritual": "Rituel",
    "nav.composition": "Composition",
    "nav.taste": "Goût",
    "nav.sharing": "Partage",
    "nav.launch": "Lancement",
    "language.switchAria": "Passer le site en anglais",
    "menu.open": "Ouvrir le menu",
    "menu.close": "Fermer le menu",
    "app.install": "Installer",
    "header.cta": "Être prévenu",
    "hero.kicker": "L’apéritif botanique sans alcool",
    "hero.title": "Le soleil, servi sans alcool.",
    "hero.copy": "Un apéritif français à base de plantes et de fruits, pensé pour les tables qui prolongent le soir.",
    "hero.proofsAria": "Preuves produit",
    "hero.proof.alcohol": "0 % alcool",
    "hero.proof.sugar": "Sans sucres ajoutés",
    "hero.proof.france": "Élaboré en France",
    "hero.primaryCta": "Être prévenu du lancement",
    "hero.secondaryCta": "Découvrir le rituel",
    "image.hero": "Bouteille Maison Solène sur pierre claire, avec verre et lumière méditerranéenne.",
    "proofBand.aria": "Preuves Maison Solène",
    "proofBand.botanical": "Botanique",
    "proofBand.dry": "Sec",
    "proofBand.french": "Français",
    "proofBand.chilled": "À servir très frais",
    "ritual.label": "Le rituel",
    "ritual.title": "Une présence solaire au centre de la table.",
    "ritual.copy": "Maison Solène garde le cérémonial de l’apéritif : la bouteille que l’on pose, le verre qui capte la lumière, la première gorgée végétale et fruitée.",
    "ritual.link": "Recevoir l’invitation de lancement",
    "image.label": "Gros plan sur l’étiquette texturée Maison Solène et ses reflets ambrés.",
    "composition.label": "Dans la bouteille",
    "composition.title": "Des plantes, des fruits, une finale nette.",
    "composition.copy": "Une base de plantes et de fruits, travaillée pour garder le geste de l’apéritif : une attaque végétale, une rondeur juste, puis une finale sèche qui laisse la table légère.",
    "composition.fact.alcohol": "Alcool",
    "composition.fact.format": "Format apéritif",
    "composition.fact.france": "Élaboré en France",
    "image.service": "Verre Maison Solène sur glace, servi avec olives, fromage frais, romarin et zeste d’agrume.",
    "service.label": "Le goût Solène",
    "service.title": "Une lumière d’été, avec de la tenue.",
    "service.copy": "Maison Solène se sert comme un apéritif adulte : frais, lumineux, avec assez de structure pour accompagner le début du repas sans l’alourdir.",
    "service.notesAria": "Notes de dégustation",
    "service.note1.title": "Fraîcheur végétale",
    "service.note1.copy": "Une ouverture botanique nette, pensée pour réveiller le palais.",
    "service.note2.title": "Rondeur fruitée",
    "service.note2.copy": "Un milieu de bouche souple, sans basculer vers le sucre.",
    "service.note3.title": "Finale sèche",
    "service.note3.copy": "Une fin claire, plus apéritive que désaltérante, qui appelle la conversation.",
    "service.ritual.title": "Le rituel de service",
    "service.ritual.step1": "Servez très frais.",
    "service.ritual.step2": "Versez sur une grande glace.",
    "service.ritual.step3": "Ajoutez une branche de romarin ou un zeste d’agrume.",
    "service.ritual.end": "Puis laissez le verre prendre la lumière de la table.",
    "moments.label": "Moments Solène",
    "moments.title": "Les premiers verres ont le goût du soir.",
    "image.moments": "Table d’apéritif au coucher du soleil avec bouteille Maison Solène, verres et assiettes à partager.",
    "image.darkStill": "Still life nocturne Maison Solène sur pierre sombre avec verre, glace, romarin et reflets cuivrés.",
    "image.terrace": "Bouteille Maison Solène sur une terrasse méditerranéenne lumineuse avec vue sur la mer.",
    "order.label": "Maison Solène",
    "order.title": "Les premiers verres commencent ici.",
    "order.copy": "Recevez les premières disponibilités, des idées d’accords et un accès prioritaire au lancement de Maison Solène.",
    "form.label": "Votre adresse email",
    "form.placeholder": "vous@exemple.fr",
    "form.button": "Voir l’état démo",
    "form.loading": "Vérification...",
    "form.note": "Démo portfolio : ce formulaire n’est pas connecté et ne collecte aucune adresse email.",
    "form.demo": "Démo uniquement : ce formulaire de portfolio n’est connecté à aucun service email, aucune adresse n’est collectée ni enregistrée.",
    "footer.aria": "Pied de page Maison Solène",
    "footer.tagline": "Projet conceptuel de portfolio pour un apéritif botanique sans alcool.",
    "footer.linksAria": "Informations du projet Maison Solène",
    "footer.concept": "Projet conceptuel réalisé pour un portfolio",
    "footer.github": "Voir le code source",
  },
};

function getStoredLanguage() {
  try {
    const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return storedLanguage === "fr" || storedLanguage === "en" ? storedLanguage : "en";
  } catch {
    return "en";
  }
}

let currentLanguage = getStoredLanguage();

function t(key) {
  return translations[currentLanguage]?.[key] || translations.en[key] || "";
}

function setMetaContent(selector, value) {
  const element = document.querySelector(selector);
  if (element && value) {
    element.setAttribute("content", value);
  }
}

function updateMenuLabel() {
  if (!menuButton) return;
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-label", t(isOpen ? "menu.close" : "menu.open"));
}

function applyLanguage(language) {
  currentLanguage = language === "fr" ? "fr" : "en";
  document.documentElement.lang = currentLanguage;
  document.title = t("meta.title");

  setMetaContent("meta[name='description']", t("meta.description"));
  setMetaContent("meta[property='og:title']", t("meta.title"));
  setMetaContent("meta[property='og:description']", t("meta.shareDescription"));
  setMetaContent("meta[property='og:image:alt']", t("meta.imageAlt"));
  setMetaContent("meta[property='og:locale']", currentLanguage === "fr" ? "fr_FR" : "en_US");
  setMetaContent("meta[name='twitter:title']", t("meta.title"));
  setMetaContent("meta[name='twitter:description']", t("meta.shareDescription"));

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (key) element.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
    const pairs = element.dataset.i18nAttr?.split(";") || [];
    for (const pair of pairs) {
      const [attribute, key] = pair.split(":").map((item) => item.trim());
      if (attribute && key) element.setAttribute(attribute, t(key));
    }
  });

  if (languageToggle) {
    languageToggle.textContent = currentLanguage === "en" ? "FR" : "EN";
  }

  updateMenuLabel();

  const formButton = document.querySelector("[data-demo-form-button]");
  if (formButton) {
    formButton.textContent = formButton.classList.contains("is-loading") ? t("form.loading") : t("form.button");
  }

  const formStatus = document.querySelector("[data-form-status]");
  const messageKey = formStatus?.dataset.messageKey;
  if (formStatus && messageKey) {
    formStatus.textContent = t(messageKey);
  }

  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLanguage);
  } catch {
    // Language persistence is optional; the switch still works without storage.
  }
}

function setHeaderState() {
  header?.classList.toggle("is-scrolled", window.scrollY > 18);
}

function closeMenu() {
  menuButton?.setAttribute("aria-expanded", "false");
  updateMenuLabel();
  header?.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

applyLanguage(currentLanguage);
setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

languageToggle?.addEventListener("click", () => {
  applyLanguage(currentLanguage === "en" ? "fr" : "en");
});

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  updateMenuLabel();
  header?.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navLinks?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    closeMenu();
  }
});

document.addEventListener("click", (event) => {
  if (!header?.classList.contains("is-open")) return;
  if (event.target instanceof Node && header.contains(event.target)) return;
  closeMenu();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

function updateParallax() {
  ticking = false;
  if (prefersReduced || !hasFinePointer || parallaxItems.length === 0) return;

  const viewportCenter = window.innerHeight / 2;
  for (const element of parallaxItems) {
    const speed = Number(element.dataset.parallax || 0);
    const rect = element.getBoundingClientRect();
    const elementCenter = rect.top + rect.height / 2;
    const y = (viewportCenter - elementCenter) * speed;
    element.style.setProperty("--parallax-y", `${Math.max(-42, Math.min(42, y))}px`);
  }
}

function requestParallax() {
  if (!ticking) {
    ticking = true;
    window.requestAnimationFrame(updateParallax);
  }
}

if (!prefersReduced && hasFinePointer && parallaxItems.length > 0) {
  updateParallax();
  window.addEventListener("scroll", requestParallax, { passive: true });
  window.addEventListener("resize", requestParallax, { passive: true });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".reveal-on-scroll").forEach((element) => {
  revealObserver.observe(element);
});

if (videos.length > 0) {
  const videoObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = entry.target;
        if (!(video instanceof HTMLVideoElement)) continue;

        if (entry.isIntersecting && !prefersReduced) {
          video.play().catch(() => {
            video.pause();
          });
        } else {
          video.pause();
        }
      }
    },
    { threshold: 0.38 }
  );

  videos.forEach((video) => {
    video.pause();
    videoObserver.observe(video);
  });
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (installButton) {
    installButton.hidden = false;
  }
});

installButton?.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;

  installButton.disabled = true;
  try {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
  } finally {
    deferredInstallPrompt = null;
    installButton.hidden = true;
    installButton.disabled = false;
  }
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  if (installButton) {
    installButton.hidden = true;
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {
      // The site remains fully usable if service worker registration is unavailable.
    });
  });
}

const signupForm = document.querySelector(".signup-form");
const demoFormButton = document.querySelector("[data-demo-form-button]");

function setFormState(form, state, messageKey) {
  const button = form.querySelector("[data-demo-form-button]");
  const status = form.querySelector("[data-form-status]");
  const input = form.querySelector("input[type='email']");

  if (button) {
    button.classList.toggle("is-loading", state === "loading");
    button.disabled = state === "loading";
    button.textContent = state === "loading" ? t("form.loading") : t("form.button");
  }

  if (status) {
    status.dataset.messageKey = messageKey || "";
    status.textContent = messageKey ? t(messageKey) : "";
    status.classList.toggle("is-error", state === "error");
    status.classList.toggle("is-success", state === "success");
    status.classList.toggle("is-info", state === "info");
  }

  if (input) {
    input.setAttribute("aria-invalid", state === "error" ? "true" : "false");
  }
}

signupForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  setFormState(form, "info", "form.demo");
});

demoFormButton?.addEventListener("click", () => {
  if (!signupForm) return;
  setFormState(signupForm, "info", "form.demo");
});
