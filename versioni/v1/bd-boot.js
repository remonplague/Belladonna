/* Belladonna - avvio (the26thforce.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   Si carica per primo dal riquadro "in cima": prepara i dati salvati, il tema e l'ingresso riservato
   (per i Dormienti un muro di mattoni; con una goccia di belladonna, la porta della Soglia). */
(function () {
  /* I dati salvati nel browser prendono il prefisso "bd:", cosi' non si mescolano con quelli
     di altri forum sulle pagine condivise di msg.forumfree.it */
  try {
    var P = /^(wg|al|olf)[-_]/, S = Storage.prototype;
    ['getItem', 'setItem', 'removeItem'].forEach(function (m) {
      var o = S[m];
      S[m] = function (k) {
        var a = [].slice.call(arguments);
        if (typeof k === 'string' && P.test(k)) a[0] = 'bd:' + k;
        return o.apply(this, a);
      };
    });
  } catch (e) {}
  var H = document.documentElement;
  /* segnale per la base di emergenza in "Colori e stili": la grafica completa e' arrivata */
  H.classList.add('olf-skin', 'bd-skin');
  /* tema: Candela (predefinito, scuro) o Magnolia (chiaro) */
  try { if (localStorage.getItem('wg-theme') === 'light') H.classList.add('wg-light'); } catch (e) {}
  /* ingresso riservato: chi non ha un account vede solo un muro */
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add('al-locked');
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = document.createElement('style');
  css.textContent =
    '#al-gate{display:none}' +
    'html.al-locked body>*:not(#al-gate){display:none!important}' +
    'html.al-locked body{overflow:hidden!important;padding:0!important;background:#09070b!important}' +
    'html.al-locked body::before,html.al-locked body::after{content:none!important}' +
    'html.al-locked #al-gate{display:block;position:fixed;inset:0;z-index:9;overflow:hidden;background:#09070b;font-family:"EB Garamond",Georgia,serif;color:#efe5d3}' +
    /* il vicolo: la foto del borgo di notte, sfocata */
    '#al-gate .sg-alley{position:absolute;inset:-20px;background:url("https://images.unsplash.com/photo-1669406999318-4ac6e433afda?w=1800&q=60&auto=format&fit=crop") center/cover no-repeat;filter:saturate(.55) blur(3px) brightness(.26)}' +
    '#al-gate .sg-alley::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 40% 55% at 50% 50%,rgba(217,168,91,.16),transparent 70%),radial-gradient(ellipse 120% 90% at 50% 50%,transparent 40%,rgba(0,0,0,.88))}' +
    '#al-gate canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}' +
    /* il muro dei Dormienti */
    '#al-gate .sg-wall{position:absolute;left:50%;top:50%;width:min(460px,90vw);height:min(640px,86vh);transform:translate(-50%,-50%);border-radius:999px 999px 6px 6px;overflow:hidden;' +
    'background:repeating-linear-gradient(0deg,rgba(0,0,0,.55) 0 2px,transparent 2px 34px),repeating-linear-gradient(90deg,rgba(0,0,0,.45) 0 2px,transparent 2px 70px),linear-gradient(180deg,#3a2c27,#271d19);box-shadow:0 0 0 1px rgba(217,168,91,.12),0 40px 120px rgba(0,0,0,.7)}' +
    '#al-gate .sg-wall::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 35px,rgba(0,0,0,.45) 35px 37px,transparent 37px 70px);background-size:70px 68px;background-position:0 34px;mask:repeating-linear-gradient(0deg,transparent 0 34px,#000 34px 68px);-webkit-mask:repeating-linear-gradient(0deg,transparent 0 34px,#000 34px 68px)}' +
    /* la porta che compare con la goccia */
    '#al-gate .sg-door{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:84px 36px 40px;text-align:center;' +
    'background:radial-gradient(ellipse 70% 45% at 50% 18%,rgba(217,168,91,.2),transparent 70%),linear-gradient(180deg,#1b1420,#0f0b12);clip-path:circle(0 at 50% 30%);transition:clip-path 1.6s cubic-bezier(.6,.05,.3,1) .5s}' +
    '#al-gate.is-open .sg-door{clip-path:circle(150% at 50% 30%)}' +
    '#al-gate .sg-frame{position:absolute;left:50%;top:50%;z-index:3;width:min(460px,90vw);height:min(640px,86vh);transform:translate(-50%,-50%);pointer-events:none;overflow:visible}' +
    '#al-gate .sg-frame path{fill:none;stroke:#d9a85b;stroke-width:1.4;stroke-dasharray:1;stroke-dashoffset:1;filter:drop-shadow(0 0 6px rgba(217,168,91,.7));transition:stroke-dashoffset 2.4s cubic-bezier(.6,.05,.3,1) .9s}' +
    '#al-gate.is-open .sg-frame path{stroke-dashoffset:0}' +
    /* la goccia */
    '#al-gate .sg-drop{position:absolute;left:50%;top:-40px;z-index:4;width:16px;height:22px;margin-left:-8px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:radial-gradient(circle at 40% 35%,#e9d6f6,#8a5aa0 55%,#3b1f47);box-shadow:0 0 18px rgba(165,120,192,.9);transform:rotate(180deg)}' +
    '#al-gate.is-drop .sg-drop{animation:sgdrop .9s cubic-bezier(.5,0,.9,.6) forwards}' +
    '@keyframes sgdrop{to{top:30%;opacity:0;transform:rotate(180deg) scale(.6)}}' +
    '#al-gate .sg-k{margin:0 0 18px;font:500 10px/1.4 "Jost",Arial,sans-serif;letter-spacing:.36em;text-transform:uppercase;color:#c39ad6}' +
    '#al-gate .sg-sig{width:74px;height:74px;margin:0 auto 12px;fill:none;stroke:#f0d49a;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 10px rgba(165,120,192,.9))}' +
    '#al-gate h1{margin:0;font:400 clamp(52px,11vw,78px)/1 "Pinyon Script",cursive;color:#f6ecd8;text-shadow:0 0 30px rgba(217,168,91,.45)}' +
    '#al-gate p.sg-t{margin:18px auto 26px;max-width:330px;font:400 16.5px/1.6 "EB Garamond",Georgia,serif;color:rgba(239,229,211,.86)}' +
    '#al-gate .sg-act{display:flex;gap:10px;justify-content:center;width:100%}' +
    '#al-gate a.sg-btn{flex:1;max-width:170px;display:inline-block;padding:15px 14px 14px;font:500 11px/1 "Jost",Arial,sans-serif;letter-spacing:.26em;text-transform:uppercase;text-decoration:none;border:1px solid rgba(217,168,91,.5);border-radius:999px;color:#efe5d3;transition:box-shadow .2s,border-color .2s}' +
    '#al-gate a.sg-btn.is-main{background:linear-gradient(180deg,#f0d49a,#d9a85b 55%,#a8782f);border-color:#a8782f;color:#1a1208}' +
    '#al-gate a.sg-btn:hover{border-color:#f0d49a;box-shadow:0 0 0 3px rgba(217,168,91,.18),0 0 26px rgba(217,168,91,.45)}' +
    '#al-gate small.sg-f{display:block;margin-top:26px;font:500 9.5px/1.6 "Jost",Arial,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:rgba(239,229,211,.42)}' +
    '#al-gate .sg-tap{position:absolute;z-index:6;left:50%;bottom:3vh;transform:translateX(-50%);font:italic 400 18px/1 "IM Fell English",Georgia,serif;color:rgba(240,212,154,.7);white-space:nowrap;transition:opacity .6s}' +
    '#al-gate.is-open .sg-tap{opacity:0}' +
    '@media (max-width:560px){#al-gate .sg-door{padding:64px 20px 30px}#al-gate .sg-act{flex-direction:column;align-items:center}#al-gate a.sg-btn{width:100%;max-width:240px}#al-gate .sg-tap{white-space:normal;width:90%;text-align:center}}' +
    '@media (prefers-reduced-motion:reduce){#al-gate .sg-door,#al-gate .sg-frame path{transition:none}}';
  document.head.appendChild(css);
  var SIG = 'M20 35V19M20 19c-6 0-8.5-6-8.5-10.5 3 2 5.5 2 8.5 0 3 2 5.5 2 8.5 0 0 4.5-2.5 10.5-8.5 10.5zM20 27c3.5 0 6-1 7.5-3M30 26a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z';
  var g = document.createElement('div');
  g.id = 'al-gate';
  g.innerHTML = '<div class="sg-alley"></div><canvas></canvas>' +
    '<div class="sg-wall"><span class="sg-drop"></span>' +
    '<div class="sg-door"><p class="sg-k">La Soglia &middot; una porta che non c&rsquo;era</p>' +
    '<svg class="sg-sig" viewBox="0 0 40 40" aria-hidden="true"><path d="' + SIG + '"/></svg>' +
    '<h1>Belladonna</h1>' +
    '<p class="sg-t">Una citt&agrave; che non compare sulle mappe, un lago, uno Studio sul colle. La Sovrana &egrave; morta, e qualcuno dovr&agrave; cantare la Ninna Nanna. Per entrare basta un account ForumFree.</p>' +
    '<div class="sg-act"><a class="sg-btn is-main" href="/?act=Login">Accedi</a>' +
    '<a class="sg-btn" href="https://accounts.forumfree.it/?act=Reg&amp;cid=1089991">Registrati</a></div>' +
    '<small class="sg-f">gdr play by forum &middot; streghe &middot; 2027</small></div></div>' +
    '<svg class="sg-frame" viewBox="0 0 460 640" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M3 637V230C3 103 104 3 230 3s227 100 227 227v407"/></svg>' +
    '<p class="sg-tap">per i Dormienti, qui c&rsquo;&egrave; solo un muro&hellip;</p>';
  b.appendChild(g);
  /* falene e scintille nel vicolo */
  var cv = g.querySelector('canvas'), ctx = cv.getContext('2d'), W = 0, Hh = 0, A = [];
  function size() { W = cv.width = innerWidth; Hh = cv.height = innerHeight; }
  size();
  addEventListener('resize', size);
  for (var i = 0; i < 50; i++) A.push({ x: Math.random(), y: Math.random(), v: .0003 + Math.random() * .0008, s: .5 + Math.random() * 1.5, e: Math.random() < .45 });
  function loop() {
    ctx.clearRect(0, 0, W, Hh);
    A.forEach(function (p) {
      p.y -= p.v;
      if (p.y < -.05) p.y = 1.05;
      ctx.beginPath();
      ctx.fillStyle = p.e ? 'rgba(240,206,140,.5)' : 'rgba(190,150,220,.25)';
      ctx.arc(p.x * W, p.y * Hh, p.s, 0, 6.283);
      ctx.fill();
    });
    if (!RM) requestAnimationFrame(loop);
  }
  loop();
  function open() { g.classList.add('is-drop'); setTimeout(function () { g.classList.add('is-open'); }, RM ? 0 : 600); }
  if (RM) open(); else setTimeout(open, 1000);
  g.addEventListener('click', open);
})();
