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

/* ===== VIKTORIA — REVIEWS SLIDER ===== */
(() => {
  const initReviews = () => {
    const root = document.querySelector('.reviews-carousel');
    if (!root || root.dataset.ready) return;

    const track = root.querySelector('.reviews-track');
    const cards = [...root.querySelectorAll('.review-card')];
    const dotsBox = root.querySelector('.reviews-dots');
    const prev = root.querySelector('.reviews-prev');
    const next = root.querySelector('.reviews-next');

    if (!track || !cards.length || !dotsBox || !prev || !next) return;

    root.dataset.ready = 'true';

    let index = 0;
    let timer = null;
    let visible = 2;

    const getVisible = () =>
      window.matchMedia('(max-width: 700px)').matches ? 1 : 2;

    const getMax = () => Math.max(0, cards.length - visible);

    const buildDots = () => {
      dotsBox.innerHTML = '';
      for (let i = 0; i <= getMax(); i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'reviews-dot';
        dot.setAttribute('aria-label', `Показать слайд ${i + 1}`);
        dot.addEventListener('click', () => {
          index = i;
          update();
          restart();
        });
        dotsBox.appendChild(dot);
      }
    };

    let animationToken = 0;

    const update = () => {
      visible = getVisible();
      index = Math.min(index, getMax());

      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      const cardWidth = cards[0].getBoundingClientRect().width;
      const distance = cardWidth + gap;
      const token = ++animationToken;

      if (window.matchMedia('(max-width: 700px)').matches) {
        track.classList.remove('is-fading', 'is-entering');
        track.style.transform =
          `translate3d(${-index * distance}px, 0, 0)`;
      } else {
        track.classList.remove('is-entering');
        track.classList.add('is-fading');

        setTimeout(() => {
          if (token !== animationToken) return;

          track.style.transform =
            `translate3d(${-index * distance}px, 0, 0)`;

          track.classList.remove('is-fading');
          track.classList.add('is-entering');

          setTimeout(() => {
            if (token === animationToken) {
              track.classList.remove('is-entering');
            }
          }, 850);
        }, 400);
      }

      [...dotsBox.children].forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
        dot.setAttribute('aria-current', i === index ? 'true' : 'false');
      });
    };

    const stop = () => {
      if (timer) clearInterval(timer);
      timer = null;
    };

    const restart = () => {
      stop();
      if (getMax() > 0) {
        timer = setInterval(() => {
          index = index >= getMax() ? 0 : index + 1;
          update();
        }, 5000);
      }
    };

    prev.addEventListener('click', () => {
      index = index <= 0 ? getMax() : index - 1;
      update();
      restart();
    });

    next.addEventListener('click', () => {
      index = index >= getMax() ? 0 : index + 1;
      update();
      restart();
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const nextVisible = getVisible();
        if (nextVisible !== visible) {
          visible = nextVisible;
          index = 0;
          buildDots();
        }
        update();
        restart();
      }, 120);
    });

    buildDots();
    update();
    restart();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReviews);
  } else {
    initReviews();
  }
})();
