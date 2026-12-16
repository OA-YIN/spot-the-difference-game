"use strict";
/* Hand-drawn SVG scene renderers. Each takes side ("a"/"b") and a
   gradient-id prefix, and flips exactly the elements listed in data.js. */

/* ---------------- Scene 1: Cozy Café ---------------- */
function sceneCafe(side, uid) {
  const a = side === "a";
  const lampGlow = a ? "#ffd98a" : "#cbbfae";
  const bird = a ? `
    <g><ellipse cx="255" cy="182" rx="17" ry="12" fill="#4a6fa5"/>
    <circle cx="270" cy="172" r="9" fill="#5b83bd"/><path d="M278 172 l12 3 -12 5z" fill="#ffb340"/>
    <circle cx="272" cy="170" r="2.4" fill="#22304a"/><path d="M240 188 l-16 8 18 2z" fill="#3c5c8c"/>
    <path d="M252 194 v10 M262 194 v10" stroke="#8a6d3b" stroke-width="3" stroke-linecap="round"/></g>` : `
    <g fill="#ffffff" opacity=".85"><ellipse cx="248" cy="178" rx="30" ry="13"/><ellipse cx="272" cy="170" rx="22" ry="11"/></g>`;
  const flowers = a ? `
    <g fill="#ff8fab"><circle cx="78" cy="338" r="11"/><circle cx="112" cy="330" r="12"/>
    <circle cx="96" cy="360" r="10"/><circle cx="124" cy="356" r="9"/></g>
    <g fill="#fff3b0"><circle cx="78" cy="338" r="4"/><circle cx="112" cy="330" r="4.5"/>
    <circle cx="96" cy="360" r="4"/><circle cx="124" cy="356" r="3.5"/></g>` : "";
  const cat = a ? `
    <g><ellipse cx="622" cy="492" rx="46" ry="24" fill="#f2a65a"/>
    <circle cx="582" cy="476" r="20" fill="#f6b26b"/>
    <path d="M568 462 l-4 -16 15 9z M592 460 l6 -15 9 14z" fill="#f6b26b"/>
    <path d="M570 464 l-2 -9 8 5z M594 462 l4 -8 5 8z" fill="#ffd9c0"/>
    <path d="M572 478 q5 4 10 0 M588 478 q5 4 10 0" stroke="#7a4a21" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M662 486 q34 -6 30 -34" stroke="#f2a65a" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M606 474 v34 M632 472 v36" stroke="#dd8a3e" stroke-width="7" stroke-linecap="round"/></g>` : `
    <rect x="578" y="468" width="92" height="34" rx="15" fill="#159a8c"/>
    <rect x="578" y="468" width="92" height="12" rx="6" fill="#0e776b"/>`;
  const clockHands = a
    ? `<path d="M678 125 L678 92 M678 125 L700 138" stroke="#2b2135" stroke-width="6" stroke-linecap="round"/>`
    : `<path d="M678 125 L656 104 M678 125 L678 158" stroke="#2b2135" stroke-width="6" stroke-linecap="round"/>`;
  const cup = a ? "#ff6b5e" : "#159a8c";
  return `
  <svg viewBox="0 0 ${VIEW_W} ${VIEW_H}" role="img" aria-label="Illustrated cozy café scene">
    <defs>
      <linearGradient id="${uid}wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f7e3c3"/><stop offset="1" stop-color="#efd3ac"/></linearGradient>
      <linearGradient id="${uid}sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#bfe6f2"/><stop offset="1" stop-color="#e8f7ee"/></linearGradient>
      <radialGradient id="${uid}glow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#ffe9b0" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="800" height="600" fill="url(#${uid}wall)"/>
    <rect y="470" width="800" height="130" fill="#b07a4f"/>
    <g stroke="#9a683f" stroke-width="4"><path d="M0 502 H800 M0 536 H800 M0 570 H800"/></g>
    <ellipse cx="400" cy="545" rx="270" ry="38" fill="#c9574a" opacity=".85"/>
    <ellipse cx="400" cy="545" rx="225" ry="28" fill="#e07a5f"/>
    <!-- bunting -->
    <path d="M0 34 Q400 92 800 30" stroke="#8a6d3b" stroke-width="3" fill="none"/>
    <g><path d="M96 48 l26 4 -14 26z" fill="#ff6b5e"/><path d="M206 60 l26 3 -13 26z" fill="#ffb340"/>
    <path d="M316 66 l26 2 -12 27z" fill="${a ? "#159a8c" : "#ff6b5e"}"/><path d="M426 66 l26 0 -12 27z" fill="#ff8fab"/>
    <path d="M536 60 l26 -2 -11 27z" fill="#4a6fa5"/><path d="M646 50 l26 -4 -10 27z" fill="#ffb340"/></g>
    <!-- window -->
    <g>
      <rect x="64" y="66" width="272" height="316" rx="130" fill="#7a4a2b"/>
      <rect x="80" y="82" width="240" height="284" rx="114" fill="url(#${uid}sky)"/>
      <circle cx="140" cy="140" r="27" fill="#ffd166"/>
      <g fill="#ffffff" opacity=".9"><ellipse cx="150" cy="205" rx="34" ry="14"/><ellipse cx="176" cy="196" rx="24" ry="12"/></g>
      <path d="M80 366 V300 l52 -34 44 26 58 -44 46 30 40 -22 v110z" fill="#8fc1a9"/>
      <g fill="#6fae8f"><rect x="112" y="300" width="34" height="66"/><rect x="196" y="282" width="40" height="84"/><rect x="262" y="308" width="30" height="58"/></g>
      <g fill="#fff3b0"><rect x="122" y="314" width="9" height="11"/><rect x="208" y="298" width="9" height="11"/><rect x="222" y="320" width="9" height="11"/><rect x="272" y="322" width="9" height="11"/></g>
      <path d="M200 82 V366 M80 224 H320" stroke="#7a4a2b" stroke-width="10"/>
      <rect x="52" y="378" width="296" height="16" rx="8" fill="#8a5a34"/>
      ${bird}
    </g>
    <!-- hanging lamps -->
    <g>
      <path d="M150 0 V66 M560 0 V66" stroke="#5c4a33" stroke-width="4"/>
      ${a ? `<circle cx="150" cy="112" r="66" fill="url(#${uid}glow)"/>` : ""}
      <circle cx="560" cy="112" r="66" fill="url(#${uid}glow)"/>
      <path d="M112 108 a38 38 0 0 1 76 0z" fill="#2b6f6a"/><circle cx="150" cy="112" r="15" fill="${lampGlow}"/>
      <path d="M522 108 a38 38 0 0 1 76 0z" fill="#2b6f6a"/><circle cx="560" cy="112" r="15" fill="#ffd98a"/>
    </g>
    <!-- menu board -->
    <g>
      <rect x="392" y="78" width="186" height="134" rx="14" fill="#33413c"/>
      <rect x="392" y="78" width="186" height="134" rx="14" fill="none" stroke="#8a5a34" stroke-width="8"/>
      <text x="485" y="126" text-anchor="middle" font-size="34" font-weight="900" fill="#ffe9b0" letter-spacing="3">${a ? "MENU" : "CAKE"}</text>
      <g stroke="#cfe3d8" stroke-width="5" stroke-linecap="round" opacity=".85">
        <path d="M424 150 h86 M424 172 h118 M424 194 h64"/></g>
      <g fill="#ffb340"><circle cx="540" cy="148" r="5"/><circle cx="540" cy="170" r="5"/><circle cx="540" cy="192" r="5"/></g>
    </g>
    <!-- clock -->
    <g>
      <circle cx="678" cy="125" r="54" fill="#fff8ec" stroke="#7a4a2b" stroke-width="9"/>
      <g fill="#2b2135"><circle cx="678" cy="84" r="4"/><circle cx="678" cy="166" r="4"/>
      <circle cx="637" cy="125" r="4"/><circle cx="719" cy="125" r="4"/></g>
      ${clockHands}<circle cx="678" cy="125" r="7" fill="#ff6b5e"/>
    </g>
    <!-- shelf with jars -->
    <g>
      <rect x="400" y="262" width="330" height="14" rx="7" fill="#8a5a34"/>
      <g><rect x="424" y="214" width="38" height="48" rx="8" fill="#a8d8ea"/><rect x="424" y="206" width="38" height="12" rx="5" fill="#5b83bd"/>
      <rect x="480" y="224" width="32" height="38" rx="8" fill="#ffd6a5"/><rect x="480" y="217" width="32" height="11" rx="5" fill="#e07a5f"/>
      <rect x="530" y="210" width="42" height="52" rx="9" fill="#c3e6c0"/><rect x="530" y="202" width="42" height="12" rx="5" fill="#4d908e"/>
      <path d="M612 262 v-30 a20 20 0 0 1 40 0 v30z" fill="#ff8fab"/><circle cx="632" cy="238" r="7" fill="#fff"/>
      <rect x="676" y="220" width="34" height="42" rx="8" fill="#e5c8ff"/><rect x="676" y="213" width="34" height="11" rx="5" fill="#7b5ea7"/></g>
    </g>
    <!-- plant -->
    <g>
      <path d="M64 470 h76 l-10 74 h-56z" fill="#c9574a"/><rect x="58" y="456" width="88" height="20" rx="9" fill="#a94438"/>
      <g stroke="#3e7d4e" stroke-width="7" stroke-linecap="round" fill="none">
        <path d="M102 458 C86 420 66 402 44 392 M102 458 C100 414 92 388 78 366
                 M102 458 C116 418 134 400 154 392 M102 458 C104 410 112 384 126 364"/></g>
      <g fill="#57a773"><ellipse cx="44" cy="390" rx="20" ry="11" transform="rotate(-32 44 390)"/>
      <ellipse cx="154" cy="390" rx="20" ry="11" transform="rotate(28 154 390)"/>
      <ellipse cx="78" cy="362" rx="19" ry="10" transform="rotate(-48 78 362)"/>
      <ellipse cx="128" cy="360" rx="19" ry="10" transform="rotate(42 128 360)"/></g>
      ${flowers}
    </g>
    <!-- table, cup, croissant -->
    <g>
      <rect x="352" y="462" width="16" height="86" fill="#6b4226"/>
      <path d="M312 552 h96 l-14 -14 h-68z" fill="#6b4226"/>
      <ellipse cx="360" cy="456" rx="118" ry="24" fill="#8a5a34"/>
      <ellipse cx="360" cy="448" rx="118" ry="24" fill="#a9713f"/>
      <ellipse cx="438" cy="442" rx="42" ry="12" fill="#fff8ec"/>
      <path d="M410 438 q28 -22 56 0 q-10 12 -28 12 q-18 0 -28 -12z" fill="#e9a13b"/>
      <path d="M424 428 q6 8 4 16 M440 424 q6 9 4 18 M454 428 q5 8 3 15" stroke="#c47b24" stroke-width="4" fill="none" stroke-linecap="round"/>
      <g><path d="M332 410 h56 l-7 38 a10 10 0 0 1 -10 8 h-22 a10 10 0 0 1 -10 -8z" fill="${cup}"/>
      <path d="M388 418 q26 2 20 18 q-5 14 -26 12" fill="none" stroke="${cup}" stroke-width="9"/>
      <ellipse cx="360" cy="411" rx="28" ry="6" fill="#6f4e37"/>
      <path d="M348 394 q6 -10 0 -20 M368 394 q6 -10 0 -20" stroke="#cbbfae" stroke-width="5" fill="none" stroke-linecap="round"/></g>
      <g><rect x="252" y="402" width="34" height="46" rx="5" fill="${a ? "#4a6fa5" : "#e9a13b"}" transform="rotate(-8 269 425)"/>
      <rect x="258" y="410" width="22" height="6" fill="#dbeafe" transform="rotate(-8 269 425)"/></g>
    </g>
    <!-- chair with cat / cushion -->
    <g>
      <rect x="566" y="386" width="16" height="130" rx="8" fill="#6b4226"/>
      <rect x="680" y="386" width="16" height="130" rx="8" fill="#6b4226"/>
      <rect x="558" y="378" width="146" height="20" rx="10" fill="#8a5a34"/>
      <rect x="558" y="500" width="146" height="18" rx="9" fill="#8a5a34"/>
      <rect x="574" y="514" width="14" height="42" fill="#6b4226"/><rect x="674" y="514" width="14" height="42" fill="#6b4226"/>
      ${cat}
    </g>
    <!-- counter stools -->
    <g><ellipse cx="500" cy="512" rx="34" ry="12" fill="#2b6f6a"/><rect x="494" y="512" width="12" height="40" fill="#5c4a33"/>
    <ellipse cx="500" cy="556" rx="26" ry="7" fill="#5c4a33"/></g>
    <g class="marks"></g>
  </svg>`;
}

/* ---------------- Scene 2: Seaside Harbor ---------------- */
function sceneHarbor(side, uid) {
  const a = side === "a";
  const gull = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-26 4 Q-12 -12 0 2 Q12 -12 26 4" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round"/>
    <ellipse cx="0" cy="8" rx="13" ry="7" fill="#ffffff"/><circle cx="13" cy="4" r="6" fill="#ffffff"/>
    <path d="M18 4 l10 2 -10 4z" fill="#ffb340"/></g>`;
  const extraGull = a ? gull(185, 115, 1) : "";
  const flag = a ? "#ff6b5e" : "#4a6fa5";
  const sailStripe = a ? "#159a8c" : "#ff6b5e";
  const beam = a ? `
    <path d="M652 168 L470 118 L470 196 L652 196z" fill="#ffe9b0" opacity=".45"/>
    <circle cx="678" cy="175" r="17" fill="#ffd166"/>` : `<circle cx="678" cy="175" r="17" fill="#9db4c0"/>`;
  const umbrella = a ? "#ff6b5e" : "#159a8c";
  const umbrellaAlt = a ? "#ffd166" : "#a8d8ea";
  const bucket = a ? "#ffb340" : "#7b5ea7";
  const crab = a ? `
    <g><ellipse cx="320" cy="540" rx="30" ry="19" fill="#e4572e"/>
    <circle cx="308" cy="520" r="6" fill="#2b2135"/><circle cx="332" cy="520" r="6" fill="#2b2135"/>
    <path d="M308 526 v-8 M332 526 v-8" stroke="#c7431f" stroke-width="5"/>
    <circle cx="282" cy="522" r="15" fill="#f0714a"/><circle cx="358" cy="522" r="15" fill="#f0714a"/>
    <path d="M282 510 l10 10 M358 510 l-10 10" stroke="#c7431f" stroke-width="5" stroke-linecap="round"/>
    <g stroke="#c7431f" stroke-width="6" stroke-linecap="round"><path d="M296 552 l-18 10 M344 552 l18 10 M292 540 l-22 2 M348 540 l22 2"/></g>
    <path d="M306 540 q14 9 28 0" stroke="#8f2f12" stroke-width="4" fill="none" stroke-linecap="round"/></g>` : `
    <g><path d="M296 552 a26 20 0 0 1 48 0z" fill="#ffd6e0"/>
    <path d="M306 534 v16 M320 530 v20 M334 534 v16" stroke="#f2a7bb" stroke-width="5" stroke-linecap="round"/></g>`;
  return `
  <svg viewBox="0 0 ${VIEW_W} ${VIEW_H}" role="img" aria-label="Illustrated seaside harbor scene">
    <defs>
      <linearGradient id="${uid}sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8fd3f4"/><stop offset="1" stop-color="#e3f6fd"/></linearGradient>
      <linearGradient id="${uid}sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2aa7b8"/><stop offset="1" stop-color="#177e96"/></linearGradient>
    </defs>
    <rect width="800" height="310" fill="url(#${uid}sky)"/>
    <circle cx="96" cy="84" r="40" fill="#ffd166"/><circle cx="96" cy="84" r="54" fill="#ffd166" opacity=".25"/>
    <g fill="#ffffff" opacity=".95"><ellipse cx="330" cy="82" rx="52" ry="19"/><ellipse cx="366" cy="70" rx="36" ry="16"/>
    <ellipse cx="560" cy="120" rx="44" ry="16"/><ellipse cx="590" cy="110" rx="30" ry="13"/></g>
    ${gull(96, 180, .8)}${extraGull}${gull(300, 150, .7)}${gull(520, 66, .65)}
    <!-- distant headland + sailboats -->
    <path d="M0 310 L0 262 Q120 224 240 262 L300 310z" fill="#7fb69e"/>
    <g opacity=".9"><path d="M120 292 l14 -34 v34z" fill="#fff"/><path d="M136 292 l-12 -26 v26z" fill="#ffd6a5"/>
    <path d="M104 294 h48 l-8 10 h-32z" fill="#8a5a34"/></g>
    <rect y="300" width="800" height="176" fill="url(#${uid}sea)"/>
    <g stroke="#bdeef5" stroke-width="5" stroke-linecap="round" fill="none" opacity=".8">
      <path d="M40 348 q22 -12 44 0 q22 12 44 0 M210 392 q22 -12 44 0 q22 12 44 0
               M560 360 q22 -12 44 0 q22 12 44 0 M96 432 q22 -12 44 0 q22 12 44 0
               M620 428 q22 -12 44 0 q22 12 44 0"/></g>
    <!-- main sailboat -->
    <g>
      <path d="M468 196 V438" stroke="#6b4226" stroke-width="9" stroke-linecap="round"/>
      <path d="M468 188 l44 13 -44 14z" fill="${flag}"/>
      <path d="M456 214 L456 408 L330 408 Q360 300 456 214z" fill="#fff8ec"/>
      <path d="M456 262 Q404 322 372 408 L456 408z" fill="${sailStripe}" opacity=".9"/>
      <path d="M456 214 L330 408" stroke="#e5d5b8" stroke-width="4"/>
      <path d="M482 238 L482 408 L586 408 Q540 312 482 238z" fill="#ffe3c2"/>
      <path d="M482 238 L586 408" stroke="#e5c9a3" stroke-width="4"/>
      <path d="M292 424 h330 l-38 52 a16 16 0 0 1 -13 7 H356 a16 16 0 0 1 -13 -7z" fill="#c9574a"/>
      <rect x="292" y="414" width="330" height="16" rx="8" fill="#8a5a34"/>
      <g fill="#fff8ec"><circle cx="380" cy="452" r="11"/><circle cx="438" cy="452" r="11"/><circle cx="496" cy="452" r="11"/></g>
      <ellipse cx="457" cy="500" rx="190" ry="14" fill="#0f6d84" opacity=".55"/>
    </g>
    <!-- lighthouse on rocks -->
    <g>
      <path d="M596 476 L640 398 h84 l44 78z" fill="#6d7c8c"/>
      <path d="M640 398 l-20 78 M724 398 l22 78" stroke="#57687a" stroke-width="6"/>
      <path d="M646 402 L656 218 h52 l10 184z" fill="#fff8ec"/>
      <path d="M650 352 L714 352 L718 402 L646 402z" fill="#ff6b5e"/>
      <path d="M654 282 L710 282 L712 320 L652 320z" fill="#ff6b5e"/>
      <rect x="646" y="196" width="72" height="16" rx="6" fill="#33415c"/>
      ${beam}
      <rect x="656" y="150" width="52" height="50" rx="8" fill="#33415c"/>
      <circle cx="682" cy="175" r="13" fill="${a ? "#ffd166" : "#9db4c0"}"/>
      <path d="M648 152 L682 116 L716 152z" fill="#c9574a"/>
      <rect x="672" y="362" width="20" height="40" rx="9" fill="#33415c"/>
    </g>
    <!-- beach -->
    <path d="M0 476 Q260 448 520 472 Q680 486 800 470 V600 H0z" fill="#f6d9a0"/>
    <path d="M0 492 Q280 466 560 488 Q700 498 800 486" stroke="#eec987" stroke-width="7" fill="none"/>
    <!-- umbrella + towel -->
    <g>
      <path d="M155 448 L196 556" stroke="#8a5a34" stroke-width="8" stroke-linecap="round"/>
      <path d="M55 462 a104 104 0 0 1 200 0 q-25 -18 -50 0 q-25 -18 -50 0 q-25 -18 -50 0 q-25 -18 -50 0z" fill="${umbrella}"/>
      <path d="M105 462 a104 104 0 0 1 50 -66 v66z M205 462 a104 104 0 0 0 -50 -66 v66z" fill="${umbrellaAlt}"/>
      <circle cx="155" cy="352" r="8" fill="#8a5a34"/>
      <g transform="rotate(-6 150 548)"><rect x="86" y="528" width="132" height="42" rx="10" fill="#4a6fa5"/>
      <rect x="86" y="540" width="132" height="9" fill="#fff"/><rect x="86" y="556" width="132" height="9" fill="#ffd166"/></g>
    </g>
    <!-- beach ball, bucket, spade -->
    <g><circle cx="486" cy="542" r="27" fill="#fff"/>
    <path d="M486 515 a27 27 0 0 1 24 40 l-24 -13z" fill="${a ? "#ff6b5e" : "#7b5ea7"}"/>
    <path d="M486 515 a27 27 0 0 0 -24 40 l24 -13z" fill="#159a8c"/>
    <circle cx="486" cy="542" r="7" fill="#ffd166"/></g>
    <g>
      <path d="M578 492 h56 l-7 52 a8 8 0 0 1 -8 7 h-26 a8 8 0 0 1 -8 -7z" fill="${bucket}"/>
      <path d="M578 492 q28 -30 56 0" stroke="#8a5a34" stroke-width="6" fill="none"/>
      <rect x="572" y="486" width="68" height="13" rx="6" fill="#8a5a34"/>
      <path d="M648 500 l30 34" stroke="#159a8c" stroke-width="9" stroke-linecap="round"/>
      <path d="M674 528 l26 8 -14 24 -20 -14z" fill="#159a8c"/>
    </g>
    ${crab}
    <g fill="#f2a7bb"><ellipse cx="700" cy="548" rx="17" ry="11"/><ellipse cx="96" cy="588" rx="14" ry="9"/></g>
    ${a ? `<path d="M742 512 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2z" fill="#ffb340"/><circle cx="742" cy="538" r="4" fill="#e07a2e"/>` : `<g fill="#e8c284"><circle cx="730" cy="532" r="5"/><circle cx="752" cy="544" r="4"/><circle cx="744" cy="522" r="3.5"/></g>`}
    <g class="marks"></g>
  </svg>`;
}

/* ---------------- Scene 3: Night Market ---------------- */
function sceneMarket(side, uid) {
  const a = side === "a";
  const lantern = a ? "#ff5a4e" : "#1fb6a6";
  const moon = a
    ? `<circle cx="685" cy="90" r="36" fill="#ffeec2"/>
       <g fill="#f2d492"><circle cx="672" cy="78" r="7"/><circle cx="698" cy="102" r="5"/><circle cx="690" cy="72" r="4"/></g>`
    : `<path d="M706 58 a38 38 0 1 0 18 58 a30 30 0 1 1 -18 -58z" fill="#ffeec2"/>`;
  const bulb = (x, y, c) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/><rect x="${x - 3}" y="${y - 15}" width="6" height="8" rx="2" fill="#2b2135"/>`;
  const missingBulb = a ? bulb(545, 150, "#ffd166")
    : `<rect x="542" y="135" width="6" height="10" rx="2" fill="#2b2135"/>`;
  const balloon = a ? "#ff8fab" : "#5b8def";
  const awning = a ? "#ff6b5e" : "#159a8c";
  const awningAlt = a ? "#fff3d6" : "#d8f3ee";
  const fruit = a
    ? `<g fill="#ff9f43"><circle cx="664" cy="392" r="15"/><circle cx="692" cy="384" r="16"/><circle cx="716" cy="394" r="14"/><circle cx="678" cy="368" r="14"/><circle cx="704" cy="366" r="13"/></g>
       <g fill="#57a773"><ellipse cx="692" cy="366" rx="8" ry="4"/><ellipse cx="664" cy="376" rx="7" ry="4"/></g>`
    : `<g fill="#c86dd7"><circle cx="664" cy="392" r="15"/><circle cx="692" cy="384" r="16"/><circle cx="716" cy="394" r="14"/><circle cx="678" cy="368" r="14"/><circle cx="704" cy="366" r="13"/></g>
       <g fill="#8e44ad"><circle cx="686" cy="380" r="4"/><circle cx="706" cy="390" r="4"/></g>`;
  const bowlTop = a
    ? `<path d="M348 446 q7 -12 0 -24 M368 446 q7 -12 0 -24 M386 446 q7 -12 0 -24" stroke="#e8f4ff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"/>`
    : `<g><path d="M340 452 q16 -14 30 -4 q-14 12 -30 4z" fill="#e5484d"/>
       <path d="M372 456 q16 -12 28 -2 q-12 11 -28 2z" fill="#ff7b54"/>
       <path d="M368 448 q4 -10 12 -12" stroke="#57a773" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
  const cat = a ? `
    <g><ellipse cx="630" cy="522" rx="38" ry="20" fill="#5b5f7a"/>
    <circle cx="600" cy="506" r="17" fill="#6b6f8c"/>
    <path d="M588 494 l-3 -14 13 8z M608 492 l5 -13 8 12z" fill="#6b6f8c"/>
    <circle cx="595" cy="505" r="3" fill="#ffd166"/><circle cx="607" cy="505" r="3" fill="#ffd166"/>
    <path d="M664 516 q30 -4 28 -30" stroke="#5b5f7a" stroke-width="11" fill="none" stroke-linecap="round"/></g>` : `
    <g><rect x="596" y="500" width="72" height="40" rx="6" fill="#8a5a34"/>
    <path d="M596 514 h72 M596 528 h72" stroke="#6f4525" stroke-width="5"/></g>`;
  return `
  <svg viewBox="0 0 ${VIEW_W} ${VIEW_H}" role="img" aria-label="Illustrated night market scene">
    <defs>
      <linearGradient id="${uid}sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1d2447"/><stop offset="1" stop-color="#43306b"/></linearGradient>
      <radialGradient id="${uid}glow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#ffdf9e" stop-opacity=".85"/><stop offset="1" stop-color="#ffdf9e" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="800" height="600" fill="url(#${uid}sky)"/>
    <g fill="#fff8d6"><circle cx="70" cy="60" r="3"/><circle cx="210" cy="42" r="2.5"/><circle cx="360" cy="66" r="3"/>
    <circle cx="470" cy="38" r="2.5"/><circle cx="590" cy="64" r="3"/><circle cx="760" cy="170" r="2.5"/>
    <circle cx="300" cy="110" r="2"/><circle cx="120" cy="190" r="2.5"/><circle cx="640" cy="200" r="2"/></g>
    ${moon}
    <!-- rooftops -->
    <g fill="#2a2f52"><rect x="-10" y="238" width="150" height="220"/><rect x="640" y="222" width="170" height="236"/>
    <path d="M-10 238 l75 -42 75 42z M640 222 l85 -46 85 46z"/></g>
    <g fill="#ffd98a" opacity=".9"><rect x="26" y="272" width="20" height="26"/><rect x="76" y="272" width="20" height="26"/>
    <rect x="676" y="258" width="20" height="26"/><rect x="726" y="258" width="20" height="26"/></g>
    <rect y="452" width="800" height="148" fill="#3a2c50"/>
    <path d="M0 452 H800" stroke="#57406e" stroke-width="6"/>
    <g stroke="#4a3862" stroke-width="5"><path d="M60 600 L210 452 M300 600 L380 452 M540 600 L540 452 M760 600 L680 452"/></g>
    <!-- string lights -->
    <path d="M0 108 Q400 192 800 98" stroke="#191d38" stroke-width="4" fill="none"/>
    ${bulb(90, 132, "#ff8fab")}${bulb(190, 152, "#ffd166")}${bulb(295, 162, "#7be0d3")}
    ${bulb(400, 164, "#ff8fab")}${missingBulb}${bulb(650, 136, "#7be0d3")}${bulb(740, 116, "#ffd166")}
    <!-- big lantern -->
    <g>
      <circle cx="128" cy="145" r="86" fill="url(#${uid}glow)"/>
      <path d="M128 60 V92" stroke="#191d38" stroke-width="4"/>
      <ellipse cx="128" cy="145" rx="46" ry="54" fill="${lantern}"/>
      <path d="M128 91 v108 M96 102 q-16 43 0 86 M160 102 q16 43 0 86" stroke="rgba(0,0,0,.22)" stroke-width="5" fill="none"/>
      <rect x="110" y="86" width="36" height="12" rx="5" fill="#8a5a34"/>
      <rect x="110" y="194" width="36" height="12" rx="5" fill="#8a5a34"/>
      <path d="M128 206 v26" stroke="#ffb340" stroke-width="5"/><circle cx="128" cy="240" r="7" fill="#ffb340"/>
      <text x="128" y="160" text-anchor="middle" font-size="34" font-weight="900" fill="#fff8ec">福</text>
    </g>
    <!-- small lanterns -->
    <g><ellipse cx="300" cy="120" rx="22" ry="27" fill="#ffb340"/><path d="M300 82 v12 M300 147 v14" stroke="#8a5a34" stroke-width="4"/>
    <ellipse cx="486" cy="104" rx="19" ry="24" fill="#ff8fab"/><path d="M486 70 v11 M486 128 v12" stroke="#8a5a34" stroke-width="4"/></g>
    <!-- left stall -->
    <g>
      <rect x="52" y="300" width="14" height="168" fill="#5c3d24"/><rect x="214" y="300" width="14" height="168" fill="#5c3d24"/>
      <path d="M34 300 L52 238 h176 l18 62 q-26 16 -53 0 q-26 16 -53 0 q-26 16 -53 0 q-27 16 -53 0z" fill="${awning}"/>
      <path d="M87 300 L98 238 h44 l-2 62 q-26 16 -53 0z M193 300 l-2 -62 h37 l18 62 q-26 16 -53 0z" fill="${awningAlt}"/>
      <rect x="44" y="392" width="192" height="20" rx="8" fill="#8a5a34"/>
      <rect x="56" y="412" width="168" height="56" fill="#6f4525"/>
      <g><rect x="70" y="348" width="30" height="44" rx="7" fill="#a8d8ea"/><rect x="112" y="356" width="26" height="36" rx="7" fill="#ffd6a5"/>
      <rect x="150" y="344" width="32" height="48" rx="7" fill="#c3e6c0"/><circle cx="204" cy="372" r="20" fill="#ff8fab"/></g>
    </g>
    <!-- balloon -->
    <g>
      <path d="M225 368 q-14 44 8 78" stroke="#e8ddff" stroke-width="3" fill="none"/>
      <ellipse cx="225" cy="318" rx="34" ry="42" fill="${balloon}"/>
      <ellipse cx="212" cy="300" rx="11" ry="17" fill="#ffffff" opacity=".45"/>
      <path d="M218 358 h14 l-7 12z" fill="${balloon}"/>
    </g>
    <!-- centre stall + sign -->
    <g>
      <rect x="298" y="292" width="14" height="176" fill="#5c3d24"/><rect x="488" y="292" width="14" height="176" fill="#5c3d24"/>
      <path d="M282 296 L302 238 h196 l20 58 q-30 16 -59 0 q-29 16 -59 0 q-30 16 -59 0 q-29 16 -59 0z" fill="#ffb340"/>
      <path d="M341 296 l6 -58 h53 l0 58 q-29 16 -59 0z M459 296 l0 -58 h39 l20 58 q-30 16 -59 0z" fill="#fff3d6"/>
      <rect x="306" y="188" width="188" height="58" rx="14" fill="#fff8ec"/>
      <rect x="306" y="188" width="188" height="58" rx="14" fill="none" stroke="#e04f43" stroke-width="6"/>
      <text x="400" y="229" text-anchor="middle" font-size="31" font-weight="900" fill="#c73e36" letter-spacing="2">${a ? "NOODLES" : "DUMPLING"}</text>
      <rect x="292" y="398" width="216" height="20" rx="8" fill="#8a5a34"/>
      <rect x="304" y="418" width="192" height="50" fill="#6f4525"/>
      <g fill="#ffd98a"><circle cx="336" cy="372" r="17"/><circle cx="382" cy="366" r="19"/><circle cx="430" cy="372" r="17"/><circle cx="470" cy="364" r="15"/></g>
      <g stroke="#c47b24" stroke-width="4" fill="none"><path d="M324 366 q12 8 24 0 M368 360 q14 8 28 0 M418 366 q12 8 24 0"/></g>
    </g>
    <!-- table with bowl -->
    <g>
      <rect x="300" y="492" width="130" height="14" rx="7" fill="#8a5a34"/>
      <rect x="316" y="506" width="12" height="52" fill="#5c3d24"/><rect x="402" y="506" width="12" height="52" fill="#5c3d24"/>
      ${bowlTop}
      <path d="M318 458 h94 q-6 36 -47 36 q-41 0 -47 -36z" fill="#4a6fa5"/>
      <ellipse cx="365" cy="458" rx="47" ry="9" fill="#f6d9a0"/>
      <path d="M398 452 l34 -30 M408 458 l36 -24" stroke="#8a5a34" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="312" cy="486" rx="20" ry="8" fill="#fff8ec"/><circle cx="312" cy="482" r="9" fill="#ff8fab"/>
    </g>
    <!-- right crates + fruit -->
    <g>
      <rect x="560" y="414" width="196" height="54" rx="8" fill="#8a5a34"/>
      <path d="M560 432 h196 M560 450 h196" stroke="#6f4525" stroke-width="6"/>
      ${fruit}
      <rect x="576" y="468" width="70" height="44" rx="7" fill="#a9713f"/>
      <path d="M576 483 h70 M576 498 h70" stroke="#7d5228" stroke-width="5"/>
      <g fill="#e4572e"><circle cx="594" cy="462" r="12"/><circle cx="620" cy="458" r="13"/></g>
    </g>
    ${cat}
    <!-- shoppers (silhouettes) -->
    <g fill="#241c3d"><circle cx="520" cy="438" r="17"/><path d="M498 560 v-72 a22 22 0 0 1 44 0 v72z"/>
    <circle cx="268" cy="470" r="15"/><path d="M248 578 v-64 a20 20 0 0 1 40 0 v64z"/></g>
    <g class="marks"></g>
  </svg>`;
}

/* ---------------- Scene 4: Sunny Garden ---------------- */
function sceneGarden(side, uid) {
  const a = side === "a";
  const kite = a ? `
    <g><path d="M180 66 L222 120 L180 178 L138 120z" fill="#ff6b5e"/>
    <path d="M180 66 L222 120 L180 122z" fill="#ffb340"/><path d="M180 122 L138 120 L180 178z" fill="#159a8c"/>
    <path d="M180 178 q-16 34 6 58 q18 20 4 44" stroke="#7a6f86" stroke-width="3" fill="none"/>
    <path d="M176 210 l-16 -4 8 14z M196 248 l-16 -2 9 13z" fill="#ff8fab"/></g>` : `
    <g fill="#ffffff" opacity=".95"><ellipse cx="180" cy="118" rx="52" ry="20"/><ellipse cx="214" cy="106" rx="34" ry="16"/></g>`;
  const butterfly = a ? "#ff8fab" : "#5b8def";
  const roof = a ? "#e4572e" : "#159a8c";
  const apples = a ? `
    <g fill="#e5484d"><circle cx="520" cy="214" r="13"/><circle cx="566" cy="196" r="14"/>
    <circle cx="606" cy="232" r="13"/><circle cx="542" cy="262" r="12"/><circle cx="592" cy="278" r="12"/></g>
    <g fill="#57a773"><ellipse cx="528" cy="202" rx="8" ry="4"/><ellipse cx="574" cy="184" rx="8" ry="4"/></g>` : `
    <g fill="#e5484d"><circle cx="566" cy="196" r="14"/></g>`;
  const sunflowerFace = a
    ? `<circle cx="120" cy="332" r="27" fill="#8a5a2b"/><circle cx="111" cy="326" r="3.5" fill="#5c3d1a"/><circle cx="129" cy="326" r="3.5" fill="#5c3d1a"/><path d="M110 340 q10 8 20 0" stroke="#5c3d1a" stroke-width="4" fill="none" stroke-linecap="round"/>`
    : `<circle cx="120" cy="332" r="27" fill="#6f9e57"/><path d="M98 318 q22 14 44 0 M98 346 q22 -14 44 0" stroke="#4e7a3c" stroke-width="5" fill="none"/>`;
  const bee = a ? `
    <g><ellipse cx="722" cy="330" rx="17" ry="12" fill="#ffd166" transform="rotate(-18 722 330)"/>
    <path d="M716 319 v22 M728 317 v24" stroke="#2b2135" stroke-width="6"/>
    <ellipse cx="714" cy="312" rx="12" ry="7" fill="#dff3ff" opacity=".9" transform="rotate(-28 714 312)"/>
    <path d="M690 356 q16 14 34 8" stroke="#7a6f86" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" fill="none"/></g>` : "";
  const can = a ? "#159a8c" : "#ff6b5e";
  const frog = a ? `
    <g><ellipse cx="430" cy="524" rx="27" ry="18" fill="#57a773"/>
    <circle cx="416" cy="506" r="9" fill="#57a773"/><circle cx="444" cy="506" r="9" fill="#57a773"/>
    <circle cx="416" cy="505" r="4" fill="#22331f"/><circle cx="444" cy="505" r="4" fill="#22331f"/>
    <path d="M416 524 q14 9 28 0" stroke="#2f5d3a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="406" cy="518" r="5" fill="#ffb3c1"/><circle cx="454" cy="518" r="5" fill="#ffb3c1"/></g>` : "";
  const cushion = a ? "#ff8fab" : "#5b8def";
  return `
  <svg viewBox="0 0 ${VIEW_W} ${VIEW_H}" role="img" aria-label="Illustrated sunny garden scene">
    <defs>
      <linearGradient id="${uid}sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#a5ddf5"/><stop offset="1" stop-color="#eafaf0"/></linearGradient>
      <linearGradient id="${uid}grass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8fd07a"/><stop offset="1" stop-color="#5da653"/></linearGradient>
    </defs>
    <rect width="800" height="360" fill="url(#${uid}sky)"/>
    <circle cx="716" cy="72" r="38" fill="#ffd166"/><circle cx="716" cy="72" r="52" fill="#ffd166" opacity=".25"/>
    <g fill="#ffffff" opacity=".95"><ellipse cx="380" cy="78" rx="56" ry="20"/><ellipse cx="418" cy="66" rx="36" ry="16"/>
    <ellipse cx="86" cy="196" rx="42" ry="15"/></g>
    ${kite}
    <!-- butterfly -->
    <g>
      <ellipse cx="600" cy="138" rx="24" ry="15" fill="${butterfly}" transform="rotate(-32 600 138)"/>
      <ellipse cx="642" cy="138" rx="24" ry="15" fill="${butterfly}" transform="rotate(32 642 138)"/>
      <ellipse cx="604" cy="164" rx="18" ry="12" fill="${butterfly}" opacity=".75" transform="rotate(28 604 164)"/>
      <ellipse cx="638" cy="164" rx="18" ry="12" fill="${butterfly}" opacity=".75" transform="rotate(-28 638 164)"/>
      <rect x="616" y="128" width="9" height="46" rx="4.5" fill="#2b2135"/>
      <path d="M618 128 q-12 -14 -24 -16 M624 128 q12 -14 24 -16" stroke="#2b2135" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </g>
    <!-- hills + fence -->
    <path d="M0 360 Q200 300 420 344 Q640 386 800 336 V600 H0z" fill="url(#${uid}grass)"/>
    <g fill="#f3e2c2"><rect x="0" y="330" width="800" height="10"/><rect x="0" y="358" width="800" height="10"/></g>
    <g fill="#e8d3ac">${[30,120,210,390,480,660,750].map(x =>
      `<path d="M${x} 384 v-66 l11 -14 11 14 v66z"/>`).join("")}</g>
    <!-- tree -->
    <g>
      <path d="M548 452 q6 -110 -8 -176 l44 0 q-10 76 2 176z" fill="#7a4a2b"/>
      <path d="M556 330 q-52 -34 -84 -30 M572 316 q44 -44 88 -46" stroke="#7a4a2b" stroke-width="17" fill="none" stroke-linecap="round"/>
      <g fill="#4e9a51"><circle cx="492" cy="252" r="62"/><circle cx="566" cy="212" r="76"/>
      <circle cx="642" cy="256" r="60"/><circle cx="566" cy="282" r="66"/></g>
      <g fill="#63b368"><circle cx="520" cy="228" r="40"/><circle cx="606" cy="232" r="38"/><circle cx="562" cy="262" r="42"/></g>
      ${apples}
    </g>
    <!-- birdhouse -->
    <g>
      <rect x="292" y="258" width="16" height="150" fill="#8a5a34"/>
      <rect x="262" y="196" width="76" height="68" rx="10" fill="#ffd6a5"/>
      <path d="M250 202 L300 156 L350 202z" fill="${roof}"/>
      <circle cx="300" cy="226" r="15" fill="#5c3d24"/>
      <rect x="288" y="248" width="24" height="8" rx="4" fill="#8a5a34"/>
      <g><ellipse cx="300" cy="222" rx="9" ry="7" fill="#5b83bd"/><circle cx="307" cy="216" r="5.5" fill="#5b83bd"/>
      <path d="M312 216 l8 2 -8 4z" fill="#ffb340"/></g>
    </g>
    <!-- sunflower -->
    <g>
      <path d="M120 560 C116 480 118 410 120 360" stroke="#3e7d4e" stroke-width="10" fill="none" stroke-linecap="round"/>
      <ellipse cx="92" cy="452" rx="30" ry="14" fill="#57a773" transform="rotate(-28 92 452)"/>
      <ellipse cx="150" cy="492" rx="30" ry="14" fill="#57a773" transform="rotate(24 150 492)"/>
      <g fill="#ffb340">${Array.from({length:12},(_,i)=>{
        const t=i*Math.PI/6, x=120+Math.cos(t)*40, y=332+Math.sin(t)*40;
        return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="17" ry="10" transform="rotate(${(t*180/Math.PI).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
      }).join("")}</g>
      ${sunflowerFace}
    </g>
    <!-- beehive -->
    <g>
      <rect x="714" y="376" width="14" height="52" fill="#8a5a34"/>
      <path d="M684 428 h76 l-8 -64 a30 30 0 0 0 -60 0z" fill="#f2b544"/>
      <path d="M688 402 h68 M692 378 h60" stroke="#d18f24" stroke-width="7"/>
      <ellipse cx="722" cy="414" rx="11" ry="8" fill="#7a4a1e"/>
      ${bee}
    </g>
    <!-- flower beds -->
    <g>${[[60,540,"#ff8fab"],[96,566,"#ffd166"],[250,548,"#c86dd7"],[286,574,"#ff8fab"],
          [540,566,"#ffd166"],[706,552,"#ff8fab"],[748,578,"#c86dd7"]].map(([x,y,c]) =>
      `<g><path d="M${x} ${y+22} v-16" stroke="#3e7d4e" stroke-width="5"/>
       <g fill="${c}"><circle cx="${x-9}" cy="${y}" r="8"/><circle cx="${x+9}" cy="${y}" r="8"/>
       <circle cx="${x}" cy="${y-9}" r="8"/><circle cx="${x}" cy="${y+7}" r="8"/></g>
       <circle cx="${x}" cy="${y}" r="5" fill="#fff3b0"/></g>`).join("")}</g>
    <!-- path -->
    <path d="M330 600 L392 452 h52 L520 600z" fill="#ecd9ae"/>
    <g fill="#dcc48f"><ellipse cx="420" cy="500" rx="26" ry="10"/><ellipse cx="446" cy="546" rx="34" ry="12"/></g>
    <!-- pond + frog -->
    <g>
      <ellipse cx="430" cy="534" rx="118" ry="40" fill="#7fd1e8"/>
      <ellipse cx="430" cy="528" rx="104" ry="32" fill="#a5e3f2"/>
      <path d="M352 528 q20 -10 40 0 M470 544 q20 -10 40 0" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
      <path d="M386 536 a34 15 0 0 1 62 -6 l-30 8z" fill="#57a773"/>
      <circle cx="492" cy="518" r="11" fill="#ff8fab"/><circle cx="492" cy="518" r="4.5" fill="#fff3b0"/>
      ${frog}
    </g>
    <!-- watering can -->
    <g>
      <path d="M146 478 h72 l-8 56 a10 10 0 0 1 -10 9 h-36 a10 10 0 0 1 -10 -9z" fill="${can}"/>
      <path d="M218 492 l44 -26 8 14 -42 30z" fill="${can}"/>
      <circle cx="272" cy="472" r="13" fill="#5c6b73"/>
      <path d="M146 492 q-30 6 -24 30 q5 20 32 18" fill="none" stroke="${can}" stroke-width="10"/>
      <path d="M162 478 q20 -24 44 0" fill="none" stroke="#5c6b73" stroke-width="7"/>
      <g fill="#7fd1e8"><circle cx="286" cy="500" r="4"/><circle cx="296" cy="522" r="4"/><circle cx="282" cy="540" r="4"/></g>
    </g>
    <!-- bench + cushion -->
    <g>
      <rect x="576" y="404" width="150" height="16" rx="8" fill="#8a5a34"/>
      <rect x="576" y="432" width="150" height="14" rx="7" fill="#a9713f"/>
      <rect x="584" y="404" width="12" height="104" fill="#6f4525"/><rect x="706" y="404" width="12" height="104" fill="#6f4525"/>
      <rect x="568" y="472" width="166" height="16" rx="8" fill="#8a5a34"/>
      <rect x="612" y="428" width="76" height="46" rx="14" fill="${cushion}"/>
      <rect x="612" y="428" width="76" height="14" rx="7" fill="rgba(255,255,255,.35)"/>
      <circle cx="650" cy="452" r="6" fill="#fff8ec"/>
    </g>
    <g class="marks"></g>
  </svg>`;
}

const SCENES = {
  cafe: sceneCafe,
  harbor: sceneHarbor,
  market: sceneMarket,
  garden: sceneGarden
};
