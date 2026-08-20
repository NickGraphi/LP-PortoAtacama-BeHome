
/*
=========================================================================================
ARROW Function
=========================================================================================
*/
const arrow = document.querySelector(".hero_arrow");

const arrowHover = new Image()
arrowHover.src = "Assets/images/seta rosa.png"

const arrowOriginal = "Assets/images/seta branco.png"

arrow.addEventListener("mouseenter", function() {
    arrow.src = arrowHover.src
})

arrow.addEventListener("mouseleave", function() {
    arrow.src = arrowOriginal
})

/*
=========================================================================================
LOGO FOOTER Function
=========================================================================================
*/

const behome = document.querySelector(".hero_footer-img");

const behomeHover = "Assets/images/behome rosa.png";
const behomeOriginal = "Assets/images/Logo branco.png";

behome.addEventListener("mouseenter", function() {
    behome.src = behomeHover;
});

behome.addEventListener("mouseleave", function() {
    behome.src = behomeOriginal;
});

/*
=========================================================================================
CTA BUTTON Function
=========================================================================================
*/

const whatsappButtons = document.querySelectorAll(".btn_cta");

const whatsappHover = "Assets/images/wp branco negativo.png";
const whatsappOriginal = "Assets/images/wp preto.png";

whatsappButtons.forEach((button) => {
    const icon = button.querySelector("img");

    if (!icon) return;

    button.addEventListener("mouseenter", function() {
        icon.src = whatsappHover;
    });

    button.addEventListener("mouseleave", function() {
        icon.src = whatsappOriginal;
    });
});

const whatsappButtonsDark = document.querySelectorAll(".btn_cta_dark");

const whatsappHoverDark = "Assets/images/wp preto.png";
const whatsappOriginalDark = "Assets/images/wp branco negativo.png";

whatsappButtonsDark.forEach((button) => {
    const icon = button.querySelector("img");

    if (!icon) return;

    button.addEventListener("mouseenter", function() {
        icon.src = whatsappHoverDark;
    });

    button.addEventListener("mouseleave", function() {
        icon.src = whatsappOriginalDark;
    });
});

/*
===================================================================================================
CONTAINER Gallery Section
===================================================================================================
*/

const sliderContainers = document.querySelectorAll('.slider_container');

sliderContainers.forEach((container) => {
    const slider = container.querySelector('.slider');
    const slides = slider ? slider.querySelectorAll('img') : [];

    if (!slider || slides.length === 0) {
        return;
    }

    const wrapper = container.querySelector('.slider_wrapper');
    const arrows = {
        left: container.querySelector('.slider_arrow_left'),
        right: container.querySelector('.slider_arrow_right')
    };
    const nav = document.createElement('div');
    nav.className = 'slider_nav';

    if (wrapper) {
        wrapper.appendChild(nav);
    }

    slides.forEach((slide, index) => {
        const point = document.createElement('button');
        point.type = 'button';
        point.setAttribute('aria-label', `Next Image ${index + 1}`);

        point.addEventListener('click', () => {
            slider.scrollTo({
                left: slide.offsetLeft,
                behavior: 'smooth'
            });
        });

        nav.appendChild(point);
    });

    const scrollToSlide = (index) => {
        const targetSlide = slides[index];
        if (!targetSlide) {
            return;
        }

        slider.scrollTo({
            left: targetSlide.offsetLeft,
            behavior: 'smooth'
        });
    };

    if (arrows.left) {
        arrows.left.addEventListener('click', () => {
            const currentIndex = Math.round(slider.scrollLeft / (slider.clientWidth || slider.offsetWidth));
            scrollToSlide(Math.max(0, currentIndex - 1));
        });
    }

    if (arrows.right) {
        arrows.right.addEventListener('click', () => {
            const currentIndex = Math.round(slider.scrollLeft / (slider.clientWidth || slider.offsetWidth));
            scrollToSlide(Math.min(slides.length - 1, currentIndex + 1));
        });
    }

    const updateActiveDot = () => {
        const slideWidth = slider.clientWidth || slider.offsetWidth;
        const index = Math.round(slider.scrollLeft / slideWidth);
        const dots = Array.from(nav.children);

        dots.forEach((dot, dotIndex) => {
            dot.classList.toggle('active', dotIndex === index);
        });
    };

    slider.addEventListener('scroll', updateActiveDot, { passive: true });
    window.addEventListener('resize', updateActiveDot);
    updateActiveDot();
});

/*
===================================================================================================
MODAL Section
===================================================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('imgModal');
  const modalImg = document.getElementById('modalImg');
  const modalClose = document.getElementById('modalClose');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');

  const locationImgs = Array.from(document.querySelectorAll('.location_img'));
  let currentIndex = 0;

  const locationBtns = document.querySelectorAll('.location_btn');

  locationBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const img = btn.querySelector('.location_img');
      if (img) {
        currentIndex = index;
        modalImg.src = img.src;
        modalImg.alt = img.alt;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        updateButtons();
      }
    });
  });

  const goTo = (index) => {
    if (index < 0 || index >= locationImgs.length) return;
    currentIndex = index;
    modalImg.src = locationImgs[currentIndex].src;
    modalImg.alt = locationImgs[currentIndex].alt;
    updateButtons();
  };

  const updateButtons = () => {
    modalPrev.style.opacity = currentIndex === 0 ? '0.3' : '1';
    modalNext.style.opacity = currentIndex === locationImgs.length - 1 ? '0.3' : '1';
  };

  modalPrev.addEventListener('click', () => goTo(currentIndex - 1));
  modalNext.addEventListener('click', () => goTo(currentIndex + 1));

  const closeModal = () => {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
  };

  modalClose.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') goTo(currentIndex - 1);
    if (e.key === 'ArrowRight') goTo(currentIndex + 1);
  });
});

/*
===================================================================================================
MAP Section
===================================================================================================
*/
document.addEventListener('DOMContentLoaded', () => {

  const lat = -30.038;
  const lng = -51.135;

  const map = L.map('map', {
    scrollWheelZoom: false,
    zoomControl: true,
    minZoom: 12
  }).setView([lat, lng], 15);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  const pinColor = '#E274B3';

  const iconCustom = L.divIcon({
    className: 'custom-pin-icon',
    html: `
      <svg width="36" height="46" viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 9 12 20 12 20s12-11 12-20c0-6.63-5.37-12-12-12zm0 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" fill="${pinColor}"/>
      </svg>
    `,
    iconSize: [36, 46],
    iconAnchor: [18, 46],
    popupAnchor: [0, -42]
  });

  const marker = L.marker([lat, lng], { icon: iconCustom }).addTo(map);
  marker.bindPopup('<b>Porto Atacama</b><br>Alto Petrópolis, Porto Alegre').openPopup();
});

/*
===================================================================================================
FOOTER ICONS Function
===================================================================================================
*/

const footerIg = document.querySelector(".footer_ig");
const footerWp = document.querySelector(".footer_wp");

if (footerIg) {
    footerIg.addEventListener("mouseenter", function() {
        footerIg.src = "Assets/images/ig roxo.png";
    });
    footerIg.addEventListener("mouseleave", function() {
        footerIg.src = "Assets/images/ig branco.png";
    });
}

if (footerWp) {
    footerWp.addEventListener("mouseenter", function() {
        footerWp.src = "Assets/images/wp roxo.png";
    });
    footerWp.addEventListener("mouseleave", function() {
        footerWp.src = "Assets/images/wp branco.png";
    });
}