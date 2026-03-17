import type { PreScanResult } from './types';

// Known fast mana pieces (lowercase)
const FAST_MANA = new Set([
  'mana crypt', 'sol ring', 'mana vault', 'chrome mox', 'mox diamond',
  'jeweled lotus', 'lotus petal', 'mox opal', 'elvish mystic', 'llanowar elves',
  'birds of paradise', 'fyndhorn elves', 'arbor elf', 'boreal druid',
  'dark ritual', 'cabal ritual', 'pyretic ritual', 'desperate ritual',
  'rite of flame', 'simian spirit guide', 'ancient tomb', 'city of traitors',
  'grim monolith', 'basalt monolith', 'worn powerstone',
]);

// Known staples
const STAPLES = new Set([
  'rhystic study', 'smothering tithe', 'cyclonic rift', 'dockside extortionist',
  'thassa\'s oracle', 'demonic consultation', 'demonic tutor', 'vampiric tutor',
  'imperial seal', 'ad nauseam', 'necropotence', 'mystic remora', 'sylvan library',
  'esper sentinel', 'fierce guardianship', 'deflecting swat', 'deadly rollick',
  'flawless maneuver', 'intuition', 'lim-dul\'s vault', 'scheming symmetry',
  'underworld breach', 'thoracle', 'food chain', 'isochron scepter',
  'dramatic reversal', 'timetwister', 'wheel of fortune', 'windfall',
]);

// Known tutors
const TUTORS = new Set([
  'demonic tutor', 'vampiric tutor', 'imperial seal', 'diabolic tutor',
  'enlightened tutor', 'mystical tutor', 'worldly tutor', 'natural order',
  'summoner\'s pact', 'tinker', 'lim-dul\'s vault', 'scheming symmetry',
  'recruiter of the guard', 'fauna shaman', 'survival of the fittest',
  'pattern of rebirth', 'birthing pod', 'chord of calling', 'finale of devastation',
  'tooth and nail', 'buried alive', 'entomb', 'intuition',
]);

// Rough CMC extraction from card name lines like "1 Forest" or "2 Lightning Bolt"
// We don't have a real DB, so we skip CMC estimation (Claude handles it)
export function parseDecklist(raw: string): PreScanResult {
  const lines = raw
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  let commander: string | null = null;
  let inCommanderSection = false;

  let totalCards = 0;
  let landCount = 0;
  let creatureCount = 0;
  let instantCount = 0;
  let sorceryCount = 0;
  let artifactCount = 0;
  let enchantmentCount = 0;
  let planeswalkerCount = 0;

  const suspectedFastMana: string[] = [];
  const suspectedStaples: string[] = [];
  const suspectedTutors: string[] = [];

  // Section headers we recognise
  const COMMANDER_HEADERS = /^\/\/\s*(commander|generals?)/i;
  const SECTION_HEADERS = /^\/\//i;
  const LAND_SECTION = /^\/\/\s*lands?/i;
  const CREATURE_SECTION = /^\/\/\s*creatures?/i;
  const INSTANT_SECTION = /^\/\/\s*instants?/i;
  const SORCERY_SECTION = /^\/\/\s*sorceri(es|y)/i;
  const ARTIFACT_SECTION = /^\/\/\s*artifacts?/i;
  const ENCHANTMENT_SECTION = /^\/\/\s*enchantments?/i;
  const PLANESWALKER_SECTION = /^\/\/\s*planeswalkers?/i;

  // Known land keywords (rough detection by card name patterns)
  const LAND_KEYWORDS = /\b(forest|island|mountain|plains|swamp|wastes|tower|mine|powerplant|land)\b/i;
  const BASIC_LANDS = /^(forest|island|mountain|plains|swamp|wastes|snow-covered)/i;

  let currentSection = 'main';

  for (const line of lines) {
    // Section header
    if (SECTION_HEADERS.test(line)) {
      if (COMMANDER_HEADERS.test(line)) {
        inCommanderSection = true;
        currentSection = 'commander';
      } else if (LAND_SECTION.test(line)) {
        inCommanderSection = false;
        currentSection = 'land';
      } else if (CREATURE_SECTION.test(line)) {
        inCommanderSection = false;
        currentSection = 'creature';
      } else if (INSTANT_SECTION.test(line)) {
        inCommanderSection = false;
        currentSection = 'instant';
      } else if (SORCERY_SECTION.test(line)) {
        inCommanderSection = false;
        currentSection = 'sorcery';
      } else if (ARTIFACT_SECTION.test(line)) {
        inCommanderSection = false;
        currentSection = 'artifact';
      } else if (ENCHANTMENT_SECTION.test(line)) {
        inCommanderSection = false;
        currentSection = 'enchantment';
      } else if (PLANESWALKER_SECTION.test(line)) {
        inCommanderSection = false;
        currentSection = 'planeswalker';
      } else {
        inCommanderSection = false;
        currentSection = 'main';
      }
      continue;
    }

    // Card line: "1 Card Name" or "4 Card Name"
    const match = line.match(/^(\d+)\s+(.+)$/);
    if (!match) continue;

    const qty = parseInt(match[1], 10);
    const name = match[2].trim();
    // Remove set/collector annotations like "(DMC) 123" or "*F*"
    const cleanName = name.replace(/\s*\([A-Z0-9]{2,6}\)\s*\d*/g, '').replace(/\s*\*[A-Z]\*/g, '').trim();
    const nameLower = cleanName.toLowerCase();

    totalCards += qty;

    // Commander identification: // Commander section, or first 1-of legendary creature heuristic
    if (inCommanderSection && !commander) {
      commander = cleanName;
    }

    // Fast mana / staple / tutor detection
    if (FAST_MANA.has(nameLower) && !suspectedFastMana.includes(cleanName)) {
      suspectedFastMana.push(cleanName);
    }
    if (STAPLES.has(nameLower) && !suspectedStaples.includes(cleanName)) {
      suspectedStaples.push(cleanName);
    }
    if (TUTORS.has(nameLower) && !suspectedTutors.includes(cleanName)) {
      suspectedTutors.push(cleanName);
    }

    // Type counting by section or name pattern
    if (currentSection === 'land' || BASIC_LANDS.test(cleanName)) {
      landCount += qty;
    } else if (currentSection === 'creature') {
      creatureCount += qty;
    } else if (currentSection === 'instant') {
      instantCount += qty;
    } else if (currentSection === 'sorcery') {
      sorceryCount += qty;
    } else if (currentSection === 'artifact') {
      artifactCount += qty;
    } else if (currentSection === 'enchantment') {
      enchantmentCount += qty;
    } else if (currentSection === 'planeswalker') {
      planeswalkerCount += qty;
    } else {
      // Untagged section — rough guessing by name patterns
      if (BASIC_LANDS.test(cleanName) || LAND_KEYWORDS.test(cleanName)) {
        landCount += qty;
      }
    }
  }

  // If no // Commander section, try to detect commander as the first 1-of card
  // that looks like a legendary creature (heuristic: title case, not a land)
  if (!commander) {
    for (const line of lines) {
      if (SECTION_HEADERS.test(line)) continue;
      const match = line.match(/^1\s+(.+)$/);
      if (match) {
        const name = match[1].replace(/\s*\([A-Z0-9]{2,6}\)\s*\d*/g, '').trim();
        // Skip obvious non-commanders
        if (!BASIC_LANDS.test(name) && name.split(' ').length >= 2) {
          commander = name;
          break;
        }
      }
    }
  }

  return {
    totalCards,
    commander,
    landCount,
    creatureCount,
    instantCount,
    sorceryCount,
    artifactCount,
    enchantmentCount,
    planeswalkerCount,
    avgCmcEstimate: null, // left to Claude
    suspectedFastMana,
    suspectedStaples,
    suspectedTutors,
  };
}

export function formatPreScanForPrompt(scan: PreScanResult): string {
  const lines: string[] = [
    `=== CLIENT PRE-SCAN SIGNALS ===`,
    `Total cards: ${scan.totalCards}`,
    `Detected commander: ${scan.commander ?? 'unknown'}`,
    `Land count: ${scan.landCount}`,
    `Creature count: ${scan.creatureCount}`,
    `Instant count: ${scan.instantCount}`,
    `Sorcery count: ${scan.sorceryCount}`,
    `Artifact count: ${scan.artifactCount}`,
    `Enchantment count: ${scan.enchantmentCount}`,
    `Planeswalker count: ${scan.planeswalkerCount}`,
  ];
  if (scan.suspectedFastMana.length > 0) {
    lines.push(`Suspected fast mana: ${scan.suspectedFastMana.join(', ')}`);
  }
  if (scan.suspectedStaples.length > 0) {
    lines.push(`Suspected staples: ${scan.suspectedStaples.join(', ')}`);
  }
  if (scan.suspectedTutors.length > 0) {
    lines.push(`Suspected tutors: ${scan.suspectedTutors.join(', ')}`);
  }
  lines.push(`=== END PRE-SCAN ===`);
  return lines.join('\n');
}
