// Стратоплан — тестовый лендинг
// По заданию кнопки «без перехода»: показываем лёгкий отклик без навигации.
document.addEventListener('DOMContentLoaded', function () {
  const buttons = document.querySelectorAll('[data-no-link]');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // имитация запуска теста — кнопка без реального перехода
      const original = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = 'Тест запускается…';
      setTimeout(function () {
        btn.innerHTML = original;
        btn.disabled = false;
      }, 1400);
    });
  });

  // Плавное появление карточек при прокрутке.
  // Скрываем только если JS активен и движение не отключено — иначе контент виден всегда.
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    const cards = document.querySelectorAll('.feature');
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    cards.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (i * 0.08) + 's';
      observer.observe(el);
    });
  }
});
