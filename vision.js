/* VISUAL LAYER: adds pictures to the page. It does not change how the labs work.
   1. Hero picture      2. Stat box icons    3. Module card pictures
   4. Module map        5. Profile picture                              */
(function () {
  var MODULES = ['practice', 'web', 'osint', 'crypto', 'forensics', 'terminal'];

  // Path of a picture (the single-file version supplies window.ART instead).
  function artPath(name) {
    return (window.ART && window.ART[name]) || 'assets/vision/' + name + '.jpg';
  }

  function picture(src, className) {
    var img = document.createElement('img');
    img.src = src;
    img.alt = '';
    img.className = className;
    return img;
  }

  // Which module does this card or map node belong to? Read from its colour variable.
  function moduleOf(element) {
    var match = /--cat-([a-z]+)/.exec(element.getAttribute('style') || '');
    return match && MODULES.indexOf(match[1]) > -1 ? match[1] : null;
  }

  // 1. Hero picture beside the main title
  function addHero() {
    var hero = document.querySelector('.hero-grid');
    if (hero && !hero.querySelector('.v-hero')) hero.append(picture(artPath('hero'), 'v-hero'));
  }

  // 2. Icons on the four stat boxes
  function addStatIcons() {
    document.querySelectorAll('.hero-stats-row .stat-card').forEach(function (card, i) {
      if (!card.querySelector('.v-stat')) card.prepend(picture(artPath('stat' + i), 'v-stat'));
    });
  }

  // 3. Picture on top of each module card
  function addCardArt() {
    document.querySelectorAll('.room-card').forEach(function (card) {
      var id = moduleOf(card);
      if (!id || card.querySelector('.v-art')) return;
      var frame = document.createElement('div');
      frame.className = 'v-art';
      frame.append(picture(artPath(id), ''));
      card.prepend(frame);
      card.classList.add('v-card');
    });
  }

  // 4. Module map: module picture in the circle, plus a small badge showing the lesson topic
  function decorateMap() {
    document.querySelectorAll('.roadmap-node').forEach(function (node) {
      var id = moduleOf(node);
      var face = node.querySelector('.roadmap-pad-face');
      if (!id || !face || face.querySelector('.v-node')) return;
      node.classList.add('v-has');
      face.prepend(picture(artPath(id), 'v-node'));

      var title = (node.getAttribute('title') || '').toLowerCase();
      var topic = Object.keys(window.TOPIC_ICONS).find(function (word) { return title.indexOf(word) > -1; });
      if (!topic) return;
      var badge = document.createElement('span');
      badge.className = 'v-topic';
      badge.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
        'stroke-linecap="round" stroke-linejoin="round">' + window.TOPIC_ICONS[topic] + '</svg>';
      node.querySelector('.roadmap-platform').append(badge);
    });
  }

  // Logo beside "CyberAcademy"
  function setLogo() {
    var brand = document.getElementById('brandMascotIcon');
    if (brand && !brand.querySelector('.v-logo')) {
      brand.innerHTML = '';
      brand.append(picture('assets/kuromi-logo.png', 'v-logo'));
    }
  }

  // 5. Profile picture
  function setAvatar() {
    var avatar = document.getElementById('profAvatar');
    if (!avatar || avatar.querySelector('img')) return;
    avatar.textContent = '';
    avatar.append(picture('assets/kuromi-wink.png', ''));
  }

  function paint() {
    addHero();
    addStatIcons();
    addCardArt();
    decorateMap();
    setAvatar();
    setLogo();
  }

  paint();
  // Some cards are created later by app.js, so run again whenever the page changes.
  new MutationObserver(paint).observe(document.body, { childList: true, subtree: true });
})();
