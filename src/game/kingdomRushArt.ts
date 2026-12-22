/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Ironhide Game Studio (Kingdom Rush / Iron Marines) Style Vector Artwork Generator.
 * Features bold dark ink outlines (#140f0b), chunky heroic proportions, vibrant cel-shaded
 * gradients, and distinct silhouettes for every faction and each of the 5 StarCraft cards per race.
 */

import { FactionId, FunctionalRoleId } from './types';

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

// ============================================================================
// 1. FACTION COMMANDER PORTRAITS (KINGDOM RUSH / IRON MARINES HERO PORTRAIT STYLE)
// ============================================================================

export const KR_FACTION_PORTRAITS: Record<FactionId, string> = {
  martians: svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
      <defs>
        <radialGradient id="bgM" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="60%" stop-color="#0369a1"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </radialGradient>
        <linearGradient id="armorM" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#60a5fa"/>
          <stop offset="55%" stop-color="#2563eb"/>
          <stop offset="100%" stop-color="#1e3a8a"/>
        </linearGradient>
      </defs>
      <rect width="240" height="240" rx="28" fill="url(#bgM)"/>
      <!-- Sunburst comic rays -->
      <g opacity="0.18" fill="#bae6fd">
        <polygon points="120,120 0,20 40,0"/>
        <polygon points="120,120 100,0 140,0"/>
        <polygon points="120,120 200,0 240,20"/>
        <polygon points="120,120 240,90 240,140"/>
        <polygon points="120,120 0,90 0,140"/>
      </g>
      <!-- Chunky Terran Marine Pauldrons -->
      <path d="M18,235 C18,150 55,125 120,125 C185,125 222,150 222,235 Z" fill="url(#armorM)" stroke="#140f0b" stroke-width="9" stroke-linejoin="round"/>
      <path d="M30,195 Q60,145 95,155" fill="none" stroke="#93c5fd" stroke-width="6" stroke-linecap="round"/>
      <path d="M210,195 Q180,145 145,155" fill="none" stroke="#93c5fd" stroke-width="6" stroke-linecap="round"/>
      <!-- Chest hazard stripe & star -->
      <rect x="82" y="168" width="76" height="44" rx="10" fill="#1e293b" stroke="#140f0b" stroke-width="7"/>
      <circle cx="120" cy="190" r="12" fill="#f59e0b" stroke="#140f0b" stroke-width="5"/>
      <!-- Chunky Helmet Dome -->
      <path d="M58,132 C54,68 82,42 120,42 C158,42 186,68 182,132 C178,158 152,172 120,172 C88,172 62,158 58,132 Z" fill="url(#armorM)" stroke="#140f0b" stroke-width="9" stroke-linejoin="round"/>
      <!-- Helmet top ridge -->
      <rect x="104" y="34" width="32" height="26" rx="8" fill="#f59e0b" stroke="#140f0b" stroke-width="7"/>
      <!-- Glowing T-Visor / Goggles -->
      <rect x="72" y="82" width="96" height="42" rx="16" fill="#0f172a" stroke="#140f0b" stroke-width="8"/>
      <rect x="78" y="88" width="84" height="30" rx="12" fill="#38bdf8"/>
      <path d="M84,94 L132,94 L118,112 L84,112 Z" fill="#e0f2fe" opacity="0.85"/>
      <!-- Heroic Jaw & Cigar -->
      <path d="M74,126 Q120,142 166,126 L158,162 Q120,176 82,162 Z" fill="#fca5a5" stroke="#140f0b" stroke-width="8" stroke-linejoin="round"/>
      <path d="M98,144 Q120,138 142,146" fill="none" stroke="#140f0b" stroke-width="6" stroke-linecap="round"/>
      <!-- Cigar with glowing ember -->
      <g transform="rotate(-12 148 146)">
        <rect x="130" y="139" width="38" height="12" rx="4" fill="#92400e" stroke="#140f0b" stroke-width="5"/>
        <circle cx="168" cy="145" r="6" fill="#f97316" stroke="#140f0b" stroke-width="4"/>
      </g>
    </svg>
  `),

  gonn: svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
      <defs>
        <radialGradient id="bgG" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stop-color="#a3e635"/>
          <stop offset="55%" stop-color="#4d7c0f"/>
          <stop offset="100%" stop-color="#1a2e05"/>
        </radialGradient>
        <linearGradient id="chitinG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#a855f7"/>
          <stop offset="60%" stop-color="#6b21a8"/>
          <stop offset="100%" stop-color="#3b0764"/>
        </linearGradient>
      </defs>
      <rect width="240" height="240" rx="28" fill="url(#bgG)"/>
      <!-- Bio spores in background -->
      <circle cx="42" cy="52" r="14" fill="#bef264" opacity="0.35"/>
      <circle cx="198" cy="64" r="18" fill="#bef264" opacity="0.3"/>
      <circle cx="36" cy="170" r="10" fill="#bef264" opacity="0.35"/>
      <!-- Scythe Claws left & right -->
      <path d="M18,220 Q8,135 54,96 Q44,150 62,220 Z" fill="#fef08a" stroke="#140f0b" stroke-width="8" stroke-linejoin="round"/>
      <path d="M222,220 Q232,135 186,96 Q196,150 178,220 Z" fill="#fef08a" stroke="#140f0b" stroke-width="8" stroke-linejoin="round"/>
      <!-- Zerg Carapace Crest -->
      <path d="M38,118 L65,36 L120,54 L175,36 L202,118 L176,198 L64,198 Z" fill="url(#chitinG)" stroke="#140f0b" stroke-width="9" stroke-linejoin="round"/>
      <!-- Chitin highlight plates -->
      <path d="M74,62 L120,76 L166,62" fill="none" stroke="#d8b4fe" stroke-width="6" stroke-linecap="round"/>
      <path d="M68,90 L120,104 L172,90" fill="none" stroke="#d8b4fe" stroke-width="6" stroke-linecap="round"/>
      <!-- 4 Glowing Acid-Green Eyes -->
      <ellipse cx="88" cy="126" rx="18" ry="13" transform="rotate(14 88 126)" fill="#a3e635" stroke="#140f0b" stroke-width="7"/>
      <ellipse cx="152" cy="126" rx="18" ry="13" transform="rotate(-14 152 126)" fill="#a3e635" stroke="#140f0b" stroke-width="7"/>
      <circle cx="84" cy="123" r="5" fill="#ffffff"/>
      <circle cx="148" cy="123" r="5" fill="#ffffff"/>
      <!-- Fierce Cartoon Mandibles & Fangs -->
      <path d="M76,162 L94,196 L108,168 L120,192 L132,168 L146,196 L164,162 Z" fill="#fef9c3" stroke="#140f0b" stroke-width="7" stroke-linejoin="round"/>
      <path d="M50,152 Q36,192 82,216 L90,186 Q68,176 68,152 Z" fill="#c084fc" stroke="#140f0b" stroke-width="8" stroke-linejoin="round"/>
      <path d="M190,152 Q204,192 158,216 L150,186 Q172,176 172,152 Z" fill="#c084fc" stroke="#140f0b" stroke-width="8" stroke-linejoin="round"/>
    </svg>
  `),

  qentauri: svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
      <defs>
        <radialGradient id="bgQ" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stop-color="#22d3ee"/>
          <stop offset="55%" stop-color="#0e7490"/>
          <stop offset="100%" stop-color="#083344"/>
        </radialGradient>
        <linearGradient id="goldQ" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="50%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
      </defs>
      <rect width="240" height="240" rx="28" fill="url(#bgQ)"/>
      <!-- Psionic Halo Ring -->
      <circle cx="120" cy="115" r="86" fill="none" stroke="#67e8f9" stroke-width="6" stroke-dasharray="18 10" opacity="0.55"/>
      <!-- Golden Protoss Shoulder Pauldrons -->
      <path d="M16,232 C22,152 62,132 120,132 C178,132 218,152 224,232 Z" fill="url(#goldQ)" stroke="#140f0b" stroke-width="9" stroke-linejoin="round"/>
      <!-- Central Khaydarin Chest Gem -->
      <polygon points="120,152 146,184 120,216 94,184" fill="#22d3ee" stroke="#140f0b" stroke-width="7" stroke-linejoin="round"/>
      <polygon points="120,160 134,184 120,204 106,184" fill="#cffafe"/>
      <!-- Ornate Golden Crest Crown -->
      <path d="M48,112 L72,26 L120,56 L168,26 L192,112 L156,168 L84,168 Z" fill="url(#goldQ)" stroke="#140f0b" stroke-width="9" stroke-linejoin="round"/>
      <!-- Alien Templar Faceplate -->
      <path d="M74,88 C74,62 166,62 166,88 L152,158 C136,174 104,174 88,158 Z" fill="#475569" stroke="#140f0b" stroke-width="8" stroke-linejoin="round"/>
      <!-- Brow Khaydarin Crystal -->
      <polygon points="120,44 136,72 120,94 104,72" fill="#38bdf8" stroke="#140f0b" stroke-width="6" stroke-linejoin="round"/>
      <!-- Glowing Cyan Psionic Eyes -->
      <polygon points="82,112 112,120 106,136 78,128" fill="#67e8f9" stroke="#140f0b" stroke-width="6" stroke-linejoin="round"/>
      <polygon points="158,112 128,120 134,136 162,128" fill="#67e8f9" stroke="#140f0b" stroke-width="6" stroke-linejoin="round"/>
    </svg>
  `),
};

// ============================================================================
// 2. FACTION-SPECIFIC KINGDOM RUSH / IRON MARINES CARD ARTWORK (5 CARDS x 3 RACES)
// ============================================================================

export const KR_CARD_ARTWORK: Record<FactionId, Partial<Record<FunctionalRoleId, string>>> = {
  martians: {
    // 1. Centro de Mando -> VCE
    role_harvester_camp: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
        <rect width="220" height="220" fill="#1e3a8a"/>
        <circle cx="110" cy="110" r="92" fill="#38bdf8" opacity="0.22"/>
        <!-- Ground platform -->
        <ellipse cx="110" cy="166" rx="84" ry="28" fill="#475569" stroke="#140f0b" stroke-width="8"/>
        <!-- Chunky Command Center Dome & Steel Wings -->
        <rect x="38" y="96" width="144" height="66" rx="14" fill="#64748b" stroke="#140f0b" stroke-width="8"/>
        <path d="M54,98 C54,52 166,52 166,98 Z" fill="#3b82f6" stroke="#140f0b" stroke-width="8" stroke-linejoin="round"/>
        <rect x="92" y="34" width="36" height="24" rx="6" fill="#f59e0b" stroke="#140f0b" stroke-width="7"/>
        <!-- Hangar Bay Door with Golden Glow -->
        <rect x="78" y="116" width="64" height="46" rx="8" fill="#0f172a" stroke="#140f0b" stroke-width="7"/>
        <rect x="86" y="124" width="48" height="32" rx="4" fill="#fbbf24"/>
        <!-- Mineral Crystals beside base -->
        <polygon points="28,162 42,118 58,158" fill="#38bdf8" stroke="#140f0b" stroke-width="6" stroke-linejoin="round"/>
        <polygon points="168,158 184,114 198,162" fill="#38bdf8" stroke="#140f0b" stroke-width="6" stroke-linejoin="round"/>
      </svg>
    `),
    // 2. Barracones -> Marine
    role_melee_spawner: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
        <rect width="220" height="220" fill="#172554"/>
        <ellipse cx="110" cy="170" rx="84" ry="26" fill="#334155" stroke="#140f0b" stroke-width="8"/>
        <!-- Chunky Terran Barracks -->
        <path d="M36,162 L46,74 L174,74 L184,162 Z" fill="#2563eb" stroke="#140f0b" stroke-width="8" stroke-linejoin="round"/>
        <rect x="30" y="58" width="160" height="26" rx="8" fill="#60a5fa" stroke="#140f0b" stroke-width="8"/>
        <!-- Yellow Hazard Stripes Banner -->
        <rect x="64" y="88" width="92" height="20" rx="5" fill="#f59e0b" stroke="#140f0b" stroke-width="6"/>
        <!-- Steel Blast Gate -->
        <path d="M74,162 L80,114 L140,114 L146,162 Z" fill="#1e293b" stroke="#140f0b" stroke-width="7" stroke-linejoin="round"/>
        <!-- Gauss Rifle Icon -->
        <circle cx="110" cy="138" r="14" fill="#38bdf8" stroke="#140f0b" stroke-width="5"/>
      </svg>
    `),
    // 3. Fábrica -> Goliat
    role_ranged_spawner: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
        <rect width="220" height="220" fill="#1e293b"/>
        <ellipse cx="110" cy="172" rx="86" ry="26" fill="#475569" stroke="#140f0b" stroke-width="8"/>
        <!-- Twin Smokestacks -->
        <rect x="44" y="36" width="30" height="68" rx="6" fill="#64748b" stroke="#140f0b" stroke-width="7"/>
        <rect x="146" y="36" width="30" height="68" rx="6" fill="#64748b" stroke="#140f0b" stroke-width="7"/>
        <circle cx="59" cy="26" r="12" fill="#f97316" opacity="0.85"/>
        <circle cx="161" cy="26" r="12" fill="#f97316" opacity="0.85"/>
        <!-- Heavy Mech Factory Hull -->
        <rect x="34" y="84" width="152" height="82" rx="14" fill="#f59e0b" stroke="#140f0b" stroke-width="8"/>
        <rect x="46" y="96" width="128" height="32" rx="8" fill="#1d4ed8" stroke="#140f0b" stroke-width="7"/>
        <!-- Mech Bay Door -->
        <rect x="74" y="122" width="72" height="44" rx="6" fill="#0f172a" stroke="#140f0b" stroke-width="7"/>
        <circle cx="96" cy="144" r="7" fill="#38bdf8"/>
        <circle cx="124" cy="144" r="7" fill="#38bdf8"/>
      </svg>
    `),
    // 4. Búnker (Torre Tierra y Aire)
    role_defense_turret: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
        <rect width="220" height="220" fill="#0f172a"/>
        <ellipse cx="110" cy="168" rx="80" ry="26" fill="#334155" stroke="#140f0b" stroke-width="8"/>
        <!-- Rounded Steel Bunker -->
        <path d="M40,160 C40,94 180,94 180,160 Z" fill="#64748b" stroke="#140f0b" stroke-width="9" stroke-linejoin="round"/>
        <!-- Firing Slit with Muzzle Flash -->
        <rect x="64" y="118" width="92" height="22" rx="8" fill="#090d16" stroke="#140f0b" stroke-width="6"/>
        <circle cx="92" cy="129" r="6" fill="#fbbf24"/>
        <circle cx="128" cy="129" r="6" fill="#fbbf24"/>
        <!-- Top Anti-Air / Ground Twin Turret -->
        <rect x="82" y="68" width="56" height="36" rx="10" fill="#2563eb" stroke="#140f0b" stroke-width="8"/>
        <rect x="126" y="54" width="52" height="14" rx="5" transform="rotate(-18 126 54)" fill="#cbd5e1" stroke="#140f0b" stroke-width="6"/>
        <circle cx="176" cy="44" r="14" fill="#f97316" stroke="#140f0b" stroke-width="5"/>
      </svg>
    `),
    // 5. Cañón Yamato (Poder AoE)
    role_orbital_strike: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
        <rect width="220" height="220" fill="#451a03"/>
        <circle cx="110" cy="154" r="68" fill="#f97316" stroke="#140f0b" stroke-width="8"/>
        <circle cx="110" cy="154" r="44" fill="#fde047"/>
        <!-- Giant Yamato Plasma Beam from Orbit -->
        <polygon points="74,0 146,0 132,154 88,154" fill="#fb923c" stroke="#140f0b" stroke-width="8" stroke-linejoin="round"/>
        <polygon points="92,0 128,0 118,154 102,154" fill="#fef08a"/>
        <!-- Cartoon Shockwave Rocks -->
        <polygon points="28,136 52,118 46,148" fill="#78350f" stroke="#140f0b" stroke-width="6"/>
        <polygon points="192,136 168,118 174,148" fill="#78350f" stroke="#140f0b" stroke-width="6"/>
      </svg>
    `),
  },

  gonn: {
    // 1. Hatchery -> Zángano
    role_harvester_camp: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
        <rect width="220" height="220" fill="#2e1065"/>
        <!-- Organic Purple Creep Mat -->
        <ellipse cx="110" cy="166" rx="88" ry="30" fill="#7e22ce" stroke="#140f0b" stroke-width="8"/>
        <!-- Fleshy Hatchery Dome -->
        <path d="M42,160 C38,76 182,76 178,160 Z" fill="#9333ea" stroke="#140f0b" stroke-width="9" stroke-linejoin="round"/>
        <!-- Glowing Green Bio Sacs -->
        <circle cx="82" cy="116" r="18" fill="#a3e635" stroke="#140f0b" stroke-width="7"/>
        <circle cx="138" cy="116" r="18" fill="#a3e635" stroke="#140f0b" stroke-width="7"/>
        <circle cx="110" cy="86" r="20" fill="#bef264" stroke="#140f0b" stroke-width="7"/>
        <!-- Bone Spikes -->
        <path d="M32,146 Q18,98 52,82" fill="none" stroke="#fef08a" stroke-width="9" stroke-linecap="round"/>
        <path d="M188,146 Q202,98 168,82" fill="none" stroke="#fef08a" stroke-width="9" stroke-linecap="round"/>
      </svg>
    `),
    // 2. Estanque de generación -> Zergling
    role_melee_spawner: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
        <rect width="220" height="220" fill="#1a2e05"/>
        <!-- Chitin Crater Rim -->
        <ellipse cx="110" cy="134" rx="88" ry="52" fill="#7e22ce" stroke="#140f0b" stroke-width="9"/>
        <!-- Bubbling Acid Spawning Pool -->
        <ellipse cx="110" cy="134" rx="68" ry="36" fill="#84cc16" stroke="#140f0b" stroke-width="7"/>
        <circle cx="86" cy="128" r="14" fill="#d9f99d" stroke="#140f0b" stroke-width="5"/>
        <circle cx="134" cy="138" r="18" fill="#bef264" stroke="#140f0b" stroke-width="5"/>
        <circle cx="114" cy="116" r="10" fill="#ecfccb"/>
        <!-- Curved Bone Tusks around pool -->
        <path d="M36,112 L52,54 L72,102 Z" fill="#fef9c3" stroke="#140f0b" stroke-width="7" stroke-linejoin="round"/>
        <path d="M184,112 L168,54 L148,102 Z" fill="#fef9c3" stroke="#140f0b" stroke-width="7" stroke-linejoin="round"/>
      </svg>
    `),
    // 3. Cubil de hidraliscos -> Hidralisco
    role_ranged_spawner: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
        <rect width="220" height="220" fill="#3b0764"/>
        <ellipse cx="110" cy="170" rx="86" ry="26" fill="#581c87" stroke="#140f0b" stroke-width="8"/>
        <!-- Curved Hydralisk Den Ribcage Arch -->
        <path d="M36,164 C32,58 188,58 184,164 Z" fill="#a855f7" stroke="#140f0b" stroke-width="9" stroke-linejoin="round"/>
        <!-- Glowing Acid Cavern Mouth -->
        <path d="M68,164 C68,102 152,102 152,164 Z" fill="#140f0b"/>
        <circle cx="94" cy="136" r="8" fill="#a3e635"/>
        <circle cx="126" cy="136" r="8" fill="#a3e635"/>
        <!-- Dorsal Spines -->
        <polygon points="110,24 128,68 92,68" fill="#fef08a" stroke="#140f0b" stroke-width="7" stroke-linejoin="round"/>
        <polygon points="62,42 84,78 52,84" fill="#fef08a" stroke="#140f0b" stroke-width="7" stroke-linejoin="round"/>
        <polygon points="158,42 136,78 168,84" fill="#fef08a" stroke="#140f0b" stroke-width="7" stroke-linejoin="round"/>
      </svg>
    `),
    // 4. Colonia de Esporas (Torre Tierra y Aire)
    role_defense_turret: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
        <rect width="220" height="220" fill="#1e1b4b"/>
        <ellipse cx="110" cy="174" rx="76" ry="24" fill="#6b21a8" stroke="#140f0b" stroke-width="8"/>
        <!-- Bio-Stalk Trunk -->
        <path d="M74,172 Q84,110 78,76 L142,76 Q136,110 146,172 Z" fill="#9333ea" stroke="#140f0b" stroke-width="8" stroke-linejoin="round"/>
        <!-- Bulbous Spore Cannon Head -->
        <circle cx="110" cy="72" r="44" fill="#a855f7" stroke="#140f0b" stroke-width="9"/>
        <circle cx="110" cy="58" r="22" fill="#a3e635" stroke="#140f0b" stroke-width="7"/>
        <circle cx="102" cy="52" r="7" fill="#ffffff"/>
      </svg>
    `),
    // 5. Plaga de Esporas (Poder AoE)
    role_orbital_strike: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
        <rect width="220" height="220" fill="#14532d"/>
        <circle cx="110" cy="148" r="70" fill="#84cc16" stroke="#140f0b" stroke-width="8"/>
        <!-- Falling AcidPods -->
        <path d="M58,24 L42,96" stroke="#bef264" stroke-width="10" stroke-linecap="round"/>
        <circle cx="42" cy="96" r="16" fill="#a3e635" stroke="#140f0b" stroke-width="7"/>
        <path d="M126,18 L110,118" stroke="#bef264" stroke-width="12" stroke-linecap="round"/>
        <circle cx="110" cy="118" r="22" fill="#a3e635" stroke="#140f0b" stroke-width="7"/>
        <path d="M178,34 L162,104" stroke="#bef264" stroke-width="10" stroke-linecap="round"/>
        <circle cx="162" cy="104" r="16" fill="#a3e635" stroke="#140f0b" stroke-width="7"/>
      </svg>
    `),
  },

  qentauri: {
    // 1. Nexo -> Sonda
    role_harvester_camp: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
        <rect width="220" height="220" fill="#083344"/>
        <!-- Golden Pyramid Nexus Base -->
        <polygon points="110,38 194,168 26,168" fill="#f59e0b" stroke="#140f0b" stroke-width="9" stroke-linejoin="round"/>
        <polygon points="110,54 162,168 58,168" fill="#fbbf24" stroke="#140f0b" stroke-width="7" stroke-linejoin="round"/>
        <!-- Glowing Cyan Core Crystal -->
        <polygon points="110,74 140,124 110,158 80,124" fill="#22d3ee" stroke="#140f0b" stroke-width="7" stroke-linejoin="round"/>
        <polygon points="110,86 126,124 110,144 94,124" fill="#ecfeff"/>
      </svg>
    `),
    // 2. Acceso (Gateway) -> Zealot
    role_melee_spawner: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
        <rect width="220" height="220" fill="#0c4a6e"/>
        <ellipse cx="110" cy="172" rx="84" ry="24" fill="#d97706" stroke="#140f0b" stroke-width="8"/>
        <!-- Swirling Warp Portal Vortex -->
        <circle cx="110" cy="112" r="56" fill="#22d3ee" stroke="#140f0b" stroke-width="8"/>
        <circle cx="110" cy="112" r="34" fill="#cffafe"/>
        <!-- Twin Curved Golden Gateway Arches -->
        <path d="M42,168 C22,92 54,42 94,32 L82,66 C58,82 54,124 68,168 Z" fill="#fbbf24" stroke="#140f0b" stroke-width="8" stroke-linejoin="round"/>
        <path d="M178,168 C198,92 166,42 126,32 L138,66 C162,82 166,124 152,168 Z" fill="#fbbf24" stroke="#140f0b" stroke-width="8" stroke-linejoin="round"/>
      </svg>
    `),
    // 3. Núcleo cibernético -> Dragón
    role_ranged_spawner: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
        <rect width="220" height="220" fill="#1e1b4b"/>
        <ellipse cx="110" cy="172" rx="82" ry="24" fill="#b45309" stroke="#140f0b" stroke-width="8"/>
        <!-- Golden Cybernetics Ring Base -->
        <path d="M38,164 L56,88 L164,88 L182,164 Z" fill="#f59e0b" stroke="#140f0b" stroke-width="8" stroke-linejoin="round"/>
        <!-- Levitating Energy Sphere -->
        <circle cx="110" cy="84" r="46" fill="#06b6d4" stroke="#140f0b" stroke-width="9"/>
        <circle cx="110" cy="84" r="26" fill="#a5f3fc"/>
        <!-- Gold Stabilizer Claws -->
        <path d="M52,96 L74,52 L84,82 Z" fill="#fef08a" stroke="#140f0b" stroke-width="7" stroke-linejoin="round"/>
        <path d="M168,96 L146,52 L136,82 Z" fill="#fef08a" stroke="#140f0b" stroke-width="7" stroke-linejoin="round"/>
      </svg>
    `),
    // 4. Cañón de Fotones (Torre Tierra y Aire)
    role_defense_turret: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
        <rect width="220" height="220" fill="#0f172a"/>
        <!-- Golden Pedestal -->
        <ellipse cx="110" cy="170" rx="76" ry="26" fill="#f59e0b" stroke="#140f0b" stroke-width="8"/>
        <path d="M56,166 L72,116 L148,116 L164,166 Z" fill="#fbbf24" stroke="#140f0b" stroke-width="8" stroke-linejoin="round"/>
        <!-- 3 Floating Golden Prongs -->
        <polygon points="44,96 68,54 78,108" fill="#fef08a" stroke="#140f0b" stroke-width="7" stroke-linejoin="round"/>
        <polygon points="176,96 152,54 142,108" fill="#fef08a" stroke="#140f0b" stroke-width="7" stroke-linejoin="round"/>
        <!-- Floating Antimatter Photon Orb -->
        <circle cx="110" cy="68" r="34" fill="#22d3ee" stroke="#140f0b" stroke-width="8"/>
        <circle cx="100" cy="58" r="14" fill="#ffffff"/>
      </svg>
    `),
    // 5. Tormenta Psiónica (Poder AoE)
    role_orbital_strike: svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
        <rect width="220" height="220" fill="#083344"/>
        <circle cx="110" cy="118" r="78" fill="#06b6d4" stroke="#140f0b" stroke-width="8"/>
        <!-- Jagged Cartoon Psionic Lightning Bolts -->
        <polygon points="118,16 68,104 114,104 82,198 162,94 116,94" fill="#fef08a" stroke="#140f0b" stroke-width="8" stroke-linejoin="round"/>
        <polygon points="56,42 32,112 64,112 44,168" fill="none" stroke="#a5f3fc" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        <polygon points="168,42 192,112 160,112 180,168" fill="none" stroke="#a5f3fc" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `),
  },
};
