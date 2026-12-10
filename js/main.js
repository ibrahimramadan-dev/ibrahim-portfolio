/* ============================================================
   Portfolio interactions
   - demo viewer (iframe overlay for the three demo systems)
   - WhatsApp message chooser (business vs personal number)
   - phone gate before opening a demo (12 hours per device)
   ============================================================ */

/* The three demos are hosted on the live site. If you add a local
   demos/ folder next to index.html, change this to 'demos/'. */
var DEMO_BASE = 'https://ibrahimramadan.surge.sh/demos/';

var BIZ_WHATSAPP = 'https://wa.me/201034135022?text=';
var PERSONAL_WHATSAPP = 'https://wa.me/201034039120?text=';
var DEFAULT_MESSAGE = 'أهلاً إبراهيم، شفت صفحتك وعايز أتكلم معاك عن سيستم';

/* ---------- demo viewer ---------- */

function initDemoViewer() {
  var viewer = document.getElementById('viewer');
  var frame = document.getElementById('vframe');
  var titleEl = document.getElementById('vtitle');
  if (!viewer || !frame || !titleEl) return;

  var waLink = document.getElementById('vwa');

  function openDemo(key, title) {
    frame.src = DEMO_BASE + key + '/';
    titleEl.textContent = title || '';
    if (waLink) {
      waLink.href =
        BIZ_WHATSAPP +
        encodeURIComponent(
          'أهلاً إبراهيم، شفت صفحتك وعايز زي: ' + (title || 'السيستم ده') + ' لشغلي'
        );
    }
    viewer.classList.add('on');
    document.body.classList.add('vo');
    if (location.hash !== '#demo-' + key) {
      history.replaceState(null, '', '#demo-' + key);
    }
  }

  function closeDemo() {
    viewer.classList.remove('on');
    document.body.classList.remove('vo');
    frame.src = 'about:blank';
    history.replaceState(null, '', location.pathname);
  }

  document.querySelectorAll('[data-demo]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openDemo(btn.dataset.demo, btn.dataset.title);
    });
  });

  var closeBtn = document.getElementById('vclose');
  if (closeBtn) closeBtn.addEventListener('click', closeDemo);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && viewer.classList.contains('on')) closeDemo();
  });

  /* open straight away when the page loads with #demo-inventory etc. */
  var hash = location.hash.match(/^#demo-(inventory|store|clinic)$/);
  if (hash) {
    var target = document.querySelector('[data-demo="' + hash[1] + '"]');
    openDemo(hash[1], target ? target.dataset.title : '');
  }
}

/* ---------- WhatsApp chooser ---------- */

function initWhatsAppChooser() {
  var chooser = document.getElementById('wachoose');
  if (!chooser) return;

  var bizLink = document.getElementById('wo1');
  var personalLink = document.getElementById('wo2');

  function setMessage(text) {
    bizLink.href = BIZ_WHATSAPP + encodeURIComponent(text);
    personalLink.href = PERSONAL_WHATSAPP + encodeURIComponent(text);
  }

  function openChooser(e, text) {
    if (e) e.preventDefault();
    setMessage(text || DEFAULT_MESSAGE);
    chooser.classList.add('open');
  }

  function closeChooser() {
    chooser.classList.remove('open');
  }

  document.querySelectorAll('[data-wa]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      openChooser(e, 'أهلاً إبراهيم، شفت صفحتك وعايز أعرف تفاصيل وأسعار: ' + btn.dataset.wa);
    });
  });

  /* every plain WhatsApp link on the page asks which number first */
  document.querySelectorAll('a[href*="wa.me/201034135022"]').forEach(function (a) {
    if (a.classList.contains('wopt') || a.hasAttribute('data-wa')) return;
    if (a.closest('footer') || a.closest('#contact') || a.closest('#viewer')) return;
    a.addEventListener('click', function (e) {
      openChooser(e, DEFAULT_MESSAGE);
    });
  });

  var closeBtn = document.getElementById('wcclose');
  if (closeBtn) closeBtn.addEventListener('click', closeChooser);

  chooser.addEventListener('click', function (e) {
    if (e.target === chooser) closeChooser();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeChooser();
  });
}

/* ---------- phone gate before a demo opens ---------- */

function initDemoGate() {
  var gate = document.getElementById('gate');
  if (!gate) return;

  var pending = null;
  var STORAGE_KEY = 'fb_demo_ok';
  var TTL = 12 * 60 * 60 * 1000; /* 12 hours */

  function unlocked() {
    try {
      return Date.now() - parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10) < TTL;
    } catch (e) {
      return false;
    }
  }

  function openGate(btn) {
    pending = btn;
    gate.classList.add('open');
    setTimeout(function () {
      var phone = document.getElementById('gphone');
      if (phone) phone.focus();
    }, 120);
  }

  function closeGate() {
    gate.classList.remove('open');
  }

  /* capture phase: stop the demo button before the viewer listener sees it */
  document.addEventListener(
    'click',
    function (e) {
      var btn = e.target.closest && e.target.closest('[data-demo]');
      if (!btn) return;
      if (btn.__pass) {
        btn.__pass = false;
        return;
      }
      if (unlocked()) return;
      e.preventDefault();
      e.stopPropagation();
      openGate(btn);
    },
    true
  );

  document.querySelectorAll('[data-vid]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var video = document.getElementById('video');
      if (video) video.scrollIntoView({ behavior: 'smooth' });
    });
  });

  var closeBtn = document.getElementById('gclose');
  if (closeBtn) closeBtn.addEventListener('click', closeGate);

  gate.addEventListener('click', function (e) {
    if (e.target === gate) closeGate();
  });

  var openBtn = document.getElementById('gopen');
  if (openBtn) {
    openBtn.addEventListener('click', function () {
      var input = document.getElementById('gphone');
      var err = document.getElementById('gerr');
      var value = (input.value || '').replace(/\D/g, '');

      if (!/^01\d{9}$/.test(value)) {
        err.textContent = 'اكتب رقم موبايل مصري صحيح (11 رقم)';
        return;
      }
      err.textContent = '';
      try {
        localStorage.setItem(STORAGE_KEY, String(Date.now()));
      } catch (e) {}

      closeGate();
      var btn = pending;
      pending = null;
      if (btn) {
        btn.__pass = true;
        btn.click();
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', function () {
  initDemoViewer();
  initWhatsAppChooser();
  initDemoGate();
});
