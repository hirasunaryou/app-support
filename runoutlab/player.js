(() => {
  'use strict';
  const video = document.querySelector('#film');
  const button = document.querySelector('[data-play]');
  const message = document.querySelector('[role="status"]');
  const initialLabel = button.textContent;

  function notice(text = '') {
    message.hidden = !text;
    message.textContent = text;
  }
  function updateButton() {
    button.classList.toggle('playing', !video.paused);
    button.textContent = video.ended ? 'もう一度再生' : !video.paused ? '一時停止' :
      video.currentTime > 0 ? '続きから再生' : initialLabel;
  }

  button.hidden = false;
  button.addEventListener('click', () => {
    if (!video.paused) {
      video.pause();
      return;
    }
    if (video.error) video.load();
    notice();
    const result = video.play();
    const rect = video.getBoundingClientRect();
    const bottom = window.visualViewport?.height ?? window.innerHeight;
    if (rect.top < 0 || rect.bottom > bottom) video.scrollIntoView({ block: 'center' });
    if (result) result.catch(error => {
      if (error.name === 'AbortError' || video.error) return;
      notice('動画の中央にある再生ボタンをタップしてください。');
      updateButton();
    });
  });
  video.addEventListener('playing', () => notice());
  video.addEventListener('error', () => {
    notice('読み込めませんでした。通信状況を確認するか、「動画を直接開く」をお試しください。');
    updateButton();
  });
  for (const event of ['play', 'pause', 'ended', 'seeked']) video.addEventListener(event, updateButton);
})();
