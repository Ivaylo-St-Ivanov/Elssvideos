document.addEventListener("contextmenu", (event) => event.preventDefault());

const container = document.querySelector(".slideshow");

if (container) {
  const basePath = container.dataset.base || "../media/photos/";
  const intervalMs = Number(container.dataset.interval) || 3500;
  const filenames = (container.dataset.images || "")
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean);

  const slides = filenames.map((filename, index) => {
    const img = document.createElement("img");
    img.className = index === 0 ? "slideshow-slide is-active" : "slideshow-slide";
    img.src = `${basePath}${filename}`;
    img.alt = "";
    img.loading = "eager";
    img.decoding = "async";
    img.draggable = false;
    container.appendChild(img);
    return img;
  });

  if (slides.length > 1) {
    const PAUSE_ICON =
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<rect x="6" y="4" width="4" height="16" rx="1"></rect>' +
      '<rect x="14" y="4" width="4" height="16" rx="1"></rect>' +
      "</svg>";
    const PLAY_ICON =
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<polygon points="6 4 20 12 6 20 6 4"></polygon>' +
      "</svg>";

    const pauseButton = document.createElement("button");
    pauseButton.type = "button";
    pauseButton.className = "slideshow-pause";
    pauseButton.setAttribute("aria-pressed", "false");
    document.body.appendChild(pauseButton);

    let currentIndex = 0;
    let timerId = null;
    let isPaused = false;
    let activePointerId = null;
    let startX = 0;
    let startY = 0;

    const renderPauseButton = () => {
      pauseButton.classList.toggle("is-paused", isPaused);
      pauseButton.setAttribute("aria-pressed", String(isPaused));
      pauseButton.setAttribute(
        "aria-label",
        isPaused ? "Продължи слайдшоуто" : "Пауза на слайдшоуто"
      );
      pauseButton.innerHTML = isPaused
        ? `${PLAY_ICON}<span>На пауза</span>`
        : `${PAUSE_ICON}<span>Пауза</span>`;
    };

    const startLoop = () => {
      if (timerId !== null || isPaused) return;
      timerId = setInterval(() => goToSlide(currentIndex + 1), intervalMs);
    };

    const stopLoop = () => {
      if (timerId === null) return;
      clearInterval(timerId);
      timerId = null;
    };

    const goToSlide = (targetIndex) => {
      slides[currentIndex].classList.remove("is-active");
      currentIndex = (targetIndex + slides.length) % slides.length;
      slides[currentIndex].classList.add("is-active");

      if (!isPaused) {
        stopLoop();
        startLoop();
      }
    };

    const togglePause = () => {
      isPaused = !isPaused;
      if (isPaused) {
        stopLoop();
      } else {
        startLoop();
      }
      renderPauseButton();
    };

    pauseButton.addEventListener("click", togglePause);

    container.addEventListener("pointerdown", (event) => {
      if (event.button && event.button !== 0) return;
      activePointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
    });

    container.addEventListener("pointerup", (event) => {
      if (event.pointerId !== activePointerId) return;
      activePointerId = null;

      const dx = event.clientX - startX;
      const dy = event.clientY - startY;

      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
        goToSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
      } else if (Math.abs(dx) < 12 && Math.abs(dy) < 12) {
        togglePause();
      }
    });

    container.addEventListener("pointercancel", (event) => {
      if (event.pointerId === activePointerId) {
        activePointerId = null;
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        goToSlide(currentIndex + 1);
      } else if (event.key === "ArrowLeft") {
        goToSlide(currentIndex - 1);
      } else if (event.key === " ") {
        event.preventDefault();
        togglePause();
      }
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    });

    renderPauseButton();
    startLoop();
  }
}
