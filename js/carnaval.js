/* PFlow : thème carnaval de Guadeloupe (coiffe sur le P, ruban madras, confettis et serpentins à l'arrivée).
   Même fichier dans Pflow-Crm/repo/js/carnaval.js (annuaire pflow.fr) et Site-PFlow/js/carnaval.js (page restaurateurs).
   - S'allume tout seul du 5 janvier au 10 février 2027 inclus (mercredi des Cendres, heure de Guadeloupe), puis s'éteint.
   - Pour tester : ?carnaval=a (coiffe de plumes), ?carnaval=b (couronne du roi Vaval), ?carnaval=0 (couper).
   Rien que du décor : aucun clic bloqué, aucune page de commande des restos touchée. */
(function () {
  var f, V;
  try {
    f = /[?&]carnaval=([0ab])/.exec(location.search);
    var d = new Date(Date.now() - 4 * 3600e3), jour = d.toISOString().slice(0, 10);
    if (f ? f[1] === "0" : !(jour >= "2027-01-05" && jour <= "2027-02-10")) return;
    V = f ? f[1] : "a";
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
  var COURONNE = MOTIF + '<path d="M20 50L13 20L28 33L40 9L52 33L67 20L60 50Q40 42 20 50z" fill="' + J + '" stroke="' + N + '" stroke-width="2.400" stroke-linejoin="round"/>' +
    [[13, 18, R], [40, 8, K], [67, 18, B]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.500" fill="' + p[2] + '" stroke="' + N + '" stroke-width="1.800"/>'; }).join("") +
    '<path d="M40 26l4 6-4 6-4-6z" fill="' + G + '" stroke="' + N + '" stroke-width="1.400"/>' + BANDEAU;
  var COIFFE = svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 60">' + (V === "b" ? COURONNE : PLUMES) + '</svg>');

  var css =
    "html.carnaval .tete .marque,html.carnaval .entete .marque{position:relative}" +
    "html.carnaval .tete .marque{top:4px}" +
    "html.carnaval .marque::before{content:'';position:absolute;aspect-ratio:80/60;background:" + COIFFE + " no-repeat center/contain;pointer-events:none;z-index:2;transform:rotate(-16deg)}" +
    "html.carnaval .tete .marque::before{" + (V === "b" ? "left:13%;top:-27%;width:31%" : "left:11%;top:-32%;width:38%") + "}" +
    "@media (min-width:641px){html.carnaval .tete .marque{top:7px}html.carnaval .tete .marque::before{" + (V === "b" ? "left:14%;top:-22%;width:29%" : "left:12%;top:-26%;width:35%") + "}}" +
    "html.carnaval .entete .marque{top:3px}html.carnaval .entete .marque::before{" + (V === "b" ? "left:7px;top:-13px;width:33px" : "left:3px;top:-14px;width:40px") + "}" +
    /* ruban madras sous l'en-tête */
    "html.carnaval .tete,html.carnaval .entete{position:relative}" +
    "html.carnaval .tete::after,html.carnaval .entete::after{content:'';position:absolute;left:0;right:0;top:100%;height:8px;background:" + RUBAN + " 0 0/16px 16px;pointer-events:none;z-index:3}" +
    "html.carnaval .pied .pd-bas::after,html.carnaval .pied .cadre>p:last-child::after{content:' · Bon kannaval 🎉'}" +
    "#pf-confettis{position:fixed;inset:0;pointer-events:none;z-index:45;overflow:hidden;contain:strict}" +
    "#pf-confettis i{position:absolute;top:-60px;display:block;animation:pf-tombe linear both;will-change:transform}" +
    "#pf-confettis svg{display:block;width:100%;height:100%}" +
    "@keyframes pf-tombe{to{transform:translate3d(var(--x),calc(100vh + 120px),0) rotate(var(--r))}}";

  document.documentElement.classList.add("carnaval");
  var st = document.createElement("style");
  st.id = "pf-carnaval"; st.textContent = css;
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
