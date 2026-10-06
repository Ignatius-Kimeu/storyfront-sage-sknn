/* Sage Sknn Aesthetics — shared site script (vanilla, no build step) */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.remove('no-js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var WA_NUMBER = '254797325172';
  var CALENDLY = 'https://calendly.com/beautysquareke/sage';
  var CAL_PARAMS = '?hide_gdpr_banner=1&primary_color=2e4630&text_color=1f2b22';

  /* ---------- splash ---------- */
  var splash = document.querySelector('.splash');
  function hideSplash() { if (splash) { splash.classList.add('done'); setTimeout(function () { splash.remove(); }, 700); } }
  if (splash) { window.addEventListener('load', function () { setTimeout(hideSplash, 350); }); setTimeout(hideSplash, 3500); }

  /* ---------- smart sticky header ---------- */
  var hdr = document.querySelector('.hdr');
  if (hdr) {
    var lastY = window.scrollY, ticking = false;
    document.body.classList.add('hdr-shown');
    var update = function () {
      var y = window.scrollY;
      hdr.classList.toggle('scrolled', y > 10);
      if (!document.body.classList.contains('menu-open')) {
        if (y > lastY && y > 140) { hdr.classList.add('hide'); document.body.classList.remove('hdr-shown'); }
        else if (y < lastY - 2 || y <= 140) { hdr.classList.remove('hide'); document.body.classList.add('hdr-shown'); }
      }
      lastY = y; ticking = false;
    };
    window.addEventListener('scroll', function () { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    update();
  }

  /* ---------- mobile menu ---------- */
  var mbtn = document.querySelector('.menu-btn');
  if (mbtn) {
    mbtn.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      mbtn.setAttribute('aria-expanded', open);
      document.querySelector('.mnav').setAttribute('aria-hidden', !open);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { mbtn.click(); mbtn.focus(); }
    });
  }

  /* ---------- WhatsApp pre-filled messages ---------- */
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    var topic = a.getAttribute('data-wa');
    var msg = 'Hi Sage Sknn! I found you on your website and I\'d like to book' + (topic ? ' a ' + topic : ' a treatment') + '.\n\n' +
      'Name: \nTreatment: ' + (topic || '') + '\nPreferred day & time: \nFirst visit to Sage? (Yes/No): \nAny skin concerns we should know about: ';
    a.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
    a.target = '_blank'; a.rel = 'noopener';
  });

  /* ---------- Calendly: load only when someone actually wants to book ---------- */
  var calLoading = null;
  function loadCalendly() {
    if (window.Calendly) return Promise.resolve();
    if (calLoading) return calLoading;
    calLoading = new Promise(function (res, rej) {
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://assets.calendly.com/assets/external/widget.css'; document.head.appendChild(l);
      var s = document.createElement('script'); s.src = 'https://assets.calendly.com/assets/external/widget.js'; s.async = true;
      s.onload = function () { res(); }; s.onerror = rej; document.head.appendChild(s);
      setTimeout(function () { if (!window.Calendly) rej(new Error('timeout')); }, 8000);
    });
    return calLoading;
  }
  document.querySelectorAll('[data-book]').forEach(function (a) {
    a.href = CALENDLY; a.target = '_blank'; a.rel = 'noopener';
    a.addEventListener('click', function (e) {
      e.preventDefault();
      loadCalendly().then(function () { window.Calendly.initPopupWidget({ url: CALENDLY + CAL_PARAMS }); })
        .catch(function () { window.open(CALENDLY, '_blank', 'noopener'); });
    });
  });
  var calBox = document.getElementById('calendly');
  if (calBox && 'IntersectionObserver' in window) {
    var calIO = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      calIO.disconnect();
      loadCalendly().then(function () {
        calBox.innerHTML = '';
        var d = document.createElement('div'); d.className = 'calendly-inline-widget'; calBox.appendChild(d);
        window.Calendly.initInlineWidget({ url: CALENDLY + CAL_PARAMS, parentElement: d });
      }).catch(function () { /* fallback link already in the box */ });
    }, { rootMargin: '300px 0px' });
    calIO.observe(calBox);
  }

  /* ---------- scroll reveal ---------- */
  var rvs = document.querySelectorAll('.rv, .arch-photo');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    rvs.forEach(function (el) { io.observe(el); });
  } else { rvs.forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- today's hours ---------- */
  var today = new Date().getDay();
  document.querySelectorAll('.hours [data-days]').forEach(function (dt) {
    if (dt.getAttribute('data-days').split(',').indexOf(String(today)) > -1) {
      dt.classList.add('today'); if (dt.nextElementSibling) dt.nextElementSibling.classList.add('today');
    }
  });

  /* ---------- icons ---------- */
  var ICON = {
    on: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    off: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6M16 9l6 6"/></svg>',
    fs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>'
  };

  /* ---------- films: posters until tapped, one sound at a time ---------- */
  var films = [].slice.call(document.querySelectorAll('.film'));
  function stopOthers(keep) {
    films.forEach(function (f) {
      if (f === keep) return;
      var v = f.querySelector('video');
      if (v && !v.paused) { v.pause(); f.classList.remove('playing'); f.classList.add('paused'); }
    });
    var hv = document.querySelector('.vlb video'); if (hv && keep) hv.pause();
  }
  films.forEach(function (f) {
    var v = f.querySelector('video'), poster = f.querySelector('.poster');
    var ctl = document.createElement('div'); ctl.className = 'ctl';
    ctl.innerHTML = '<button type="button" class="snd" aria-label="Mute">' + ICON.on + '</button><button type="button" class="fsb" aria-label="Full screen">' + ICON.fs + '</button>';
    var tap = document.createElement('button'); tap.type = 'button'; tap.className = 'tap'; tap.setAttribute('aria-label', 'Play or pause ' + (f.getAttribute('data-title') || 'video'));
    f.appendChild(tap); f.appendChild(ctl);
    var snd = ctl.querySelector('.snd');
    function setSnd() { snd.innerHTML = v.muted ? ICON.off : ICON.on; snd.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Mute'); }
    function play() {
      stopOthers(f);
      if (!v.getAttribute('src')) { v.src = v.getAttribute('data-src'); }
      v.muted = false; setSnd();
      var p = v.play(); f.classList.add('playing'); f.classList.remove('paused');
      if (p && p.catch) p.catch(function () { v.muted = true; setSnd(); v.play(); });
    }
    poster.addEventListener('click', play);
    tap.addEventListener('click', function () {
      if (v.paused) play(); else { v.pause(); f.classList.remove('playing'); f.classList.add('paused'); }
    });
    snd.addEventListener('click', function (e) {
      e.stopPropagation();
      if (v.muted) { films.forEach(function (o) { var ov = o.querySelector('video'); if (o !== f && ov) { ov.muted = true; var b = o.querySelector('.snd'); if (b) b.innerHTML = ICON.off; } }); }
      v.muted = !v.muted; setSnd();
    });
    ctl.querySelector('.fsb').addEventListener('click', function (e) {
      e.stopPropagation();
      if (v.requestFullscreen) v.requestFullscreen(); else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
    });
    v.addEventListener('ended', function () { f.classList.remove('playing', 'paused'); v.currentTime = 0; });
  });

  /* ---------- video lightbox (hero reels) ---------- */
  var vlb = null;
  function openVideo(src, poster, title) {
    stopOthers(null);
    if (!vlb) {
      vlb = document.createElement('div'); vlb.className = 'lb vlb'; vlb.setAttribute('role', 'dialog'); vlb.setAttribute('aria-modal', 'true');
      vlb.innerHTML = '<div class="lb-top"><span class="lb-count"></span><button type="button" class="lb-x" aria-label="Close video">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
        '<div class="lb-stage"><video playsinline controls controlslist="nodownload" style="max-height:100%;max-width:100%;border-radius:10px"></video></div><p class="lb-cap"></p>';
      document.body.appendChild(vlb);
      var close = function () { var vv = vlb.querySelector('video'); vv.pause(); vv.removeAttribute('src'); vv.load(); vlb.classList.remove('open'); document.body.style.overflow = ''; };
      vlb.querySelector('.lb-x').addEventListener('click', close);
      vlb.addEventListener('click', function (e) { if (e.target === vlb || e.target.classList.contains('lb-stage')) close(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && vlb.classList.contains('open')) close(); });
    }
    var vv = vlb.querySelector('video');
    vv.poster = poster || ''; vv.src = src; vv.muted = false;
    vlb.querySelector('.lb-cap').textContent = title || '';
    vlb.classList.add('open'); document.body.style.overflow = 'hidden';
    vlb.querySelector('.lb-x').focus();
    var p = vv.play(); if (p && p.catch) p.catch(function () {});
  }

  /* ---------- hero: 3D reel ring ---------- */
  var reelsEl = document.querySelector('.reels');
  if (reelsEl) {
    var ring = reelsEl.querySelector('.ring');
    var reels = [].slice.call(ring.querySelectorAll('.reel'));
    var n = reels.length, step = 360 / n, idx = 0, auto = null, tiltX = 0, tiltY = 0;
    // coverflow-style 3D fan: the front reel faces you, two either side angle away into depth
    function layout() {
      var w = reels[0].offsetWidth, cur = ((idx % n) + n) % n;
      reels.forEach(function (el, i) {
        var d = i - cur; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
        var a = Math.abs(d), s = d < 0 ? -1 : 1;
        var x = a === 0 ? 0 : s * (w * 0.62 + (a - 1) * w * 0.42);
        el.style.transform = 'translate(-50%,-50%) translateX(' + x + 'px) translateZ(' + (-a * 150) + 'px) rotateY(' + (-s * Math.min(a, 2) * 32) + 'deg)';
        el.style.zIndex = 10 - a;
        el.style.opacity = a > 2 ? 0 : 1;
        el.style.pointerEvents = a > 2 ? 'none' : '';
        el.classList.toggle('front', a === 0);
        el.setAttribute('aria-hidden', a === 0 ? 'false' : 'true');
        el.tabIndex = a === 0 ? 0 : -1;
      });
      ring.style.transform = 'rotateX(' + tiltX + 'deg) rotateY(' + tiltY + 'deg)';
    }
    function go(d) { idx += d; layout(); }
    function startAuto() { if (reduce) return; stopAuto(); auto = setInterval(function () { go(1); }, 3800); }
    function stopAuto() { if (auto) clearInterval(auto); auto = null; }
    reels.forEach(function (el, i) {
      el.addEventListener('click', function () {
        var cur = ((idx % n) + n) % n;
        if (cur === i) { stopAuto(); openVideo(el.getAttribute('data-full'), el.getAttribute('data-poster'), el.getAttribute('data-title')); }
        else { var d = i - cur; if (d > n / 2) d -= n; if (d < -n / 2) d += n; go(d); startAuto(); }
      });
    });
    reelsEl.querySelector('.prev').addEventListener('click', function () { go(-1); startAuto(); });
    reelsEl.querySelector('.next').addEventListener('click', function () { go(1); startAuto(); });
    // swipe / drag
    var sx = null;
    reelsEl.addEventListener('pointerdown', function (e) { sx = e.clientX; });
    reelsEl.addEventListener('pointerup', function (e) { if (sx === null) return; var dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 40) { go(dx < 0 ? 1 : -1); startAuto(); } });
    // pointer tilt (desktop only)
    if (!reduce && window.matchMedia('(hover:hover)').matches) {
      var hero = document.querySelector('.hero'), tq = false;
      hero.addEventListener('pointermove', function (e) {
        if (tq) return; tq = true;
        requestAnimationFrame(function () {
          var b = hero.getBoundingClientRect();
          tiltY = ((e.clientX - b.left) / b.width - 0.5) * 10;
          tiltX = -((e.clientY - b.top) / b.height - 0.5) * 6;
          layout(); tq = false;
        });
      });
      reelsEl.addEventListener('mouseenter', stopAuto);
      reelsEl.addEventListener('mouseleave', startAuto);
    }
    window.addEventListener('resize', layout);
    layout(); startAuto();
    // only run the muted loops while the hero is on screen
    var loops = reels.map(function (r) { return r.querySelector('video'); }).filter(Boolean);
    if (reduce) { loops.forEach(function (v) { v.removeAttribute('autoplay'); v.pause(); }); }
    else if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        loops.forEach(function (v) { if (es[0].isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); });
        if (es[0].isIntersecting) startAuto(); else stopAuto();
      }).observe(reelsEl);
    }
  }

  /* ---------- hero: drifting sage leaves (Three.js, generated in code) ---------- */
  var cv = document.querySelector('canvas.leaves');
  if (cv && window.THREE && !reduce) {
    try {
      var T = window.THREE;
      var r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'low-power' });
      r.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      var s = new T.Scene(), c = new T.PerspectiveCamera(50, 1, 0.1, 60);
      s.fog = new T.Fog(0x18261c, 4, 15);
      var sh = new T.Shape(); sh.moveTo(0, -0.7); sh.quadraticCurveTo(0.42, -0.1, 0, 0.7); sh.quadraticCurveTo(-0.42, -0.1, 0, -0.7);
      var g = new T.ShapeGeometry(sh, 10), pos = g.attributes.position;
      for (var i = 0; i < pos.count; i++) { var x = pos.getX(i); pos.setZ(i, -x * x * 0.9); }
      g.computeVertexNormals();
      var mobile = window.innerWidth < 760, N = mobile ? 90 : 170;
      var mesh = new T.InstancedMesh(g, new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.6, metalness: 0.05 }), N);
      var cols = ['#598158', '#7FA67C', '#A9C6A3', '#3F6343', '#C9A25E'].map(function (h) { return new T.Color(h); });
      var d = [], o = new T.Object3D();
      for (i = 0; i < N; i++) {
        d.push({ x: (Math.random() - 0.5) * 16, y: (Math.random() - 0.5) * 9, z: -Math.random() * 9 + 1, rx: Math.random() * 6, ry: Math.random() * 6, sp: 0.15 + Math.random() * 0.4, s: 0.2 + Math.random() * 0.4 });
        mesh.setColorAt(i, cols[i % 13 === 0 ? 4 : i % 4]);
      }
      s.add(mesh); s.add(new T.AmbientLight(0xffffff, 0.5));
      var dl = new T.DirectionalLight(0xfff4dc, 1.1); dl.position.set(3, 4, 5); s.add(dl);
      c.position.z = 6;
      var mx = 0, my = 0, vis = true, t0 = performance.now();
      var size = function () { var w = cv.clientWidth, h = cv.clientHeight; r.setSize(w, h, false); c.aspect = w / h; c.updateProjectionMatrix(); };
      size(); window.addEventListener('resize', size);
      window.addEventListener('pointermove', function (e) { mx = e.clientX / window.innerWidth * 2 - 1; my = -(e.clientY / window.innerHeight * 2 - 1); }, { passive: true });
      new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(cv);
      var tick = function (now) {
        requestAnimationFrame(tick);
        if (!vis || document.hidden) return;
        var t = (now - t0) / 1000;
        for (var j = 0; j < N; j++) {
          var p = d[j], y = p.y - ((t * p.sp * 0.45) % 9); if (y < -4.5) y += 9;
          var dx = p.x - mx * 5, dy = y - my * 3, dd = Math.hypot(dx, dy) || 1, push = dd < 1.8 ? (1.8 - dd) * 0.6 : 0;
          o.position.set(p.x + dx / dd * push + Math.sin(t * 0.5 + j) * 0.3, y + dy / dd * push, p.z);
          o.rotation.set(p.rx + t * p.sp, p.ry + t * 0.3 * p.sp, Math.sin(t + j) * 0.5);
          o.scale.setScalar(p.s); o.updateMatrix(); mesh.setMatrixAt(j, o.matrix);
        }
        mesh.instanceMatrix.needsUpdate = true;
        c.position.x += (mx * 0.5 - c.position.x) * 0.04; c.position.y += (my * 0.3 - c.position.y) * 0.04; c.lookAt(0, 0, -2);
        r.render(s, c);
      };
      requestAnimationFrame(tick);
    } catch (err) { cv.remove(); }
  }

  /* ---------- reviews scroller ---------- */
  var rl = document.querySelector('.reviews');
  if (rl) {
    var by = function () { var c1 = rl.querySelector('.review'); return c1 ? c1.offsetWidth + 20 : 320; };
    var p1 = document.querySelector('.rev-prev'), n1 = document.querySelector('.rev-next');
    if (p1) p1.addEventListener('click', function () { rl.scrollBy({ left: -by(), behavior: reduce ? 'auto' : 'smooth' }); });
    if (n1) n1.addEventListener('click', function () { rl.scrollBy({ left: by(), behavior: reduce ? 'auto' : 'smooth' }); });
  }

  /* ---------- services chips: highlight current section ---------- */
  var chips = document.querySelectorAll('.chips a');
  if (chips.length && 'IntersectionObserver' in window) {
    var map = {};
    chips.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          chips.forEach(function (a) { a.classList.remove('on'); });
          map[e.target.id].classList.add('on');
          map[e.target.id].scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'auto' });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('.menu-sec[id]').forEach(function (s2) { cio.observe(s2); });
  }

  /* ---------- gallery lightbox ---------- */
  var gal = [].slice.call(document.querySelectorAll('.gallery button'));
  if (gal.length) {
    var lb = document.querySelector('.lb.photo'), img = lb.querySelector('img'), cap = lb.querySelector('.lb-cap'), cnt = lb.querySelector('.lb-count'), cur = 0, opener = null;
    var show = function (i) {
      cur = (i + gal.length) % gal.length; var b = gal[cur];
      img.src = b.getAttribute('data-full'); img.alt = b.querySelector('img').alt;
      cap.textContent = b.getAttribute('data-cap'); cnt.textContent = (cur + 1) + ' / ' + gal.length;
      var cl = img.cloneNode(true); img.parentNode.replaceChild(cl, img); img = cl;
    };
    var open = function (i) { opener = gal[i]; show(i); lb.classList.add('open'); document.body.style.overflow = 'hidden'; lb.querySelector('.lb-x').focus(); };
    var close = function () { lb.classList.remove('open'); document.body.style.overflow = ''; if (opener) opener.focus(); };
    gal.forEach(function (b, i) { b.addEventListener('click', function () { open(i); }); });
    lb.querySelector('.lb-x').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', function () { show(cur - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { show(cur + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb-stage')) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1);
    });
    var tx = null;
    lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });
  }

  /* year */
  document.querySelectorAll('.yr').forEach(function (e) { e.textContent = new Date().getFullYear(); });
})();
