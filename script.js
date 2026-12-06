const slides = [...document.querySelectorAll('.slide')];
    const currentLabel = document.querySelector('#current');
    const totalLabel = document.querySelector('#total');
    const progress = document.querySelector('#progress');
    const previousButton = document.querySelector('#prev');
    const nextButton = document.querySelector('#next');
    let current = 0;

    totalLabel.textContent = String(slides.length).padStart(2, '0');

    function showSlide(index, updateHash = true) {
      current = Math.max(0, Math.min(index, slides.length - 1));
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle('active', active);
        slide.setAttribute('aria-hidden', String(!active));
      });
      currentLabel.textContent = String(current + 1).padStart(2, '0');
      progress.style.width = `${((current + 1) / slides.length) * 100}%`;
      previousButton.disabled = current === 0;
      nextButton.disabled = current === slides.length - 1;
      if (updateHash) history.replaceState(null, '', `#p${current + 1}`);
    }

    previousButton.addEventListener('click', () => showSlide(current - 1));
    nextButton.addEventListener('click', () => showSlide(current + 1));
    document.querySelector('.deck').addEventListener('click', (event) => {
      if (event.target.closest('button, a')) return;
      showSlide(current + 1);
    });
    document.addEventListener('keydown', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(event.key)) {
        event.preventDefault(); showSlide(current + 1);
      } else if (['ArrowLeft', 'PageUp'].includes(event.key)) {
        event.preventDefault(); showSlide(current - 1);
      } else if (event.key === 'Home') {
        event.preventDefault(); showSlide(0);
      } else if (event.key === 'End') {
        event.preventDefault(); showSlide(slides.length - 1);
      }
    });

    const requestedSlide = Number(location.hash.match(/^#p(\d+)$/)?.[1]);
    showSlide(Number.isInteger(requestedSlide) && requestedSlide > 0 ? requestedSlide - 1 : 0, false);
