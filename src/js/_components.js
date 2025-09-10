console.log('components');

// Подключение свайпера
import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';

document.addEventListener('DOMContentLoaded', () => {
  // swiper 1
  const swiper1El = document.querySelector('.swiper-1');
  if (swiper1El) {
    new Swiper(swiper1El, {
      slidesPerView: 1,
      modules: [Navigation, Pagination],
      pagination: {
        el: '.swiper-1 .swiper-pagination',
        type: 'bullets',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-1 .swiper-button-next',
        prevEl: '.swiper-1 .swiper-button-prev',
      }
    });
  }

  // swiper 2
  const swiper2El = document.querySelector('.swiper-2');
  if (swiper2El) {
    new Swiper(swiper2El, {
      slidesPerView: 1,
      modules: [Navigation, Pagination],
      pagination: {
        el: '.swiper-2 .swiper-pagination',
        type: 'bullets',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-2 .swiper-button-next',
        prevEl: '.swiper-2 .swiper-button-prev',
      }
    });
  }

  // меню
  const burger = document.querySelector('.burger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const closeBtn = document.querySelector('.mobile-menu__close');

  if (burger && mobileMenu && closeBtn) {
    burger.addEventListener('click', () => {
      mobileMenu.hidden = false;
      document.body.classList.add('no-scroll');
      requestAnimationFrame(() => {
        mobileMenu.classList.add('active');
      });
    });

    closeBtn.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      document.body.classList.remove('no-scroll');
      setTimeout(() => {
        mobileMenu.hidden = true;
      }, 300);
    });
  }

  // выпадающее меню мобильное
  document.querySelectorAll('.js-submenu-toggle').forEach(btn => {
    if (!btn) return;

    btn.addEventListener('click', function (e) {
      e.preventDefault();

      const parentLi = this.closest('.mobile-menu__item--has-submenu');
      if (!parentLi) return;

      parentLi.classList.toggle('active');
    });
  });

  // size
  const memoryButtons = document.querySelectorAll('.js-memory-btn');

  if (memoryButtons.length > 0) {
    memoryButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Убираем .active со всех
        memoryButtons.forEach(b => b.classList.remove('active'));

        // Добавляем .active на текущий
        btn.classList.add('active');

        // Получаем выбранную память
        const selectedMemory = btn.dataset.memory || btn.textContent.trim();
        console.log('Выбрана память:', selectedMemory);
      });
    });
  }

  // tabs
  const tabButtons = document.querySelectorAll('.tab');
  const tabContents = document.querySelectorAll('.tab-content');
  const btnPrev = document.querySelector('.tabs-btn--prev');
  const btnNext = document.querySelector('.tabs-btn--next');

  let activeIndex = 0;

  const switchTab = (newIndex) => {
    if (newIndex < 0 || newIndex >= tabButtons.length) return;

    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));

    const targetBtn = tabButtons[newIndex];
    const targetId = targetBtn.dataset.tab;
    const targetContent = document.getElementById(targetId);

    if (targetBtn && targetContent) {
      targetBtn.classList.add('active');
      targetContent.classList.add('active');
      activeIndex = newIndex;
      updateNavButtons();
    }
  };

  const updateNavButtons = () => {
    if (btnPrev) {
      btnPrev.classList.toggle('hidden', activeIndex === 0);
    }
    if (btnNext) {
      btnNext.classList.toggle('hidden', activeIndex === tabButtons.length - 1);
    }
  };

  tabButtons.forEach((tabBtn, index) => {
    if (tabBtn.classList.contains('active')) {
      activeIndex = index;
    }

    tabBtn.addEventListener('click', () => {
      switchTab(index);
    });
  });

  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      switchTab(activeIndex - 1);
    });
  }

  if (btnNext) {
    btnNext.addEventListener('click', () => {
      switchTab(activeIndex + 1);
    });
  }

  switchTab(activeIndex);

  // colors
  const colorButtons = document.querySelectorAll('.color');
  const title = document.getElementById('productTitle');

  if (colorButtons.length && title) {
    colorButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        colorButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        title.classList.forEach(cls => {
          if (cls.startsWith('title--') && cls !== 'title') {
            title.classList.remove(cls);
          }
        });

        const newClass = btn.getAttribute('data-class');
        if (newClass) {
          title.classList.add(newClass);
        }
      });
    });
  }

  // карточка товара + -
  document.querySelectorAll('.cart-card__qty-group').forEach(group => {
    const input = group.querySelector('.cart-card__qty');
    const btnPlus = group.querySelector('.cart-card__btn--plus');
    const btnMinus = group.querySelector('.cart-card__btn--minus');

    if (!input || !btnPlus || !btnMinus) {
      console.warn('Один или несколько элементов не найдены в .cart-card__qty-group', group);
      return;
    }

    const getQuantity = () => {
      const val = parseInt(input.value, 10);
      return isNaN(val) || val < 1 ? 1 : val;
    };

    const updateState = (qty) => {
      const quantity = qty || getQuantity();
      input.value = quantity;
      btnMinus.disabled = quantity <= 1;
    };

    btnPlus.addEventListener('click', () => {
      updateState(getQuantity() + 1);
    });

    btnMinus.addEventListener('click', () => {
      const quantity = getQuantity();
      if (quantity > 1) {
        updateState(quantity - 1);
      }
    });

    updateState();
  });
});