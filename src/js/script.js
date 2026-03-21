/**
 * El Chico del Libro de Historia
 * Book interaction controller — using page-flip.js for realistic turning
 * ═══════════════════════════════════════════════════════
 */

document.addEventListener('DOMContentLoaded', function() {
  'use strict';

  var ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

  // Mapping page array index to titles (remember page 0 is cover, 1 is endpaper)
  var PAGE_TITLES = {
    2: 'Prólogo',
    3: 'Capítulo I',
    4: 'Capítulo II',
    5: 'Capítulo III',
    6: 'Documento',
    7: 'Capítulo IV',
    8: 'Epílogo'
  };

  // ─── DOM cache ───
  var bookEl     = document.getElementById('book');
  var flipBookEl = document.getElementById('flipBook');
  var tapHint    = document.getElementById('tapHint');
  var pageNav    = document.getElementById('pageNav');
  var pageInd    = document.getElementById('pageIndicator');
  var prevBtn    = document.getElementById('prevBtn');
  var nextBtn    = document.getElementById('nextBtn');
  var currPageEl = document.getElementById('currentPage');
  var totalEl    = document.getElementById('totalPages');
  var titleEl    = document.getElementById('pageTitle');

  // We have 7 actual content pages (Prólogo..Epílogo).
  // Total in roman numerals will represent those 7 readable content pages.
  // Instead of counting book leaves, we just show I / VII
  if (totalEl) totalEl.textContent = 'VII';

  if (typeof St === 'undefined' || !St.PageFlip) {
    console.error('page-flip.js library not loaded.');
    return;
  }

  // ─── Initialize PageFlip ───
  var pageFlip = new St.PageFlip(
    flipBookEl,
    {
      width: 450,         // base page width
      height: 650,        // base page height
      size: 'stretch',
      minWidth: 320,
      maxWidth: 550,      // keep page max 550px so open book is max 1100px
      minHeight: 480,
      maxHeight: 800,
      drawShadow: true,
      maxShadowOpacity: 0.5,
      showCover: true,
      mobileScrollSupport: false,
      usePortrait: false,  // Force 2-page spread regardless of screen width
      showPageCorners: false // Prevents the page from moving/curling when cursor hovers
    }
  );

  var pages = document.querySelectorAll('.page');
  pageFlip.loadFromHTML(pages);

  // ─── Event Listeners ───

  // Triggered when flipping to another page
  pageFlip.on('flip', function(e) {
    var pageIndex = e.data; // Will be the right-side page index
    
    // Determine title
    var title = PAGE_TITLES[pageIndex] || PAGE_TITLES[pageIndex - 1] || '';
    if (titleEl) titleEl.textContent = title;

    // Content pages start at index 2 (Prólogo) and go to index 8 (Epílogo)
    // We want Prólogo to be 'I', Cap I to be 'II', ..., Epílogo to be 'VII'
    // By dividing we can find a rough current page
    var displayNum = '-';
    if (pageIndex >= 2 && pageIndex <= 8) {
        displayNum = ROMAN[pageIndex - 1]; // e.g. index 2 (Prólogo) -> ROMAN[1] = 'I'
    } else if (pageIndex > 8) {
        displayNum = 'VII';
    } else if (pageIndex < 2) {
        displayNum = '-';
    }
    
    if (currPageEl) currPageEl.textContent = displayNum;

    // Button states
    prevBtn.disabled = (pageIndex <= 0);
    nextBtn.disabled = (pageIndex >= pages.length - 2);
  });

  // Triggered when book state changes (e.g. from closed to open)
  pageFlip.on('changeState', function(e) {
    if (e.data === 'read') {
      // Book is open
      bookEl.classList.add('is-open');
      tapHint.classList.add('is-hidden');
      pageNav.classList.add('is-visible');
      pageInd.classList.add('is-visible');
    } else if (e.data === 'user_fold' || e.data === 'flipping') {
      // While turning...
      bookEl.classList.add('is-open');
      tapHint.classList.add('is-hidden');
    } else {
      // Book is closed
      bookEl.classList.remove('is-open');
      pageNav.classList.remove('is-visible');
      pageInd.classList.remove('is-visible');
    }
  });

  // Navigation buttons
  prevBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    pageFlip.flipPrev();
  });

  nextBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    pageFlip.flipNext();
  });

  // Click on the closed book to open it (if they click exactly on the cover, 
  // page-flip might handle it itself, but just in case for the outer wrapper)
  bookEl.addEventListener('click', function(e) {
    // If book is closed and user clicks, the library usually opens it. 
    // We just ensure the tap hint hides quickly.
    tapHint.classList.add('is-hidden');
  });

  // Keyboard Navigation
  document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
      e.preventDefault();
      pageFlip.flipNext();
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      pageFlip.flipPrev();
    }
  });

});