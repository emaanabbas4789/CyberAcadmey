/* FLAG POP-UP: app.js writes the result into #flagFeedbackMsg after a flag is submitted.
   This file watches that message and shows it as a bigger pop-up. */
(function () {
  var message = document.getElementById('flagFeedbackMsg');
  if (!message) return;

  function showPopup() {
    var correct = message.classList.contains('success');
    var wrong = message.classList.contains('error');
    var text = message.innerText.trim();
    if (!text || (!correct && !wrong)) return;

    var old = document.querySelector('.flag-pop');
    if (old) old.remove();

    var popup = document.createElement('div');
    popup.className = 'flag-pop';
    popup.innerHTML =
      '<div class="flag-box ' + (correct ? 'success' : 'error') + '" role="alert">' +
      '<img class="flag-face" alt="" src="' + (correct ? 'assets/kuromi-happy.png' : 'assets/kuromi-shh.png') + '">' +
      '<h3>' + (correct ? 'You cracked it!' : 'Oops, wrong flag') + '</h3>' +
      '<p></p>' +
      '<button type="button">' + (correct ? 'Continue' : 'Try again') + '</button></div>';
    popup.querySelector('p').textContent = text;

    // Confetti for a correct flag
    var colours = ['#7dd3a8', '#e99ac4', '#bfa0ee', '#7cc4e8'];
    for (var n = 0; correct && n < 40; n++) {
      var piece = document.createElement('i');
      piece.style.left = Math.random() * 100 + '%';
      piece.style.background = colours[n % colours.length];
      piece.style.animationDelay = Math.random() * 0.6 + 's';
      popup.append(piece);
    }
    popup.querySelector('button').onclick = function () { popup.remove(); };

    // A lab opens in a <dialog>, so the pop-up must go inside it to appear on top.
    (message.closest('dialog') || document.body).append(popup);
    popup.querySelector('button').focus();
  }

  new MutationObserver(showPopup).observe(message, { childList: true });
})();
