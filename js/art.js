/* Flat illustrations for each trip. All drawn in a 400 x 275 box. */
window.ART = (() => {
  const sky = (id, a, b, extra = '') =>
    `<defs><linearGradient id="sky-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
     <rect width="400" height="275" fill="url(#sky-${id})"/>${extra}`;
  const cloud = (x, y, s = 1) =>
    `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".9"><ellipse cx="0" cy="0" rx="26" ry="11"/><ellipse cx="18" cy="-7" rx="17" ry="12"/><ellipse cx="-14" cy="-4" rx="13" ry="9"/></g>`;

  return {
    a: `${sky('a', '#ffe7c2', '#ffc6a0', '<circle cx="306" cy="84" r="30" fill="#fff3cf"/>' + cloud(90, 60) + cloud(220, 40, .7))}
      <path d="M0 140 C80 110 170 118 240 132 C300 120 360 108 400 116 V275 H0Z" fill="#c9a3c9"/>
      <path d="M0 170 C90 140 200 150 280 168 C330 160 370 150 400 154 V275 H0Z" fill="#a8c46b"/>
      <g stroke="#6f8f37" stroke-width="3" stroke-linecap="round" fill="none"><path d="M10 190 C120 170 260 178 400 186"/><path d="M0 210 C130 192 270 200 400 208"/><path d="M0 232 C140 216 270 224 400 232"/></g>
      <g fill="#a23b72"><circle cx="60" cy="186" r="4.5"/><circle cx="150" cy="182" r="4.5"/><circle cx="260" cy="186" r="4.5"/><circle cx="90" cy="205" r="4.5"/><circle cx="210" cy="204" r="4.5"/><circle cx="330" cy="208" r="4.5"/><circle cx="120" cy="226" r="4.5"/><circle cx="300" cy="228" r="4.5"/></g>
      <rect x="0" y="244" width="400" height="31" fill="#e6c995"/>
      <g transform="translate(150 196)" fill="none" stroke="#3a2a3a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="40" r="24"/><circle cx="96" cy="40" r="24"/><path d="M0 40 L30 0 H76 L96 40 M30 0 L46 40 L76 0 M46 40 H0"/><path d="M24 -10 H40 M70 -12 L78 -2 H90"/></g>`,

    b: `${sky('b', '#bfe6f2', '#ffd9b5', '<circle cx="300" cy="150" r="32" fill="#fff1c9"/>' + cloud(120, 54) + cloud(300, 70, .8))}
      <rect y="165" width="400" height="110" fill="#2f97ad"/>
      <g fill="#fff" opacity=".5"><rect x="260" y="178" width="80" height="4" rx="2"/><rect x="280" y="194" width="40" height="3" rx="1.5"/><rect x="60" y="230" width="50" height="3" rx="1.5"/></g>
      <g stroke="#e0492b" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M330 140 V172 M372 140 V172"/><path d="M330 142 Q351 166 372 142"/><path d="M296 172 H400"/></g>
      <path d="M0 275 V120 C40 110 90 120 130 150 C170 180 200 230 230 275Z" fill="#8a7a5c"/>
      <path d="M0 275 V190 C60 180 120 200 170 240 C185 252 195 265 200 275Z" fill="#6c5d44"/>
      <path d="M20 160 C50 170 80 190 110 222" stroke="#fff3d6" stroke-width="3" stroke-dasharray="6 6" fill="none"/>
      <g fill="#2e5a3a"><rect x="64" y="84" width="7" height="72" rx="2" fill="#5a4630"/><ellipse cx="44" cy="92" rx="44" ry="15"/><ellipse cx="88" cy="78" rx="46" ry="14"/><ellipse cx="66" cy="66" rx="30" ry="11"/></g>`,

    c: `${sky('c', '#cfe8ff', '#fff0d6', '<circle cx="80" cy="64" r="24" fill="#fff6d0"/>' + cloud(250, 50) + cloud(340, 80, .6))}
      <path d="M0 150 C80 130 160 140 240 150 C310 140 360 130 400 136 V275 H0Z" fill="#b9c9e0"/>
      <g fill="#f4f1ea" stroke="#b9c9e0" stroke-width="2"><rect x="230" y="112" width="28" height="44"/><rect x="262" y="100" width="24" height="56"/><rect x="290" y="120" width="32" height="36"/><rect x="326" y="106" width="22" height="50"/><rect x="352" y="124" width="40" height="32"/></g>
      <g fill="#e2573d"><path d="M226 112 h36 l-18 -12z"/><path d="M322 106 h30 l-15 -10z"/></g>
      <rect y="168" width="400" height="107" fill="#8cc56b"/>
      <path d="M0 205 C120 190 280 196 400 210 V275 H0Z" fill="#74b257"/>
      <path d="M20 252 C100 222 300 224 380 252" stroke="#fff3d6" stroke-width="5" fill="none" stroke-linecap="round"/>
      <g fill="#2f6b3a"><rect x="41" y="128" width="5" height="50" fill="#5a4630"/><ellipse cx="43" cy="112" rx="22" ry="38"/><rect x="93" y="138" width="5" height="40" fill="#5a4630"/><ellipse cx="95" cy="122" rx="18" ry="32"/><rect x="147" y="122" width="5" height="56" fill="#5a4630"/><ellipse cx="149" cy="106" rx="24" ry="42"/><rect x="197" y="136" width="5" height="42" fill="#5a4630"/><ellipse cx="199" cy="120" rx="18" ry="32"/></g>`,

    d: `${sky('d', '#ffe9b8', '#ffc98a', '<circle cx="200" cy="112" r="28" fill="#fff6d6"/>' + cloud(80, 50, .8) + cloud(320, 40))}
      <rect y="150" width="400" height="125" fill="#3aa0b0"/>
      <path d="M0 275 V70 C60 66 120 100 160 160 C175 190 182 230 186 275Z" fill="#b5c76a"/>
      <path d="M400 275 V80 C340 74 280 108 246 160 C232 190 224 230 220 275Z" fill="#9db759"/>
      <path d="M0 275 V130 C40 130 90 160 120 210 C135 236 140 260 142 275Z" fill="#86a548"/>
      <path d="M400 275 V150 C360 150 316 176 290 214 C278 236 272 258 270 275Z" fill="#76953c"/>
      <path d="M150 240 C180 228 230 228 262 240 L276 275 H136Z" fill="#3b3836"/>
      <path d="M156 238 C190 230 222 230 258 238" stroke="#fff" stroke-width="3" fill="none" opacity=".85"/>
      <path d="M96 120 C120 150 150 170 170 200 C180 214 188 226 196 236" stroke="#fff3d6" stroke-width="3" stroke-dasharray="7 6" fill="none"/>
      <g fill="#3a2f2a"><circle cx="128" cy="150" r="5"/><rect x="124" y="155" width="8" height="14" rx="3"/><circle cx="142" cy="160" r="5"/><rect x="138" y="165" width="8" height="14" rx="3"/></g>`,

    e: `${sky('e', '#ffd6c2', '#ffb49a', '<circle cx="110" cy="128" r="32" fill="#fff1cc"/>' + cloud(280, 50) + cloud(200, 76, .6))}
      <rect y="150" width="400" height="125" fill="#4f9fbf"/>
      <g fill="#fff" opacity=".5"><rect x="70" y="162" width="80" height="4" rx="2"/><rect x="90" y="178" width="40" height="3" rx="1.5"/></g>
      <path d="M150 275 C200 190 280 130 400 110 V275Z" fill="#a8bd6a"/>
      <path d="M220 275 C260 215 320 180 400 168 V275Z" fill="#8aa653"/>
      <path d="M190 250 C240 200 300 160 392 140" stroke="#fff3d6" stroke-width="3" stroke-dasharray="7 6" fill="none"/>
      <g fill="#3a2f3a"><circle cx="300" cy="148" r="6"/><rect x="295" y="154" width="10" height="16" rx="4"/><circle cx="320" cy="144" r="6"/><rect x="315" y="150" width="10" height="16" rx="4"/></g>
      <g><rect x="40" y="230" width="60" height="22" fill="#fff6e6"/><path d="M36 230 h68 l-8 -12 h-52z" fill="#e2573d"/><rect x="50" y="236" width="10" height="10" fill="#ffd77a"/><rect x="76" y="236" width="10" height="10" fill="#ffd77a"/>
      <rect x="110" y="236" width="44" height="16" fill="#fff6e6"/><path d="M106 236 h52 l-6 -9 h-40z" fill="#1f86a0"/></g>`,

    shops: `<rect width="400" height="275" fill="#ffe3c4"/><circle cx="330" cy="56" r="24" fill="#fff3d0"/>
      <g><rect x="10" y="80" width="90" height="160" fill="#f3c6d4"/><path d="M10 80 L55 50 L100 80Z" fill="#d98aa6"/><rect x="25" y="105" width="20" height="30" rx="3" fill="#fff"/><rect x="65" y="105" width="20" height="30" rx="3" fill="#fff"/><rect x="40" y="195" width="30" height="45" fill="#a23b72"/></g>
      <g><rect x="105" y="70" width="95" height="170" fill="#c2e6df"/><path d="M105 70 L152 38 L200 70Z" fill="#7fc0b2"/><rect x="120" y="95" width="22" height="34" rx="3" fill="#fff"/><rect x="163" y="95" width="22" height="34" rx="3" fill="#fff"/><rect x="113" y="170" width="78" height="46" fill="#fff6dc"/><path d="M110 168 h84 l-6 -12 h-72z" fill="#e2573d"/></g>
      <g><rect x="205" y="90" width="90" height="150" fill="#fbe6a8"/><path d="M205 90 L250 62 L295 90Z" fill="#e7bf55"/><rect x="220" y="112" width="20" height="28" rx="3" fill="#fff"/><rect x="260" y="112" width="20" height="28" rx="3" fill="#fff"/><rect x="215" y="178" width="70" height="40" fill="#fff"/><path d="M212 176 h76 l-6 -11 h-64z" fill="#1f86a0"/></g>
      <g><rect x="300" y="105" width="100" height="135" fill="#ddd0f0"/><rect x="315" y="125" width="22" height="28" rx="3" fill="#fff"/><rect x="355" y="125" width="22" height="28" rx="3" fill="#fff"/><rect x="335" y="190" width="30" height="50" fill="#3d8f4f"/></g>
      <rect y="238" width="400" height="37" fill="#b4b8bf"/><rect y="234" width="400" height="6" fill="#e2ddd2"/>`,

    marina: `<rect width="400" height="275" fill="#d4ecff"/>${cloud(80, 50)}${cloud(300, 40, .8)}
      <rect y="150" width="400" height="60" fill="#4f9fbf"/>
      <g stroke="#fff" stroke-width="2"><path d="M60 150 V100 M60 104 L88 146 H60" fill="#fff"/><path d="M150 150 V110 M150 114 L172 146 H150" fill="#fff"/></g>
      <g><rect x="0" y="170" width="400" height="105" fill="#f7efe2"/>
      <rect x="20" y="120" width="80" height="80" fill="#fbd3c4"/><rect x="108" y="110" width="90" height="90" fill="#c9e6d1"/><rect x="206" y="124" width="84" height="76" fill="#fff0b8"/><rect x="298" y="114" width="90" height="86" fill="#d6dcf7"/>
      <path d="M16 140 h88 l-6 -10 h-76z" fill="#e2573d"/><path d="M104 130 h98 l-6 -10 h-86z" fill="#3d8f4f"/><path d="M202 144 h92 l-6 -10 h-80z" fill="#1f86a0"/><path d="M294 134 h98 l-6 -10 h-86z" fill="#a23b72"/>
      <g fill="#fff"><rect x="34" y="150" width="20" height="24" rx="3"/><rect x="66" y="150" width="20" height="24" rx="3"/><rect x="124" y="144" width="24" height="28" rx="3"/><rect x="158" y="144" width="24" height="28" rx="3"/><rect x="222" y="156" width="52" height="22" rx="3"/><rect x="314" y="148" width="24" height="26" rx="3"/><rect x="348" y="148" width="24" height="26" rx="3"/></g></g>
      <rect y="200" width="400" height="75" fill="#c9c4bb"/><rect y="200" width="400" height="6" fill="#e9e4da"/>`,
  };
})();
