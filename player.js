document.addEventListener("contextmenu", (event) => event.preventDefault());

const video = document.querySelector(".fullscreen-video");

if (video) {
  const createSoundHint = () => {
    const hint = document.createElement("div");
    hint.className = "sound-hint";
    hint.setAttribute("aria-hidden", "true");
    hint.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>' +
      '<line x1="23" y1="9" x2="17" y2="15"></line>' +
      '<line x1="17" y1="9" x2="23" y2="15"></line>' +
      "</svg>" +
      "<span>Докосни за звук</span>";
    document.body.appendChild(hint);
    return hint;
  };

  const soundHint = video.muted ? createSoundHint() : null;

  const ensurePlaying = () => {
    if (video.paused) {
      video.play().catch(() => {});
    }
  };

  const unlockAudio = () => {
    video.muted = false;
    video.volume = 1;
    video.play().catch(() => {});

    if (soundHint) {
      soundHint.classList.add("is-hidden");
      setTimeout(() => soundHint.remove(), 250);
    }

    document.removeEventListener("click", unlockAudio);
    document.removeEventListener("touchend", unlockAudio);
    document.removeEventListener("keydown", unlockAudio);
  };

  document.addEventListener("click", unlockAudio);
  document.addEventListener("touchend", unlockAudio);
  document.addEventListener("keydown", unlockAudio);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      ensurePlaying();
    }
  });

  ensurePlaying();
}
