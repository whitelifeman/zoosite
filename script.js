// Отправка заявки в личный Telegram Виктории
const leadForm = document.querySelector('#lead-form');
const formHint = document.querySelector('#form-hint');

if (leadForm) {
  leadForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = new FormData(leadForm);

    const message = [
      'Здравствуйте, Виктория! Хочу воспользоваться услугами зооняни.',
      '',
      `Имя: ${data.get('name')}`,
      `Питомец: ${data.get('pet')}`,
      `Услуга: ${data.get('service')}`,
      `Детали: ${data.get('details') || 'Не указаны'}`
    ].join('\n');

    const telegramUrl =
      'https://t.me/doctorviyur?text=' + encodeURIComponent(message);

    window.open(telegramUrl, '_blank', 'noopener,noreferrer');

    formHint.textContent =
      'Telegram открыт. Проверьте заявку и нажмите «Отправить».';
  });
}



/* VIKTORIA — плавная смена фотографий */
(() => {
  const init = () => {
    const root = document.querySelector(".pet-carousel");
    if (!root || root.dataset.ready) return;
    root.dataset.ready = "true";

    const slides = [...root.querySelectorAll(".pet-slide")];
    if (slides.length < 2) return;

    let current = 0;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === 0));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setInterval(() => {
      slides[current].classList.remove("active");
      current = (current + 1) % slides.length;
      slides[current].classList.add("active");
    }, 4500);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();



/* ===== МОБИЛЬНОЕ МЕНЮ ===== */
(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".main-nav");

  if (!menuButton || !menu) return;

  const closeMenu = () => {
    menu.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Открыть меню");
  };

  const openMenu = () => {
    menu.classList.add("is-open");
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Закрыть меню");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    isOpen ? closeMenu() : openMenu();
  });

  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", event => {
    if (!menu.contains(event.target) && !menuButton.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 800) closeMenu();
  });
})();


/* ===== ЭФФЕКТ ПРОЗРАЧНОЙ ШАПКИ ПРИ ПРОКРУТКЕ ===== */
(() => {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 25);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
})();
