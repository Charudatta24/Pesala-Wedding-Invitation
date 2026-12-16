/**
 * Procedural high-detail SVG artwork for:
 * - Layered 3D paper-cut roses (blush, wine, gold, emerald, lotus)
 * - Blooming Indian Pink Lotus flowers
 * - Hanging Marigold & Jasmine (Mogra) Toran garlands
 * - Gold-foil Sri Ganesh Ji medallion & Temple Bells
 * - Event category icons
 */
window.InviteArtwork = (() => {
  const ROSE_PALETTES = {
    blush: {
      outer: "#f5c7c9",
      mid: "#e59aa1",
      inner: "#c96b77",
      core: "#8f3445",
      highlight: "#fdebed",
    },
    lotus: {
      outer: "#f7bfd0",
      mid: "#e07a99",
      inner: "#b84468",
      core: "#7d2240",
      highlight: "#fff0f5",
    },
    red: {
      outer: "#e63946",
      mid: "#c1121f",
      inner: "#8f0b17",
      core: "#59050c",
      highlight: "#ff858f",
    },
    white: {
      outer: "#ffffff",
      mid: "#f4efe6",
      inner: "#e2d7c5",
      core: "#c99e48",
      highlight: "#ffffff",
    },
    wine: {
      outer: "#8f2c40",
      mid: "#741d2f",
      inner: "#561220",
      core: "#350912",
      highlight: "#b34b60",
    },
    emerald: {
      outer: "#589c86",
      mid: "#2b6f5b",
      inner: "#14493b",
      core: "#0a2b22",
      highlight: "#a6d6c5",
    },
    gold: {
      outer: "#f2dba3",
      mid: "#dcb76c",
      inner: "#bc9142",
      core: "#8a6220",
      highlight: "#fbf0ce",
    },
  };

  let uidCounter = 0;

  function createPaperRoseSVG(variant = "blush") {
    const p = ROSE_PALETTES[variant] || ROSE_PALETTES.blush;
    const id = `r${++uidCounter}`;

    const petalRing = (count, radius, rx, ry, fillId, offsetAngle = 0) => {
      let out = "";
      for (let i = 0; i < count; i++) {
        const angle = (360 / count) * i + offsetAngle;
        out += `<ellipse cx="60" cy="${60 - radius}" rx="${rx}" ry="${ry}" fill="url(#${fillId})" transform="rotate(${angle} 60 60)" stroke="rgba(255,255,255,0.22)" stroke-width="0.6"/>`;
      }
      return out;
    };

    return `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="${id}-o" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stop-color="${p.highlight}"/>
            <stop offset="65%" stop-color="${p.outer}"/>
            <stop offset="100%" stop-color="${p.mid}"/>
          </radialGradient>
          <radialGradient id="${id}-m" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stop-color="${p.outer}"/>
            <stop offset="70%" stop-color="${p.mid}"/>
            <stop offset="100%" stop-color="${p.inner}"/>
          </radialGradient>
          <radialGradient id="${id}-i" cx="45%" cy="35%" r="70%">
            <stop offset="0%" stop-color="${p.mid}"/>
            <stop offset="65%" stop-color="${p.inner}"/>
            <stop offset="100%" stop-color="${p.core}"/>
          </radialGradient>
          <filter id="${id}-sh" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" flood-color="#142b23" flood-opacity="0.22"/>
          </filter>
        </defs>
        <g filter="url(#${id}-sh)">
          <path d="M60 60 C34 38, 12 20, 10 8 C24 12, 44 30, 60 54 Z" fill="#21523f"/>
          <path d="M60 60 C86 38, 108 20, 110 8 C96 12, 76 30, 60 54 Z" fill="#2d6a52"/>
          <path d="M60 60 C34 82, 12 100, 10 112 C24 108, 44 90, 60 66 Z" fill="#1b4635"/>
          <path d="M60 60 C86 82, 108 100, 110 112 C96 108, 76 90, 60 66 Z" fill="#29634c"/>
          ${petalRing(8, 25, 16, 19, `${id}-o`, 0)}
          ${petalRing(7, 18, 14, 16, `${id}-m`, 22)}
          ${petalRing(6, 11, 11, 13, `${id}-i`, 12)}
          ${petalRing(5, 5.5, 8, 9.5, `${id}-i`, 35)}
          <circle cx="60" cy="60" r="6" fill="${p.core}"/>
          <path d="M56 59 C58 55, 63 55, 64 60 C64 63, 59 64, 57 61" fill="none" stroke="${p.highlight}" stroke-width="1.1" stroke-linecap="round" opacity="0.7"/>
        </g>
      </svg>`;
  }

  function createLotusSVG(variant = "lotus") {
    const p = ROSE_PALETTES[variant] || ROSE_PALETTES.lotus;
    const id = `lt${++uidCounter}`;
    return `
      <svg viewBox="0 0 140 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${id}-p" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.highlight}"/>
            <stop offset="55%" stop-color="${p.outer}"/>
            <stop offset="100%" stop-color="${p.inner}"/>
          </linearGradient>
          <filter id="${id}-sh" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#0f2b23" flood-opacity="0.22"/>
          </filter>
        </defs>
        <g filter="url(#${id}-sh)">
          <!-- Lotus pad leaves -->
          <path d="M70 84 C42 84, 18 76, 10 64 C28 63, 50 70, 70 80 Z" fill="#1e5744"/>
          <path d="M70 84 C98 84, 122 76, 130 64 C112 63, 90 70, 70 80 Z" fill="#2a6e57"/>
          <!-- Outer spread petals -->
          <path d="M70 78 C46 72, 24 54, 20 34 C40 40, 58 56, 70 78 Z" fill="url(#${id}-p)" stroke="rgba(255,255,255,0.35)" stroke-width="0.7"/>
          <path d="M70 78 C94 72, 116 54, 120 34 C100 40, 82 56, 70 78 Z" fill="url(#${id}-p)" stroke="rgba(255,255,255,0.35)" stroke-width="0.7"/>
          <!-- Mid petals -->
          <path d="M70 78 C48 64, 38 40, 42 18 C56 32, 65 52, 70 78 Z" fill="url(#${id}-p)" stroke="rgba(255,255,255,0.4)" stroke-width="0.7"/>
          <path d="M70 78 C92 64, 102 40, 98 18 C84 32, 75 52, 70 78 Z" fill="url(#${id}-p)" stroke="rgba(255,255,255,0.4)" stroke-width="0.7"/>
          <!-- Center upright petal -->
          <path d="M70 80 C55 56, 56 26, 70 10 C84 26, 85 56, 70 80 Z" fill="url(#${id}-p)" stroke="rgba(255,255,255,0.5)" stroke-width="0.8"/>
          <!-- Gold pollen stamen -->
          <ellipse cx="70" cy="76" rx="10" ry="3.5" fill="#e5c888"/>
        </g>
      </svg>`;
  }

  function createMarigoldStrandSVG(flowers = 6, style = "marigold") {
    const id = `mg${++uidCounter}`;
    const spacing = 22;
    const height = flowers * spacing + 32;
    let nodes = `<line x1="20" y1="0" x2="20" y2="${height - 14}" stroke="#9c7434" stroke-width="1.4" opacity="0.75"/>`;

    if (style === "jasmine" || style === "redwhite") {
      // Mogra (white jasmine) + red/crimson rosebud South Indian toran strand
      const accentOuter = style === "redwhite" ? "#d62839" : "#d96b86";
      const accentInner = style === "redwhite" ? "#ff7582" : "#f7c4d1";
      for (let i = 0; i < flowers; i++) {
        const cy = 14 + i * spacing;
        const isAccent = style === "redwhite" ? i % 2 === 0 : i % 3 === 2;
        nodes += isAccent
          ? `<g transform="translate(20 ${cy})">
              <circle r="9.4" fill="${accentOuter}"/>
              <circle r="5.6" fill="${accentInner}"/>
              <circle r="2.1" fill="#ebd08d"/>
            </g>`
          : `<g transform="translate(20 ${cy})">
              <circle r="8.6" fill="#ffffff" stroke="#e4d6bd" stroke-width="0.8"/>
              <circle cx="-3" cy="-2" r="3.6" fill="#ffffff"/>
              <circle cx="3" cy="-2" r="3.6" fill="#ffffff"/>
              <circle cx="0" cy="3" r="3.6" fill="#fffdf7"/>
              <circle r="1.9" fill="#d4b16a"/>
            </g>`;
      }
      // Small brass temple bell tip
      const tipY = height - 18;
      nodes += `
        <path d="M13 ${tipY + 12} Q20 ${tipY - 2} 27 ${tipY + 12} Z" fill="#c99e48"/>
        <circle cx="20" cy="${tipY + 14}" r="2.2" fill="#9c7434"/>`;
    } else {
      for (let i = 0; i < flowers; i++) {
        const cy = 14 + i * spacing;
        const isWarm = i % 2 === 0;
        const c2 = isWarm ? "#f08a18" : "#d96a0b";
        nodes += `
          <g transform="translate(20 ${cy})">
            <circle r="10.2" fill="${c2}"/>
            <circle r="8.6" fill="url(#${id}-g${i % 2})"/>
            <circle r="5.2" fill="#ffe17d" opacity="0.65"/>
            <circle r="2.2" fill="#c75405"/>
          </g>`;
      }
      const tipY = height - 16;
      nodes += `
        <path d="M20 ${tipY} C14 ${tipY + 7}, 15 ${tipY + 13}, 20 ${tipY + 16} C25 ${tipY + 13}, 26 ${tipY + 7}, 20 ${tipY} Z" fill="#1e5744"/>
        <circle cx="20" cy="${tipY}" r="2.6" fill="#d94e34"/>`;
    }

    return `
      <svg viewBox="0 0 40 ${height}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="${id}-g0" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffe785"/>
            <stop offset="65%" stop-color="#f5a21d"/>
            <stop offset="100%" stop-color="#cf6208"/>
          </radialGradient>
          <radialGradient id="${id}-g1" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffd56b"/>
            <stop offset="65%" stop-color="#ec8314"/>
            <stop offset="100%" stop-color="#bd4f06"/>
          </radialGradient>
        </defs>
        ${nodes}
      </svg>`;
  }

  function createGaneshMedallionSVG(tone = "gold") {
    const stroke = tone === "foil" ? "#f2d694" : "#c99e48";
    const accent = tone === "foil" ? "#d4aa5a" : "#9c7434";
    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="50" cy="50" r="45" fill="none" stroke="${stroke}" stroke-width="1.6"/>
        <circle cx="50" cy="50" r="39" fill="none" stroke="${accent}" stroke-width="0.9" stroke-dasharray="2.5 2"/>
        <path d="M41 31 L50 18 L59 31 Z" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M44 26 L56 26" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
        <circle cx="50" cy="15" r="2" fill="${stroke}"/>
        <path d="M36 37 C23 35, 21 52, 33 55" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M64 37 C77 35, 79 52, 67 55" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M37 36 C38 29, 62 29, 63 36 C65 44, 62 52, 55 56 C52 58, 52 65, 58 67 C63 68, 66 64, 64 60" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>
        <path d="M48 33 L50 38 L52 33" fill="none" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="44" cy="43" r="1.4" fill="${stroke}"/>
        <circle cx="56" cy="43" r="1.4" fill="${stroke}"/>
        <path d="M36 58 C32 69, 39 78, 50 78 C61 78, 68 69, 64 58" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M31 80 Q50 86 69 80" fill="none" stroke="${accent}" stroke-width="1.6" stroke-linecap="round"/>
      </svg>`;
  }

  function createTempleBellsSVG() {
    return `
      <svg viewBox="0 0 220 44" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M10 4 Q110 34 210 4" fill="none" stroke="#c99e48" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.75"/>
        <!-- Left Bell -->
        <g transform="translate(46 14)">
          <line x1="0" y1="-2" x2="0" y2="7" stroke="#9c7434" stroke-width="1.2"/>
          <path d="M-7 17 Q0 5 7 17 Z" fill="#c99e48"/>
          <circle cx="0" cy="19" r="2" fill="#9c7434"/>
        </g>
        <!-- Center Lotus -->
        <g transform="translate(110 21)">
          <path d="M0 10 C-6 3, -5 -6, 0 -10 C5 -6, 6 3, 0 10 Z" fill="#e07a99"/>
          <path d="M0 10 C-10 6, -12 -1, -7 -5 C-3 -2, -1 4, 0 10 Z" fill="#f5c7d4"/>
          <path d="M0 10 C10 6, 12 -1, 7 -5 C3 -2, 1 4, 0 10 Z" fill="#f5c7d4"/>
        </g>
        <!-- Right Bell -->
        <g transform="translate(174 14)">
          <line x1="0" y1="-2" x2="0" y2="7" stroke="#9c7434" stroke-width="1.2"/>
          <path d="M-7 17 Q0 5 7 17 Z" fill="#c99e48"/>
          <circle cx="0" cy="19" r="2" fill="#9c7434"/>
        </g>
      </svg>`;
  }

  function createEventIconSVG(type) {
    const icons = {
      flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c.5 4-3 6-3 10a3 3 0 0 0 6 0c0-1.8-.8-3.3-1.5-4.5C16.2 9 18 11.7 18 14.5A6 6 0 0 1 6 14.5C6 10 9.5 6.5 12 2Z"/></svg>`,
      kalash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 9h8l-1 3a5 5 0 1 1-6 0L8 9Z"/><path d="M12 3v3M9 6l3 3 3-3"/><path d="M8 21h8"/></svg>`,
      lotus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4c2.5 3.5 2.5 8 0 12-2.5-4-2.5-8.5 0-12Z"/><path d="M5 10c3 1 5 4 7 7-4 0-6.5-2.5-7-7Z"/><path d="M19 10c-3 1-5 4-7 7 4 0 6.5-2.5 7-7Z"/><path d="M7 20h10"/></svg>`,
      leaf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
      sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
      music: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    };
    return icons[type] || icons.flame;
  }

  function createBlossomSVG(variant = "white") {
    const p = ROSE_PALETTES[variant] || ROSE_PALETTES.white;
    const id = `bl${++uidCounter}`;
    let petals = "";
    for (let i = 0; i < 6; i++) {
      const ang = i * 60;
      petals += `<path d="M50 50 C36 28, 38 10, 50 6 C62 10, 64 28, 50 50 Z" fill="url(#${id}-p)" transform="rotate(${ang} 50 50)" stroke="rgba(201,158,72,0.22)" stroke-width="0.6"/>`;
    }
    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="${id}-p" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stop-color="${p.highlight}"/>
            <stop offset="65%" stop-color="${p.outer}"/>
            <stop offset="100%" stop-color="${p.mid}"/>
          </radialGradient>
          <filter id="${id}-sh" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#142b23" flood-opacity="0.18"/>
          </filter>
        </defs>
        <g filter="url(#${id}-sh)">
          <path d="M50 50 C25 32, 12 18, 10 10 C22 12, 36 24, 50 45 Z" fill="#21523f"/>
          <path d="M50 50 C75 32, 88 18, 90 10 C78 12, 64 24, 50 45 Z" fill="#2d6a52"/>
          <path d="M50 50 C25 68, 12 82, 10 90 C22 88, 36 76, 50 55 Z" fill="#1b4635"/>
          <path d="M50 50 C75 68, 88 82, 90 90 C78 88, 64 76, 50 55 Z" fill="#29634c"/>
          ${petals}
          <circle cx="50" cy="50" r="7" fill="${p.core}"/>
          <circle cx="50" cy="50" r="3" fill="#ebd08d"/>
        </g>
      </svg>`;
  }

  return {
    createPaperRoseSVG,
    createLotusSVG,
    createBlossomSVG,
    createMarigoldStrandSVG,
    createGaneshMedallionSVG,
    createTempleBellsSVG,
    createEventIconSVG,
  };
})();
