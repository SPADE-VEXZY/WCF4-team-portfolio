/**
 * ANIMANGA HEAVEN (アニマンガヘブン) // INTERACTIVE CONTROLLER
 * Features: Tab Switching, Stream Video Player Modal, Manga Reader Modal,
 * and Keyboard Accessibility (WCAG AAA). Completely silent (no audio SFX).
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. VERTICAL NAV TABS
  // ==========================================
  const navPills = document.querySelectorAll('.vertical-pill-stack .nav-pill');
  navPills.forEach(pill => {
    pill.addEventListener('click', () => {
      navPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });

  // ==========================================
  // 2. FOCUS TRAPPING FOR ACCESSIBILITY
  // ==========================================
  function trapFocus(container, e) {
    if (e.key !== 'Tab') return;
    const focusable = container.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  // ==========================================
  // 3. STREAMING VIDEO PLAYER MODAL
  // ==========================================
  const playerModal = document.getElementById('stream-player-modal');
  const playerCloseBtn = document.getElementById('modal-player-close');
  const playerAnimeName = document.getElementById('player-anime-name');
  const playerPosterPreview = document.getElementById('player-poster-preview');
  const screenPlayBtn = document.getElementById('screen-play-btn');
  const playerStreamStatus = document.getElementById('player-stream-status');
  const epSelector = document.getElementById('ep-selector');
  let previousFocusBeforePlayer = null;
  let isPlaying = false;

  function openStreamPlayer(title, ep, img) {
    if (!playerModal) return;
    previousFocusBeforePlayer = document.activeElement;

    if (playerAnimeName) playerAnimeName.textContent = `${title} — Episode ${ep}`;
    if (playerPosterPreview && img) playerPosterPreview.src = img;
    if (playerStreamStatus) playerStreamStatus.textContent = 'Click to Play 4K Stream';
    if (screenPlayBtn) screenPlayBtn.textContent = '▶';
    isPlaying = false;

    playerModal.showModal();
    playerCloseBtn?.focus();
    playerModal.addEventListener('keydown', handlePlayerKeydown);
  }

  function closeStreamPlayer() {
    if (!playerModal) return;
    playerModal.close();
    playerModal.removeEventListener('keydown', handlePlayerKeydown);
    if (previousFocusBeforePlayer && typeof previousFocusBeforePlayer.focus === 'function') {
      previousFocusBeforePlayer.focus();
    }
  }

  function handlePlayerKeydown(e) {
    if (e.key === 'Escape') {
      closeStreamPlayer();
    } else if (e.key === 'Tab') {
      trapFocus(playerModal, e);
    }
  }

  playerCloseBtn?.addEventListener('click', closeStreamPlayer);

  screenPlayBtn?.addEventListener('click', () => {
    isPlaying = !isPlaying;
    if (isPlaying) {
      screenPlayBtn.textContent = '⏸';
      if (playerStreamStatus) playerStreamStatus.textContent = '● Streaming Live (4K 60FPS) • Buffer: 100%';
    } else {
      screenPlayBtn.textContent = '▶';
      if (playerStreamStatus) playerStreamStatus.textContent = 'Stream Paused';
    }
  });

  epSelector?.addEventListener('change', e => {
    const selectedText = e.target.options[e.target.selectedIndex].text;
    if (playerAnimeName) {
      const baseTitle = playerAnimeName.textContent.split('—')[0].trim();
      playerAnimeName.textContent = `${baseTitle} — ${selectedText}`;
    }
  });

  // Watch button from bottom bento card 3
  const btnWatchStream = document.getElementById('btn-watch-stream');
  btnWatchStream?.addEventListener('click', () => {
    openStreamPlayer('Honeybee Chronicle', '1', 'assets/posters/poster_honeybee.jpg');
  });

  // Episodes mini button from center bento card
  const btnEpisodesMini = document.getElementById('btn-episodes-mini');
  btnEpisodesMini?.addEventListener('click', () => {
    openStreamPlayer('Honeybee Chronicle', '1', 'assets/posters/poster_honeybee.jpg');
  });

  // ==========================================
  // 4. MANGA READER MODAL
  // ==========================================
  const mangaModal = document.getElementById('manga-reader-modal');
  const mangaCloseBtn = document.getElementById('modal-reader-close');
  const mangaChHeading = document.getElementById('manga-ch-heading');
  const readerCounter = document.getElementById('reader-counter');
  const prevPageBtn = document.getElementById('prev-page-btn');
  const nextPageBtn = document.getElementById('next-page-btn');
  let currentPage = 1;
  const totalPages = 32;
  let previousFocusBeforeManga = null;

  function openMangaReader(title, ch) {
    if (!mangaModal) return;
    previousFocusBeforeManga = document.activeElement;
    currentPage = 1;

    if (mangaChHeading) mangaChHeading.textContent = `${title} — Chapter ${ch}`;
    updateMangaPageDisplay();

    mangaModal.showModal();
    mangaCloseBtn?.focus();
    mangaModal.addEventListener('keydown', handleMangaKeydown);
  }

  function closeMangaReader() {
    if (!mangaModal) return;
    mangaModal.close();
    mangaModal.removeEventListener('keydown', handleMangaKeydown);
    if (previousFocusBeforeManga && typeof previousFocusBeforeManga.focus === 'function') {
      previousFocusBeforeManga.focus();
    }
  }

  function updateMangaPageDisplay() {
    if (readerCounter) readerCounter.textContent = `Page ${currentPage} of ${totalPages}`;
    const pageNumEl = document.querySelector('.manga-page-number');
    if (pageNumEl) pageNumEl.textContent = `Page ${currentPage} / ${totalPages}`;
  }

  function handleMangaKeydown(e) {
    if (e.key === 'Escape') {
      closeMangaReader();
    } else if (e.key === 'Tab') {
      trapFocus(mangaModal, e);
    }
  }

  mangaCloseBtn?.addEventListener('click', closeMangaReader);

  prevPageBtn?.addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage--;
      updateMangaPageDisplay();
    }
  });

  nextPageBtn?.addEventListener('click', () => {
    if (currentPage < totalPages) {
      currentPage++;
      updateMangaPageDisplay();
    }
  });

  // Let's Explore button from bottom bento card 1
  const btnExplorePill = document.getElementById('btn-explore-pill');
  btnExplorePill?.addEventListener('click', () => {
    openMangaReader('Honeybee Chronicle', '1');
  });

  // Chapters mini button from center bento card
  const btnChaptersMini = document.getElementById('btn-chapters-mini');
  btnChaptersMini?.addEventListener('click', () => {
    openMangaReader('Honeybee Chronicle', '1');
  });
});
