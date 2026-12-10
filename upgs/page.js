const motion = matchMedia('(prefers-reduced-motion: reduce)');
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const video = entry.target;
    if (entry.intersectionRatio < 0.25) {
      if (!video.paused) delete video.dataset.started;
      video.pause();
    } else if (!motion.matches && !video.dataset.started) {
      video.play().catch(() => {});
    }
  }
}, {threshold: 0.25});
const player = document.querySelector('#comparison');
player.addEventListener('play', () => player.dataset.started = 'true');
observer.observe(player);

const scenes = document.querySelectorAll('.scenes button');
for (const scene of scenes) {
  scene.addEventListener('click', () => {
    if (scene.getAttribute('aria-pressed') !== 'true') {
      for (const button of scenes) button.setAttribute('aria-pressed', String(button === scene));
      player.poster = scene.dataset.file + '.jpg';
      player.src = scene.dataset.file + '.mp4';
      player.setAttribute('aria-label', scene.textContent + ' comparison');
    }
    player.play().catch(() => {});
  });
}

const copy = document.querySelector('#bibtex button');
copy.onclick = async () => {
  const code = document.querySelector('code');
  try {
    await navigator.clipboard.writeText(code.textContent);
    copy.textContent = 'Copied!';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    copy.textContent = 'Selected for copying';
  }
  setTimeout(() => copy.textContent = 'Copy BibTeX', 2200);
};
