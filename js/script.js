// メニューボタンとメニューオーバーレイのクリック時のクラス付け替え
const menuBtn = document.querySelector(".header__btn");
const headerMenu = document.querySelector('.header__menu');
const menuItems = document.querySelectorAll('.menu-item');

menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('is-active');
  headerMenu.classList.toggle('is-active');
});

menuItems.forEach(item => {
  item.addEventListener('click', () => {
    menuBtn.classList.remove('is-active');
    headerMenu.classList.remove('is-active');
  });
});

// ヘッダーをFV上で透明に
const header = document.querySelector('.header');
const fv = document.querySelector('.carousel');

if (header && fv) {
    const fvHeight = fv.offsetHeight;
    window.addEventListener('scroll', () => {
        header.classList.toggle('is-scrolled', window.scrollY > fvHeight);
    });
}


// カルーセル
let current = 0;
const track = document.querySelector('.carousel__track');
const total = document.querySelectorAll('.carousel__slide').length;
const dots = document.querySelectorAll('.carousel__dot');
let autoplayTimer;

function goTo(index) {
  current = (index + total) % total;
  track.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((dot, i) => {
    dot.classList.toggle('is-active', i === current);
  });
}

if (track && dots.length) {
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => goTo(i));
  });
  startAutoplay();
}



function startAutoplay() {
  autoplayTimer = setInterval(() => goTo(current + 1), 5000);
}

function resetAutoplay() {
  clearInterval(autoplayTimer);
  startAutoplay();
}



// 予約ページのドロワークリックイベント
const drawer = document.getElementById('drawer');
const toggle = document.getElementById('drawerToggle');

if (drawer && toggle) {
  toggle.addEventListener('click', () => {
    drawer.classList.toggle('is-open');
  });
}

// フェードアップ
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.fadein').forEach(item => observer.observe(item));

