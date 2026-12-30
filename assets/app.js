/* Fills picture slots and builds the shop list from assets/site-data.js.
   Nothing here needs editing: change paths, products and buyUrl links in site-data.js. */
(function () {
  var data = window.BENTHAM_FOX;
  if (!data) return;

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') node.textContent = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }
  function filled(path) { return typeof path === 'string' && path.trim() !== ''; }
  function isLink(url) { return typeof url === 'string' && /^https:\/\/\S+$/i.test(url.trim()); }
  function formatPrice(n) {
    return '$' + (Math.round(n * 100) % 100 === 0 ? String(Math.round(n)) : Number(n).toFixed(2));
  }

  // A labelled placeholder box, or the picture once its path is set.
  function slotNode(cls, label, size, src, alt) {
    if (filled(src)) {
      var img = el('img', { src: src.trim(), alt: alt || '', loading: 'lazy', decoding: 'async' });
      return el('span', { class: 'slot has-image ' + cls }, [img]);
    }
    return el('span', { class: 'slot ' + cls, role: 'img', 'aria-label': 'Placeholder: ' + label }, [
      el('span', { class: 'slot-label', text: label }),
      el('span', { class: 'slot-size', text: size })
    ]);
  }

  // Fixed slots written into the pages (logo, home stickers, about picture).
  var images = data.images || {};
  Array.prototype.forEach.call(document.querySelectorAll('[data-slot]'), function (box) {
    var cfg = images[box.getAttribute('data-slot')];
    if (!cfg) return;
    var decorative = box.getAttribute('aria-hidden') === 'true';
    if (filled(cfg.src)) {
      box.textContent = '';
      box.classList.add('has-image');
      box.removeAttribute('role');
      box.removeAttribute('aria-label');
      box.appendChild(el('img', { src: cfg.src.trim(), alt: decorative ? '' : (cfg.alt || '') }));
    } else {
      var label = box.querySelector('.slot-label');
      var size = box.querySelector('.slot-size');
      if (label && cfg.slot) label.textContent = cfg.slot;
      if (size && cfg.size) size.textContent = cfg.size;
      if (!decorative && cfg.slot) box.setAttribute('aria-label', 'Placeholder: ' + cfg.slot);
    }
  });

  // Shop
  var grid = document.getElementById('product-grid');
  if (grid) {
    data.products.forEach(function (p) {
      if (p.status === 'hidden') return;
      var live = isLink(p.buyUrl);
      var titleId = 'product-' + p.id;
      var action = live
        ? el('a', { class: 'button button-small', href: p.buyUrl.trim(), target: '_blank', rel: 'noopener', 'aria-describedby': titleId, text: 'Buy on Fourthwall' })
        : el('p', { class: 'status-soon', text: 'Coming soon' });
      grid.appendChild(el('li', { class: 'product', id: p.id }, [
        slotNode('slot-product', p.slot || (p.name + ' picture goes here'), data.productSlotSize || '', p.image, p.imageAlt || p.name),
        el('h2', { id: titleId, text: p.name }),
        el('p', { class: 'intro', text: p.intro }),
        // The public build sets hidePricesUntilLive, so a price shows only once the item can be bought.
        (data.hidePricesUntilLive && !live) ? null : el('p', { class: 'price', text: formatPrice(p.price) + ' ' + (data.currency || 'USD') }),
        action
      ]));
    });
  }
})();
