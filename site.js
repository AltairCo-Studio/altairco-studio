// AltairCo Studio site: fills the page from apps.json.
// The HTML already holds a copy of the content, so the page still works if this file or apps.json fails.
(function () {
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var safeUrl = function (u) {
    u = String(u || '').trim();
    return /^(https?:|mailto:|#|\.?\/|[a-z0-9_-]+\.html)/i.test(u) ? esc(u) : '#';
  };
  var safeColor = function (c, d) {
    return /^#[0-9a-f]{3,8}$/i.test(String(c || '')) ? c : d;
  };

  var ICONS = {
    macmatrix: '<rect x="10" y="18" width="26" height="26" rx="5" transform="rotate(45 23 31)" fill="#7A6CF0"></rect><rect x="26" y="18" width="26" height="26" rx="5" transform="rotate(45 39 31)" fill="#FF7A66" opacity="0.92"></rect>',
    paperless: '<rect width="64" height="64" rx="16" fill="#2A2340"></rect><path d="M22 16h20v32l-4-3-3 3-3-3-3 3-3-3-4 3z" fill="none" stroke="#9D93FF" stroke-width="2.4" stroke-linejoin="round"></path><path d="M27 25h10M27 31h10M27 37h6" stroke="#9D93FF" stroke-width="2.4" stroke-linecap="round"></path>',
    winbox: '<defs><linearGradient id="wbIconG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7C5CFF"></stop><stop offset="1" stop-color="#583CC8"></stop></linearGradient></defs>' +
      '<rect width="64" height="64" rx="15" fill="url(#wbIconG)"></rect>' +
      '<path d="M32 14.5L47.5 22.5L32 30.5L16.5 22.5Z" fill="#FFFFFF"></path>' +
      '<path d="M15.5 25L30.5 32.8V49.5L15.5 41.7Z" fill="#FFFFFF" opacity="0.94"></path>' +
      '<path d="M33.5 32.8L48.5 25V41.7L33.5 49.5Z" fill="#FFFFFF" opacity="0.82"></path>' +
      '<path d="M24.2 18.5L39.8 26.5V31.5" fill="none" stroke="#6A4BE6" stroke-width="2.6" stroke-linejoin="round"></path>',
    star: '<rect width="64" height="64" rx="16" fill="#2A2340"></rect><path d="M32 14C33 26 38 31 50 32C38 33 33 38 32 50C31 38 26 33 14 32C26 31 31 26 32 14Z" fill="#9D93FF"></path>'
  };
  var icon = function (app) {
    var key = ICONS[app.icon] ? app.icon : 'star';
    return '<svg width="60" height="60" viewBox="0 0 64 64" role="img" aria-label="' + esc(app.name) + ' logo">' + ICONS[key] + '</svg>';
  };
  var check = function (c) {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"></path></svg>';
  };
  var chip = function (text, bg, fg) {
    return '<span style="font-size: 13px; font-weight: 600; padding: 8px 12px; border-radius: 999px; background: ' + bg + '; color: ' + fg + '">' + esc(text) + '</span>';
  };

  function appCard(app) {
    var live = app.status === 'live';
    var color = safeColor(app.color, '#9D93FF');
    var feats = (app.features || []).filter(Boolean).map(function (f) {
      return '<li style="display: flex; gap: 12px; align-items: center">' + check(color) + esc(f) + '</li>';
    }).join('');
    var chips = (live && app.badge ? chip(app.badge, '#1F3A33', '#8FE0C8') : '') + (app.platforms ? chip(app.platforms, '#2A2340', '#CFCADF') : '');
    var btnStyle = 'display: inline-flex; align-items: center; min-height: 44px; padding: 0 20px; border-radius: 999px; background: #F2F0F8; color: #120F1C; font-weight: 600; font-size: 15px; text-decoration: none';
    var label = esc(app.button || ('Visit ' + app.name));
    var action = live
      ? '<a href="' + safeUrl(app.link) + '" style="' + btnStyle + '">' + label + '</a>' + (app.note ? '<span style="font-size: 14px; color: #A9A3BE">' + esc(app.note) + '</span>' : '')
      : '<span aria-disabled="true" style="' + btnStyle + '">' + label + '</span>';
    var inner =
      '<div style="display: flex; align-items: center; justify-content: space-between; gap: 16px">' + icon(app) +
      '<div style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end">' + chips + '</div></div>' +
      '<div style="display: flex; flex-direction: column; gap: 10px"><h3 style="margin: 0; font-family: \'Bricolage Grotesque\', sans-serif; font-weight: 700; font-size: 30px; letter-spacing: -0.02em">' + esc(app.name) + '</h3>' +
      '<p style="margin: 0; font-size: 16px; line-height: 1.6; color: #CFCADF">' + esc(app.description) + '</p></div>' +
      (feats ? '<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px; font-size: 15px; color: #CFCADF">' + feats + '</ul>' : '') +
      '<div style="margin-top: auto; padding-top: 4px; display: flex; flex-wrap: wrap; gap: 12px; align-items: center">' + action + '</div>';
    var card = 'scroll-snap-align: start; background: #1B1729; border: 1px solid #2C2640; border-radius: 24px';
    if (live) {
      return '<article style="' + card + '; padding: 36px; display: flex; flex-direction: column; gap: 22px">' + inner + '</article>';
    }
    return '<article aria-label="' + esc(app.name) + ', coming soon" style="position: relative; overflow: hidden; ' + card + '">' +
      '<div style="height: 100%; box-sizing: border-box; padding: 36px; display: flex; flex-direction: column; gap: 22px; filter: grayscale(1); opacity: 0.35">' + inner + '</div>' +
      '<div aria-hidden="true" style="position: absolute; left: -25%; right: -25%; top: 50%; transform: translateY(-50%) rotate(-28deg); background: #9D93FF; color: #120F1C; text-align: center; padding: 16px 0; font-family: \'Bricolage Grotesque\', sans-serif; font-weight: 700; font-size: 26px; letter-spacing: 0.24em; text-transform: uppercase; box-shadow: 0 10px 30px rgba(0,0,0,0.45)">Coming soon</div></article>';
  }

  function updateCard(u) {
    var c = safeColor(u.color, '#9D93FF');
    var meta = [u.date, u.tag].filter(Boolean).map(esc).join(' · ');
    return '<a href="' + safeUrl(u.link || '#updates') + '" style="display: flex; flex-direction: column; gap: 14px; padding: 32px; border-radius: 24px; background: #1B1729; border: 1px solid #2C2640; color: #F2F0F8; text-decoration: none">' +
      '<span style="display: flex; align-items: center; gap: 10px; font-size: 13px; color: #A9A3BE"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C12.6 8 16 11.4 22 12C16 12.6 12.6 16 12 22C11.4 16 8 12.6 2 12C8 11.4 11.4 8 12 2Z" fill="' + c + '"></path></svg>' + meta + '</span>' +
      '<span style="font-family: \'Bricolage Grotesque\', sans-serif; font-size: 22px; font-weight: 700; line-height: 1.3">' + esc(u.title) + '</span>' +
      (u.text ? '<span style="font-size: 15px; line-height: 1.6; color: #CFCADF">' + esc(u.text) + '</span>' : '') + '</a>';
  }

  function render(d) {
    var banner = document.getElementById('banner');
    if (banner && d.banner) {
      if (!d.banner.show) { banner.style.display = 'none'; }
      else {
        banner.style.display = 'flex';
        banner.setAttribute('href', safeUrl(d.banner.link));
        banner.querySelector('[data-label]').textContent = d.banner.label || '';
        banner.querySelector('[data-text]').textContent = d.banner.text || '';
      }
    }
    var apps = (d.apps || []).filter(function (a) { return a && a.name && a.status !== 'hidden'; });
    var shelf = document.getElementById('app-shelf');
    if (shelf && apps.length) shelf.innerHTML = apps.map(appCard).join('');
    var fa = document.getElementById('footer-apps');
    if (fa && apps.length) {
      fa.innerHTML = apps.map(function (a) {
        return a.status === 'live'
          ? '<a href="' + safeUrl(a.link) + '" style="color: #A9A3BE">' + esc(a.name) + '</a>'
          : '<span style="color: #A9A3BE">' + esc(a.name) + ' (soon)</span>';
      }).join('');
    }
    var ug = document.getElementById('updates-grid');
    var ups = (d.updates || []).filter(function (u) { return u && u.title; });
    if (ug) {
      if (ups.length) ug.innerHTML = ups.slice(0, 3).map(updateCard).join('');
      else document.getElementById('updates').style.display = 'none';
    }
    if (d.contact) {
      if (d.contact.email) {
        document.querySelectorAll('[data-email]').forEach(function (a) {
          var subj = a.getAttribute('data-email');
          a.setAttribute('href', 'mailto:' + d.contact.email + (subj ? '?subject=' + encodeURIComponent(subj) : ''));
          if (a.hasAttribute('data-email-text')) a.lastChild.textContent = '\n' + d.contact.email + '\n';
        });
      }
      if (d.contact.github) {
        document.querySelectorAll('[data-github]').forEach(function (a) { a.setAttribute('href', safeUrl(d.contact.github)); });
      }
    }
  }

  fetch('apps.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(render)
    .catch(function () { /* keep the built-in content */ });
})();
