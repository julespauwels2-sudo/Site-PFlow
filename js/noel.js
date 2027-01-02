/* PFlow : petite déco de Noël (guirlande, bonnet, houx, neige légère, « Joyeuses fêtes »).
   Même fichier dans Pflow-Crm/repo/js/noel.js (annuaire pflow.fr) et Site-PFlow/js/noel.js (page restaurateurs).
   - S'allume tout seul du 1er décembre au 1er janvier inclus (heure de Guadeloupe), puis s'éteint sans rien toucher.
   - Pour tester : ?noel=1 (forcer) ou ?noel=0 (couper).
   - Pour la retirer pour de bon : supprimer ce fichier et la ligne <script src="/js/noel.js"> de la page.
   Rien que du décor : aucun clic, aucun texte de la page, aucune page de commande des restos n'est touché. */
(function () {
  try {
    var f = /[?&]noel=([01])/.exec(location.search);
    var d = new Date(Date.now() - 4 * 3600e3), m = d.getUTCMonth() + 1, j = d.getUTCDate();
    var periode = (m === 12) || (m === 1 && j === 1);
    if (f ? f[1] !== "1" : !periode) return;
  } catch (e) { return; }

  function svg(s) { return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")'; }
  function ampoule(x, c) { return '<rect x="' + (x - 2.5) + '" y="9" width="5" height="4" rx="1" fill="#0A1236"/><path d="M' + x + ' 12c-4.2 0-6 3.4-6 6.4 0 3.4 2.7 5.6 6 5.6s6-2.2 6-5.6c0-3-1.8-6.4-6-6.4z" fill="' + c + '" stroke="#0A1236" stroke-width="1.4"/><ellipse cx="' + (x - 2) + '" cy="17" rx="1.4" ry="2.3" fill="#fff" opacity=".7"/>'; }
  function guirlande(c1, c2, c3, c4, fil) {
    return svg('<svg xmlns="http://www.w3.org/2000/svg" width="128" height="28" viewBox="0 0 128 28"><path d="M0 2Q16 13 32 9T64 2T96 9T128 2" fill="none" stroke="' + (fil || "#0A1236") + '" stroke-width="1.6"/>' +
      ampoule(16, c1) + ampoule(48, c2) + ampoule(80, c3) + ampoule(112, c4) + '</svg>');
  }
  var R = "#FF4FB5", B = "#2AABFF", J = "#FFD23F", V = "#2BC37A";
  var G1 = guirlande(R, B, J, V), G2 = guirlande(J, V, R, B), N1 = guirlande(R, B, J, V, "#C9CEEA"), N2 = guirlande(J, V, R, B, "#C9CEEA");
  var BONNET = svg('<svg xmlns="http://www.w3.org/2000/svg" width="48" height="40" viewBox="0 0 48 40"><path d="M6 31C8 17 17 6 29 5c7-.5 11 4 13 11l-4 1c-2-4-5-6-8-5C24 14 21 22 20 31z" fill="#E8313A" stroke="#0A1236" stroke-width="2" stroke-linejoin="round"/><rect x="3" y="28" width="26" height="9" rx="4.5" fill="#fff" stroke="#0A1236" stroke-width="2"/><circle cx="41" cy="19" r="5" fill="#fff" stroke="#0A1236" stroke-width="2"/></svg>');
  var HOUX = svg('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="44" viewBox="0 0 64 44"><path d="M31 24C25 19 20 22 15 16c-1 3-4 4-7 4 3 2 3 5 2 8 4-1 7 1 8 4 3-4 8-4 13-8z" fill="#2BC37A" stroke="#0A1236" stroke-width="1.8" stroke-linejoin="round"/><path d="M33 24c6-5 11-2 16-8 1 3 4 4 7 4-3 2-3 5-2 8-4-1-7 1-8 4-3-4-8-4-13-8z" fill="#1E9E5F" stroke="#0A1236" stroke-width="1.8" stroke-linejoin="round"/><circle cx="28" cy="27" r="4.2" fill="#E8313A" stroke="#0A1236" stroke-width="1.6"/><circle cx="36" cy="27" r="4.2" fill="#E8313A" stroke="#0A1236" stroke-width="1.6"/><circle cx="32" cy="21" r="4.2" fill="#E8313A" stroke="#0A1236" stroke-width="1.6"/><circle cx="30.6" cy="19.6" r="1.2" fill="#fff" opacity=".8"/></svg>');
  function neige(c) {
    var t = [[18, 30, 2.2], [90, 12, 1.6], [150, 70, 2.6], [40, 120, 1.4], [120, 160, 2], [200, 110, 1.8], [70, 200, 2.4], [180, 220, 1.5], [10, 230, 1.8]];
    return svg('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240">' + t.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="' + c + '"/>'; }).join("") + '</svg>');
  }

  var CADEAU = svg('<svg xmlns="http://www.w3.org/2000/svg" width="60" height="62" viewBox="0 0 60 62"><path d="M30 16c-4-9-16-12-17-5-1 6 10 6 17 5zm0 0c4-9 16-12 17-5 1 6-10 6-17 5z" fill="#FFD23F" stroke="#0A1236" stroke-width="2.2" stroke-linejoin="round"/><rect x="6" y="16" width="48" height="13" rx="3" fill="#FF4FB5" stroke="#0A1236" stroke-width="2.2"/><rect x="10" y="29" width="40" height="29" rx="3" fill="#FF4FB5" stroke="#0A1236" stroke-width="2.2"/><rect x="26" y="16" width="8" height="42" fill="#FFD23F" stroke="#0A1236" stroke-width="2.2"/><path d="M14 33v8" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/></svg>');
  var NEIGE_BTN = svg('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="16" viewBox="0 0 120 16" preserveAspectRatio="none"><path d="M2 12C2 5 8 3 14 5c4-4 12-4 16 0 5-3 12-3 16 1 5-4 13-4 18 0 4-3 11-3 15 1 5-4 13-3 17 1 4-3 11-2 13 2 4 0 7 3 7 6 0 2-3 3-6 2-2 2-6 2-8 0-3 2-7 2-9 0-3 2-7 2-10 0-3 2-7 2-10 0-3 2-7 2-10 0-3 2-7 2-10 0-3 2-7 2-10 0-3 2-7 2-10 0C4 14 2 13 2 12z" fill="#fff" stroke="#0A1236" stroke-width="1.6" stroke-linejoin="round"/></svg>');
  function sapin(x, h, deco) {
    var w = h * .62, y = 56 - h;
    return '<path d="M' + x + ' ' + y + 'l' + (w / 2) + ' ' + (h * .82) + 'h-' + w + 'z" fill="#0A1236"/><rect x="' + (x - 3) + '" y="' + (56 - h * .18) + '" width="6" height="' + (h * .18) + '" fill="#0A1236"/>' +
      '<path d="M' + x + ' ' + (y - 5) + 'l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z" fill="#FFD23F"/>' +
      deco.map(function (d) { return '<circle cx="' + (x + d[0] * w / 2) + '" cy="' + (y + d[1] * h * .82) + '" r="2.6" fill="' + d[2] + '"/>'; }).join("");
  }
  var FORET = svg('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="56" viewBox="0 0 300 56">' +
    sapin(40, 46, [[-.3, .55, "#FF4FB5"], [.35, .8, "#2AABFF"], [.1, .3, "#FFD23F"]]) +
    sapin(74, 30, [[.2, .6, "#2BC37A"], [-.3, .85, "#FF4FB5"]]) +
    sapin(190, 38, [[.3, .5, "#FFD23F"], [-.35, .8, "#2AABFF"]]) +
    sapin(228, 52, [[-.2, .4, "#FF4FB5"], [.4, .75, "#2BC37A"], [-.45, .9, "#FFD23F"]]) + '</svg>');
  var FLOCON = '<svg viewBox="-1 -1 26 26" aria-hidden="true"><g stroke-linecap="round" stroke-linejoin="round" fill="none"><g stroke="rgba(10,18,54,.32)" stroke-width="4.2"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9 3.6l3 2.4 3-2.4M9 20.4l3-2.4 3 2.4M3.6 10.6l3.4-.6-1-3.6M20.4 13.4l-3.4.6 1 3.6M3.6 13.4l3.4.6-1 3.6M20.4 10.6l-3.4-.6 1-3.6"/></g><g stroke="#fff" stroke-width="2.2"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9 3.6l3 2.4 3-2.4M9 20.4l3-2.4 3 2.4M3.6 10.6l3.4-.6-1-3.6M20.4 13.4l-3.4.6 1 3.6M3.6 13.4l3.4.6-1 3.6M20.4 10.6l-3.4-.6 1-3.6"/></g></g></svg>';

  var css =
    /* guirlande sous l'en-tête (annuaire : .tete ; restaurateurs : .entete) */
    "html.noel .tete,html.noel .entete{position:relative}" +
    "html.noel .tete::after,html.noel .entete::after{content:'';position:absolute;left:0;right:0;top:100%;height:33px;background:" + G1 + " repeat-x 0 0/150px 33px;pointer-events:none;z-index:3;animation:noel-clign 2.4s steps(1) infinite}" +
    "html.noel .entete::after{top:calc(100% - 12px);background-image:" + N1 + ";animation-name:noel-clign-n}" +
    "@keyframes noel-clign-n{50%{background-image:" + N2 + "}}" +
    "@keyframes noel-clign{50%{background-image:" + G2 + "}}" +
    /* bonnet sur le logo */
    "html.noel .tete .marque,html.noel .entete .marque{position:relative}" +
    "html.noel .tete .marque::before,html.noel .entete .marque::before{content:'';position:absolute;width:34px;height:28px;background:" + BONNET + " no-repeat center/contain;pointer-events:none;z-index:2;transform:rotate(-24deg)}" +
    /* annuaire : le logo est le mot « PFlow » (largeur auto) -> bonnet posé sur le haut du P, penché à gauche comme le P, en % pour suivre la taille ordi / téléphone */
    "html.noel .tete .marque{top:3px}html.noel .tete .marque::before{left:19%;top:-22%;width:26%;height:auto;aspect-ratio:48/40;transform:rotate(-16deg)}" +
    "html.noel .entete .marque::before{left:-12px;top:-6px}" +
    /* houx sur le coin du ticket */
    "html.noel .hv-ticket::before,html.noel .haut .ticket-ombre::before{content:'';position:absolute;left:-22px;top:-24px;width:74px;height:51px;background:" + HOUX + " no-repeat center/contain;z-index:3;pointer-events:none;transform:rotate(-14deg)}" +
    "html.noel .haut .ticket-ombre{position:relative}" +
    /* cadeau au pied du ticket */
    "html.noel .hv-ticket::after,html.noel .haut .ticket-ombre::after{content:'';position:absolute;right:-16px;bottom:-18px;width:58px;height:60px;background:" + CADEAU + " no-repeat center/contain;z-index:3;pointer-events:none;transform-origin:50% 100%;animation:noel-cadeau 3.2s ease-in-out infinite}" +
    "@keyframes noel-cadeau{0%,70%,100%{transform:rotate(8deg)}78%{transform:rotate(-2deg) translateY(-4px)}86%{transform:rotate(12deg)}}" +
    /* neige posée sur les boutons principaux */
    "html.noel .cherche button,html.noel .haut .btn-demo,html.noel .entete .btn-demo,html.noel .pro .btn{position:relative}" +
    "html.noel .cherche button::before,html.noel .haut .btn-demo::before,html.noel .entete .btn-demo::before,html.noel .pro .btn::before{content:'';position:absolute;left:12%;right:10%;top:-8px;height:13px;background:" + NEIGE_BTN + " no-repeat center/100% 100%;pointer-events:none}" +
    /* petite forêt de sapins */
    "html.noel .comment,html.noel .pied{position:relative}" +
    "html.noel .comment::before,html.noel .pied::before{content:'';position:absolute;left:0;right:0;top:-55px;height:56px;background:" + FORET + " repeat-x 0 100%/300px 56px;pointer-events:none}" +
    /* flocons qui tombent (couche fixe, ne bloque aucun clic) */
    "#pflow-flocons{position:fixed;inset:0;pointer-events:none;z-index:45;overflow:hidden;contain:strict}" +
    "#pflow-flocons i{position:absolute;top:-30px;display:block;animation:noel-tombe linear infinite;will-change:transform}" +
    "#pflow-flocons svg{display:block;width:100%;height:100%}" +
    "@keyframes noel-tombe{0%{transform:translate3d(0,0,0) rotate(0)}25%{transform:translate3d(var(--x1),25vh,0) rotate(90deg)}50%{transform:translate3d(var(--x2),50vh,0) rotate(180deg)}75%{transform:translate3d(var(--x1),75vh,0) rotate(270deg)}100%{transform:translate3d(var(--x2),calc(100vh + 40px),0) rotate(360deg)}}" +
    /* un mot dans le pied de page */
    "html.noel .pied .pd-bas::after,html.noel .pied .cadre>p:last-child::after{content:' · Joyeuses fêtes 🎄'}" +
    "@media (max-width:640px){html.noel .heros{padding-top:14px}html.noel .tete::after,html.noel .entete::after{height:24px;background-size:110px 24px}html.noel .hv-ticket::before,html.noel .haut .ticket-ombre::before{width:50px;height:35px;left:-12px;top:-16px}html.noel .hv-ticket::after,html.noel .haut .ticket-ombre::after{width:44px;height:46px;right:-10px;bottom:-14px}}" +
    "@media (prefers-reduced-motion:reduce){html.noel .tete::after,html.noel .entete::after,html.noel .hv-ticket::after,html.noel .haut .ticket-ombre::after{animation:none}#pflow-flocons{display:none}}";

  document.documentElement.classList.add("noel");
  var st = document.createElement("style");
  st.id = "pflow-noel";
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
  /* flocons : peu nombreux, animés seulement en transform (fluide), en pause quand l'onglet est caché */
  function flocons() {
    if (document.getElementById("pflow-flocons") || !document.body) return;
    try { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; } catch (e) { }
    var n = window.innerWidth < 700 ? 12 : 22, box = document.createElement("div"), h = "";
    box.id = "pflow-flocons"; box.setAttribute("aria-hidden", "true");
    for (var k = 0; k < n; k++) {
      var t = 11 + Math.random() * 11, dur = 11 + Math.random() * 12, op = .55 + Math.random() * .4;
      h += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;width:' + t.toFixed(0) + 'px;height:' + t.toFixed(0) + 'px;opacity:' + op.toFixed(2) +
        ';--x1:' + (Math.random() * 60 - 30).toFixed(0) + 'px;--x2:' + (Math.random() * 60 - 30).toFixed(0) + 'px;animation-duration:' + dur.toFixed(1) + 's;animation-delay:-' + (Math.random() * dur).toFixed(1) + 's">' + FLOCON + '</i>';
    }
    box.innerHTML = h;
    document.body.appendChild(box);
  }
  if (document.body) flocons(); else document.addEventListener("DOMContentLoaded", flocons);
})();
