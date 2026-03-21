/**
 * El Chico del Libro de Historia
 * Initialization & star particles & audio
 */

// Remove loading state
window.addEventListener('load', function() {
  setTimeout(function() {
    document.body.classList.remove('not-loaded');
  }, 800);
});

// ─── Star Particles ───
(function generateStars() {
  var starField = document.getElementById('starField');
  if (!starField) return;

  var count = 60;
  for (var i = 0; i < count; i++) {
    var star = document.createElement('div');
    star.className = 'star-particle' + (Math.random() > 0.85 ? ' star-particle--large' : '');
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.setProperty('--dur', (3 + Math.random() * 5) + 's');
    star.style.setProperty('--delay', (Math.random() * 6) + 's');
    star.style.setProperty('--max-op', (0.3 + Math.random() * 0.7).toFixed(2));
    starField.appendChild(star);
  }
})();

// ─── Audio ───
var audio = document.getElementById('mySong');
var audioStarted = false;

function startAudio() {
  if (audioStarted || !audio) return;
  audio.currentTime = 29;
  audio.play().then(function() {
    audioStarted = true;
  }).catch(function(err) {
    console.warn('Audio autoplay blocked:', err);
  });
}

// Start audio on first user interaction
document.body.addEventListener('click', startAudio, { once: false });
document.body.addEventListener('touchstart', startAudio, { once: false, passive: true });