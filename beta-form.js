// Beta tester form: opens from the "Coming soon" badge, sends without leaving the page.
(function () {
  var dialog = document.getElementById('betaDialog');
  var form = document.getElementById('betaForm');
  var status = document.getElementById('betaStatus');
  var send = document.getElementById('betaSend');
  var thanks = document.getElementById('betaThanks');

  document.getElementById('betaOpen').addEventListener('click', function () {
    dialog.showModal();
  });
  dialog.querySelectorAll('[data-close]').forEach(function (b) {
    b.addEventListener('click', function () { dialog.close(); });
  });

  // Ticked boxes go as one line, so the email reads "eBay, Whatnot".
  function fields() {
    var data = new FormData(form);
    ['games', 'sell_on'].forEach(function (name) {
      var picked = data.getAll(name);
      data.delete(name);
      if (picked.length) data.set(name, picked.join(', '));
    });
    return data;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    send.disabled = true;
    status.textContent = 'Sending...';
    fetch(form.action, {
      method: 'POST',
      body: fields(),
      headers: { Accept: 'application/json' }
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      form.hidden = true;
      thanks.hidden = false;
    }).catch(function () {
      status.textContent = 'That didn\'t send. Please try again, or email jperry@cardsynccore.com.';
    }).finally(function () {
      send.disabled = false;
    });
  });
})();
