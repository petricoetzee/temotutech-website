// Te Motu Technologies — site behaviour
(function () {
  // Mobile navigation
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
  }

  // Header shadow once the page scrolls
  var header = document.querySelector('.site-header');
  var onScroll = function () { if (header) header.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Open a "More" section when the page is reached through its anchor (e.g. /services#websites)
  var openFromHash = function () {
    if (!location.hash) return;
    var target = document.getElementById(location.hash.slice(1));
    var more = target && target.querySelector('details.more');
    if (more) more.open = true;
  };
  openFromHash();
  window.addEventListener('hashchange', openFromHash);

  // Current year in the footer
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Fade sections in as they scroll into view
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Contact form: sends through Web3Forms once the access key is set.
  // Until then it falls back to opening an email to support@temotutech.co.nz.
  var form = document.getElementById('contact-form');
  if (form) {
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (form.querySelector('[name="botcheck"]').checked) return; // spam trap
      var data = new FormData(form);
      var action = form.getAttribute('action') || '';
      var key = (form.querySelector('[name="access_key"]') || {}).value || '';
      var button = form.querySelector('button[type="submit"]');

      if (key.indexOf('YOUR_') === 0) {
        var subject = 'Website enquiry: ' + (data.get('topic') || 'General');
        var body = 'Name: ' + data.get('name') + '\nEmail: ' + data.get('email') +
          '\nPhone: ' + (data.get('phone') || '') + '\n\n' + data.get('message');
        window.location.href = 'mailto:support@temotutech.co.nz?subject=' +
          encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        return;
      }

      button.disabled = true;
      status.className = 'form-status';
      status.textContent = 'Sending…';
      fetch(action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res.success) throw new Error('send failed');
          form.reset();
          status.className = 'form-status ok';
          status.textContent = 'Thanks, your message is on its way. We will be in touch shortly.';
        })
        .catch(function () {
          status.className = 'form-status err';
          status.innerHTML = 'Sorry, that did not send. Please call <a href="tel:+64274733118">027 473 3118</a> or email <a href="mailto:support@temotutech.co.nz">support@temotutech.co.nz</a>.';
        })
        .finally(function () { button.disabled = false; });
    });
  }
})();
