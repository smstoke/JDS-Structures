// Mobile menu
(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Close' : 'Menu';
  });
})();

// Portfolio filter + lightbox
(function () {
  var gallery = document.querySelector('.gallery');
  if (!gallery) return;
  var items = Array.prototype.slice.call(gallery.querySelectorAll('.project'));

  document.querySelectorAll('.filter').forEach(function (f) {
    f.addEventListener('click', function () {
      document.querySelectorAll('.filter').forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
      f.setAttribute('aria-pressed', 'true');
      var cat = f.dataset.filter;
      items.forEach(function (it) { it.hidden = cat !== 'all' && it.dataset.cat !== cat; });
    });
  });

  var box = document.getElementById('lightbox');
  var img = box.querySelector('img');
  var cap = box.querySelector('p');
  var current = 0;
  function visible() { return items.filter(function (i) { return !i.hidden; }); }
  function show(i) {
    var list = visible();
    current = (i + list.length) % list.length;
    var el = list[current];
    img.src = el.querySelector('img').src;
    img.alt = el.querySelector('img').alt;
    cap.textContent = el.querySelector('.title').textContent;
  }
  function open(el) { show(visible().indexOf(el)); box.hidden = false; box.querySelector('.close').focus(); document.body.style.overflow = 'hidden'; }
  function close() { box.hidden = true; document.body.style.overflow = ''; if (visible()[current]) visible()[current].focus(); }
  items.forEach(function (it) { it.addEventListener('click', function () { open(it); }); });
  box.querySelector('.close').addEventListener('click', close);
  box.querySelector('.prev').addEventListener('click', function () { show(current - 1); });
  box.querySelector('.next').addEventListener('click', function () { show(current + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
})();

// Analytics events. Sent only if Plausible or GA4 is loaded (see partials/analytics.njk).
function track(name, props) {
  try {
    if (window.plausible) window.plausible(name, { props: props || {} });
    if (window.gtag) window.gtag('event', name, props || {});
  } catch (e) { /* analytics must never break the page */ }
}
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href^="tel:"], a[href^="mailto:"]');
  if (!a) return;
  track(a.href.indexOf('tel:') === 0 ? 'phone_click' : 'email_click', { page: location.pathname });
});
(function () {
  var form = document.querySelector('.quote-form');
  if (!form) return;
  form.addEventListener('submit', function () {
    var type = form.querySelector('input[name="Project type"]:checked');
    track('quote_submit', { project_type: type ? type.value : '' });
  });
})();

// Hide the building sections when the request is not for a post frame building
(function () {
  var section = document.querySelector('.building-fields');
  if (!section) return;
  function sync() {
    var picked = document.querySelector('input[name="Project type"]:checked');
    var on = !picked || picked.value === 'Post frame building';
    section.hidden = !on;
    section.querySelectorAll('input, select, textarea').forEach(function (el) { el.disabled = !on; });
  }
  document.querySelectorAll('input[name="Project type"]').forEach(function (r) { r.addEventListener('change', sync); });
  sync();
})();

// Prefill "Build site location" from ?town= (links from the service-area pages)
(function () {
  var field = document.getElementById('site');
  if (!field || field.value) return;
  var town;
  try { town = new URLSearchParams(location.search).get('town'); } catch (e) { return; }
  if (!town) return;
  town = town.replace(/[^\w\s.,'-]/g, '').trim().slice(0, 60);
  if (town) field.value = town + ', ID';
})();
