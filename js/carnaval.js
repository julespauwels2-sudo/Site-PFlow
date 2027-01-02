/* PFlow : thème carnaval de Guadeloupe (coiffe sur le P, ruban madras, confettis et serpentins à l'arrivée).
   Même fichier dans Pflow-Crm/repo/js/carnaval.js (annuaire pflow.fr) et Site-PFlow/js/carnaval.js (page restaurateurs).
   - S'allume tout seul du 5 janvier au 10 février 2027 inclus (mercredi des Cendres, heure de Guadeloupe), puis s'éteint.
   - Pour tester : ?carnaval=1 (forcer) ou ?carnaval=0 (couper).
   Rien que du décor : aucun clic bloqué, aucune page de commande des restos touchée. */
(function () {
  var f;
  try {
    f = /[?&]carnaval=([012])/.exec(location.search);
    var d = new Date(Date.now() - 4 * 3600e3), jour = d.toISOString().slice(0, 10);
    if (f ? f[1] === "0" : !(jour >= "2027-01-05" && jour <= "2027-02-10")) return;
  } catch (e) { return; }

  function svg(s) { return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")'; }
  var N = "#0A1236", R = "#FF4FB5", B = "#2AABFF", J = "#FFD23F", G = "#2BC37A", O = "#FF7A2F", K = "#E8313A";

  /* tissu madras : carreaux jaune, rouge, vert, bleu */
  var TISSU = '<rect width="24" height="24" fill="' + J + '"/><path d="M0 5h24M5 0v24" stroke="' + K + '" stroke-width="7" opacity=".8"/><path d="M0 15h24M15 0v24" stroke="' + G + '" stroke-width="4" opacity=".75"/><path d="M0 20.500h24M20.500 0v24" stroke="#1747C9" stroke-width="2"/><path d="M0 5h24M5 0v24" stroke="#fff" stroke-width="1" opacity=".8"/>';
  var RUBAN = svg('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">' + TISSU + '</svg>');
  var MOTIF = '<defs><pattern id="m" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="scale(.5)">' + TISSU + '</pattern></defs>';
  var BANDEAU = '<path d="M21 48Q40 40 59 48L57.500 57Q40 50 22.500 57z" fill="url(#m)" stroke="' + N + '" stroke-width="2" stroke-linejoin="round"/>';

  function plume(a, h, c, o) {
    return '<g transform="rotate(' + a + ' 40 56)"><path d="M40 50C31 42 31 ' + (52 - h * .7) + ' 40 ' + (52 - h) + 'C49 ' + (52 - h * .7) + ' 49 42 40 50z" fill="' + c + '" stroke="' + N + '" stroke-width="1.800" stroke-linejoin="round"/>' +
      '<path d="M40 48V' + (52 - h * .55) + '" stroke="' + N + '" stroke-width="1.200" opacity=".55"/><ellipse cx="40" cy="' + (52 - h * .7) + '" rx="2.800" ry="4" fill="' + o + '"/></g>';
  }
  var PLUMES = MOTIF + plume(-66, 36, G, J) + plume(66, 36, G, J) + plume(-44, 42, B, "#fff") + plume(44, 42, B, "#fff") + plume(-22, 46, J, K) + plume(22, 46, J, K) + plume(0, 50, R, J) + BANDEAU;
  var COIFFE = svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 60">' + PLUMES + '</svg>');

  var css =
    "html.carnaval .tete .marque,html.carnaval .entete .marque{position:relative}" +
    "html.carnaval .tete .marque{top:4px}" +
    "html.carnaval .marque::before{content:'';position:absolute;aspect-ratio:80/60;background:" + COIFFE + " no-repeat center/contain;pointer-events:none;z-index:2;transform:rotate(-16deg)}" +
    "html.carnaval .tete .marque::before{left:11%;top:-32%;width:38%}" +
    "@media (min-width:641px){html.carnaval .tete .marque{top:7px}html.carnaval .tete .marque::before{left:12%;top:-26%;width:35%}}" +
    "html.carnaval .entete .marque{top:3px}html.carnaval .entete .marque::before{left:3px;top:-14px;width:40px}" +
    /* ruban madras sous l'en-tête */
    "html.carnaval .tete,html.carnaval .entete{position:relative}" +
    "html.carnaval .tete::after,html.carnaval .entete::after{content:'';position:absolute;left:0;right:0;top:100%;height:8px;background:" + RUBAN + " 0 0/16px 16px;pointer-events:none;z-index:3}" +
    "html.carnaval .pied .pd-bas::after,html.carnaval .pied .cadre>p:last-child::after{content:' · Bon kannaval 🎉'}" +
    "#pf-confettis{position:fixed;inset:0;pointer-events:none;z-index:45;overflow:hidden;contain:strict}" +
    "#pf-confettis i{position:absolute;top:-60px;display:block;animation:pf-tombe linear both;will-change:transform}" +
    "#pf-confettis svg{display:block;width:100%;height:100%}" +
    "@keyframes pf-tombe{to{transform:translate3d(var(--x),calc(100vh + 120px),0) rotate(var(--r))}}";

  /* ---- version fournie : fanions, ka, mas, défilé ---- */
  function S(w, h, s) { return svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '">' + MOTIF + s + '</svg>'); }
  function at(x, y, s, e) { return '<g transform="translate(' + x + ' ' + y + ')' + (e ? ' scale(' + e + ')' : '') + '">' + s + '</g>'; }
  function trait(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + N + '" stroke-width="' + (w + 3) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function forme(d, c, w) { return '<path d="' + d + '" fill="' + c + '" stroke="' + N + '" stroke-width="' + (w || 1.8) + '" stroke-linejoin="round"/>'; }
  function rond(x, y, r, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + N + '" stroke-width="' + (w == null ? 1.8 : w) + '"/>'; }
  var P1 = "#7A4528", P2 = "#5B321D", P3 = "#9A5E38", BOIS = "#B9692F", PEAU = "#FFF1D6", M = "url(#m)";

  /* le ka : tambour de gwoka, peau claire, cordes en V, bande madras */
  var KA = '<ellipse cx="30" cy="62" rx="15" ry="4.500" fill="' + N + '"/>' + forme("M10 12C5 30 9 48 15 62Q30 68 45 62C51 48 55 30 50 12z", BOIS, 2.2) +
    '<path d="M20 15C17 32 19 48 23 64M40 15C43 32 41 48 37 64" stroke="' + N + '" stroke-width="1.200" fill="none" opacity=".45"/>' +
    forme("M7.500 34Q30 43 52.500 34L51.500 46Q30 55 9 46z", M, 1.8) +
    '<path d="M10 16L17 35L24 19L30 37L36 19L43 35L50 16" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>' +
    '<ellipse cx="30" cy="12" rx="20.500" ry="7" fill="' + PEAU + '" stroke="' + N + '" stroke-width="2.200"/><ellipse cx="30" cy="12" rx="12" ry="3.600" fill="#F2D9A8"/>';

  /* le mas à cornes */
  var MAS = forme("M17 27C4 24 2 12 7 3C11 12 17 15 25 17z", PEAU, 2.2) + forme("M53 27C66 24 68 12 63 3C59 12 53 15 45 17z", PEAU, 2.2) +
    forme("M35 12C52 12 58 24 56 38C54 54 45 62 35 62S16 54 14 38C12 24 18 12 35 12z", K, 2.4) +
    forme("M35 13L41 24L35 33L29 24z", J, 1.6) + rond(25, 33, 7, "#fff", 2) + rond(45, 33, 7, "#fff", 2) + rond(26, 34, 2.8, N, 0) + rond(44, 34, 2.8, N, 0) +
    '<path d="M17 24L29 28M53 24L41 28" stroke="' + N + '" stroke-width="3" stroke-linecap="round"/>' + forme("M32 38h6l2 5h-10z", O, 1.6) +
    forme("M21 47Q35 53 49 47Q46 59 35 59T21 47z", "#fff", 2) + '<path d="M28 49v8M35 50v9M42 49v8" stroke="' + N + '" stroke-width="1.500"/>' + rond(19, 43, 2.2, J, 0) + rond(51, 43, 2.2, J, 0);

  /* fanions sous le ruban */
  var FANIONS = svg('<svg xmlns="http://www.w3.org/2000/svg" width="150" height="26" viewBox="0 0 150 26">' + MOTIF + [R, J, B, G, O].map(function (c, k) { return forme("M" + (k * 30 + 3) + " -2h24l-12 24z", k === 1 ? M : c, 1.6); }).join("") + '</svg>');

  /* les personnages du défilé, pieds à y = 0 */
  function jambes(p, o) { return trait("M-4 -30L-" + (o || 8) + " -2", p, 5) + trait("M4 -30L" + (o || 8) + " -2", p, 5); }
  function tete(p) { return rond(0, -68, 8.5, p); }
  function buste(c) { return forme("M-10 -58Q0 -62 10 -58L11 -28Q0 -24 -11 -28z", c); }
  function eventail(n, h, cols) { var s = ""; for (var k = 0; k < n; k++) { var a = -100 + k * 200 / (n - 1); s += '<g transform="rotate(' + a.toFixed(0) + ' 0 -50)"><path d="M0 -52C-8 ' + (-52 - h * .4) + ' -8 ' + (-52 - h * .75) + ' 0 ' + (-52 - h) + 'C8 ' + (-52 - h * .75) + ' 8 ' + (-52 - h * .4) + ' 0 -52z" fill="' + cols[k % cols.length] + '" stroke="' + N + '" stroke-width="1.600"/>' + rond(0, -52 - h * .72, 2.6, J, 0) + '</g>'; } return s; }
  var DANSE = eventail(11, 44, [R, B, O, G]) + jambes(P1, 11) + trait("M-9 -54L-22 -66", P1, 4) + trait("M9 -54L22 -66", P1, 4) + buste(R) + forme("M-12 -32Q0 -26 12 -32L15 -20L8 -24L4 -17L0 -23L-4 -17L-8 -24L-15 -20z", J, 1.5) + tete(P1) + forme("M-9 -72Q0 -79 9 -72L8 -68Q0 -73 -8 -68z", M, 1.4);
  var TAMBOUR = jambes(P2) + buste("#fff") + tete(P2) + forme("M-9 -71Q0 -84 9 -71z", M, 1.5) + '<path d="M-9 -58L16 -34" stroke="' + N + '" stroke-width="2.500"/>' + at(-4, -48, KA, .62) + trait("M-9 -55L-14 -42L4 -46", P2, 4) + trait("M9 -55L24 -58L22 -46", P2, 4);
  var CONQUE = jambes(P3) + buste(G) + tete(P3) + forme("M-9 -71Q0 -84 9 -71z", K, 1.5) + trait("M-9 -54L-17 -40L-8 -34", P3, 4) + forme("M7 -66L20 -79Q33 -80 32 -66Q26 -58 17 -61z", "#FFC9DE", 1.8) + '<path d="M20 -78Q24 -70 18 -62M26 -78Q29 -70 24 -61" fill="none" stroke="' + N + '" stroke-width="1.300"/>' + trait("M9 -54L19 -60", P3, 4);
  function feuilles(y, l, c) { var s = ""; for (var x = -14; x <= 14; x += 4) s += '<path d="M' + x * .7 + ' ' + y + 'L' + x * 1.25 + ' ' + (y + l) + '" stroke="' + N + '" stroke-width="6" stroke-linecap="round"/>'; for (x = -14; x <= 14; x += 4) s += '<path d="M' + x * .7 + ' ' + y + 'L' + x * 1.25 + ' ' + (y + l) + '" stroke="' + c[(x + 14) / 4 % c.length] + '" stroke-width="3.800" stroke-linecap="round"/>'; return s; }
  var MASQUE = jambes(P2, 9) + trait("M-9 -52L-24 -60", P2, 4) + trait("M9 -52L24 -44", P2, 4) + feuilles(-36, 24, [G, "#1E9A5D"]) + feuilles(-54, 22, [J, G]) + at(-21, -94, MAS, .6);
  /* le roi Vaval sur son char */
  var VAVAL = forme("M-50 -32H50L44 -12H-44z", R, 2.2) + '<path d="M-48 -26H48" stroke="' + J + '" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/>' + [-28, 28].map(function (x) { return rond(x, -9, 8.5, N, 0) + rond(x, -9, 4, J, 0); }).join("") +
    forme("M-26 -32C-28 -58 -16 -68 0 -68S28 -58 26 -32z", M, 2.2) + trait("M-20 -56L-38 -70", B, 6) + trait("M20 -56L38 -46", B, 6) + rond(-39, -72, 4.5, B) + forme("M-43 -74L-40 -100L-34 -99L-36 -74z", J, 1.5) +
    rond(0, -82, 18, B, 2.2) + rond(-6.5, -84, 2.2, N, 0) + rond(6.5, -84, 2.2, N, 0) + '<path d="M-8 -75Q0 -68 8 -75" fill="none" stroke="' + N + '" stroke-width="2.400" stroke-linecap="round"/>' + rond(-12, -77, 2.6, R, 0) + rond(12, -77, 2.6, R, 0) +
    forme("M-17 -93L-22 -113L-10 -104L0 -119L10 -104L22 -113L17 -93Q0 -101 -17 -93z", J, 2) + rond(0, -119, 3, K, 1.4) + rond(-22, -114, 2.6, B, 1.4) + rond(22, -114, 2.6, G, 1.4);
  var DEFILE = [[56, DANSE], [140, TAMBOUR], [250, VAVAL], [350, MASQUE], [416, CONQUE], [486, TAMBOUR], [572, DANSE]].map(function (p) { return at(p[0], 124, p[1]); }).join("");
  var LARGE = 630;
  DEFILE = svg('<svg xmlns="http://www.w3.org/2000/svg" width="' + LARGE + '" height="126" viewBox="0 0 ' + LARGE + ' 126">' + MOTIF + DEFILE + '</svg>');

  var PLUS =
    "html.carnaval .tete::before,html.carnaval .entete::before{content:'';position:absolute;left:0;right:0;top:calc(100% + 7px);height:24px;background:" + FANIONS + " 50% 0/138px 24px repeat-x;pointer-events:none;z-index:2}" +
    "html.carnaval .haut .ticket-ombre{position:relative}" +
    "html.carnaval .hv-ticket::before,html.carnaval .haut .ticket-ombre::before{content:'';position:absolute;left:-44px;top:-44px;width:66px;height:61px;background:" + S(70, 65, MAS) + " no-repeat center/contain;z-index:3;pointer-events:none;transform:rotate(-14deg)}" +
    "html.carnaval .hv-ticket::after,html.carnaval .haut .ticket-ombre::after{content:'';position:absolute;right:-22px;bottom:-22px;width:66px;height:77px;background:" + S(60, 70, KA) + " no-repeat center/contain;z-index:3;pointer-events:none;transform:rotate(8deg);transform-origin:50% 100%;animation:pf-ka .5s ease-in-out 1s 10}" +
    "@keyframes pf-ka{40%{transform:rotate(8deg) scale(1.07,.9)}}" +
    "html.carnaval .comment,html.carnaval .fin{position:relative}" +
    "html.carnaval .comment::before,html.carnaval .fin::after{content:'';position:absolute;left:0;right:0;bottom:100%;height:108px;background:" + DEFILE + " no-repeat 50% 100%/contain;pointer-events:none}" +
    "html.carnaval .comment{margin-top:140px}html.carnaval .fin{padding-bottom:150px}html.carnaval .fin::after{bottom:0}html.carnaval .haut{padding-top:40px}" +
    "@media (max-width:640px){html.carnaval .heros{padding-top:14px}html.carnaval .tete::before,html.carnaval .entete::before{height:17px;background-size:98px 17px}html.carnaval .hv-ticket::before,html.carnaval .haut .ticket-ombre::before{width:48px;height:45px;left:-12px;top:-38px}html.carnaval .hv-ticket::after,html.carnaval .haut .ticket-ombre::after{width:50px;height:58px;right:-8px;bottom:-16px}html.carnaval .comment::before,html.carnaval .fin::after{height:76px}html.carnaval .comment{margin-top:104px}html.carnaval .fin{padding-bottom:116px}}" +
    "@media (prefers-reduced-motion:reduce){html.carnaval .hv-ticket::after,html.carnaval .haut .ticket-ombre::after{animation:none}}";

  document.documentElement.classList.add("carnaval");
  var st = document.createElement("style");
  st.id = "pf-carnaval"; st.textContent = css + (f && f[1] === "2" ? PLUS : "");
  (document.head || document.documentElement).appendChild(st);

  /* une seule pluie, à la première arrivée de la visite, puis plus rien ne bouge */
  function pluie() {
    /* page restaurateurs : on attend la fin de la petite intro, sinon elle cache la pluie */
    if (document.documentElement.classList.contains("intro-en-cours")) { setTimeout(pluie, 150); return; }
    try {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (!f && sessionStorage.getItem("pf_carnaval")) return;
      sessionStorage.setItem("pf_carnaval", "1");
    } catch (e) { }
    var C = [R, B, J, G, O], n = innerWidth < 700 ? 42 : 80, box = document.createElement("div"), h = "";
    function al(a, b) { return a + Math.random() * (b - a); }
    for (var k = 0; k < n; k++) {
      var c = C[k % 5], ser = k % 7 === 0, w = ser ? 18 : al(7, 11), ht = ser ? 54 : (k % 3 ? w * .55 : w);
      h += '<i style="left:' + al(0, 100).toFixed(1) + '%;width:' + w.toFixed(0) + 'px;height:' + ht.toFixed(0) + 'px;--x:' + al(-70, 70).toFixed(0) + 'px;--r:' + (ser ? al(-60, 60) : al(-720, 720)).toFixed(0) + 'deg;animation-duration:' + al(2.6, 4.6).toFixed(2) + 's;animation-delay:' + al(0, 1.4).toFixed(2) + 's' +
        (ser ? '"><svg viewBox="0 0 18 54"><path d="M9 2c9 4 9 9 0 12s-9 9 0 12 9 9 0 12-9 9 0 13" fill="none" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/></svg></i>' : ';background:' + c + ';border-radius:' + (k % 3 ? '2px' : '50%') + '"></i>');
    }
    box.id = "pf-confettis"; box.setAttribute("aria-hidden", "true"); box.innerHTML = h;
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 6500);
  }
  if (document.body) pluie(); else document.addEventListener("DOMContentLoaded", pluie);
})();
