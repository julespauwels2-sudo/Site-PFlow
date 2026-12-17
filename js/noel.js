/* PFlow : petite déco de Noël (guirlande, bonnet, houx, neige légère, « Joyeuses fêtes »).
   Même fichier dans Pflow-Crm/repo/js/noel.js (annuaire pflow.fr) et Site-PFlow/js/noel.js (page restaurateurs).
   - S'allume tout seul du 1er décembre au 6 janvier (heure de Guadeloupe), puis s'éteint sans rien toucher.
   - Pour tester : ?noel=1 (forcer) ou ?noel=0 (couper).
   - Pour la retirer pour de bon : supprimer ce fichier et la ligne <script src="/js/noel.js"> de la page.
   Rien que du décor : aucun clic, aucun texte de la page, aucune page de commande des restos n'est touché. */
(function () {
  try {
    var f = /[?&]noel=([01])/.exec(location.search);
    var d = new Date(Date.now() - 4 * 3600e3), m = d.getUTCMonth() + 1, j = d.getUTCDate();
    var periode = (m === 12) || (m === 1 && j <= 6);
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
    "html.noel .tete .marque::before{left:-6px;top:-4px}" +
    "html.noel .entete .marque::before{left:-12px;top:-6px}" +
    /* houx sur le coin du ticket */
    "html.noel .hv-ticket::before,html.noel .haut .ticket-ombre::before{content:'';position:absolute;left:-22px;top:-24px;width:74px;height:51px;background:" + HOUX + " no-repeat center/contain;z-index:3;pointer-events:none;transform:rotate(-14deg)}" +
    "html.noel .haut .ticket-ombre{position:relative}" +
    /* neige légère dans le haut de page */
    "html.noel .heros,html.noel .haut{position:relative}" +
    "html.noel .heros::before,html.noel .haut::before{content:'';position:absolute;inset:0;pointer-events:none;background-image:" + neige("#fff") + "," + neige("rgba(255,255,255,.55)") + ";background-size:240px 240px,170px 170px;animation:noel-neige 22s linear infinite}" +
    "html.noel .heros::before{background-image:" + neige("rgba(255,255,255,.95)") + "," + neige("rgba(42,171,255,.28)") + ";opacity:.9}" +
    "html.noel .haut::before{opacity:.35}html.noel .haut>.cadre{position:relative}" +
    "@keyframes noel-neige{to{background-position:30px 240px,-20px 340px}}" +
    /* un mot dans le pied de page */
    "html.noel .pied .pd-bas::after,html.noel .pied .cadre>p:last-child::after{content:' · Joyeuses fêtes 🎄'}" +
    "@media (max-width:640px){html.noel .heros{padding-top:14px}html.noel .tete::after,html.noel .entete::after{height:24px;background-size:110px 24px}html.noel .hv-ticket::before,html.noel .haut .ticket-ombre::before{width:50px;height:35px;left:-12px;top:-16px}}" +
    "@media (prefers-reduced-motion:reduce){html.noel .tete::after,html.noel .entete::after,html.noel .heros::before,html.noel .haut::before{animation:none}}";

  document.documentElement.classList.add("noel");
  var st = document.createElement("style");
  st.id = "pflow-noel";
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();
