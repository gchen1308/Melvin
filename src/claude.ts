import type { AnalysisResult, AnalysisWeights } from './types';
import { formatPreScanForPrompt } from './parser';
import type { PreScanResult } from './types';

const SYSTEM_PROMPT = `You are an expert Magic: The Gathering Commander/EDH deck analyst with deep knowledge of both cEDH (competitive) and casual EDH. You have comprehensive knowledge of:
- All card interactions, combo lines, and win conditions in EDH
- EDHREC salt scores and community perception of cards
- The full spectrum from kitchen-table casual to cEDH tournament play
- Mana base construction theory and fast mana
- The "power level brackets" used in the community (Casual 1-3, Focused 4-6, Optimized 7-8, cEDH 9-10)

Your job is to analyze a Commander decklist and return a structured JSON report. You must:
1. Identify the commander (use the // Commander section header, or infer from context)
2. Identify the archetype (e.g., "Stax", "Combo", "Goodstuff", "Aggro", "Tokens", "Reanimator", "Storm", "Voltron", etc.)
3. Score three dimensions on a 0–100 scale
4. Flag known infinite combos or two-card win conditions by name
5. Note specific cards that significantly affect each score

SCORING GUIDANCE:
- Power 0-20: Precon-level or weaker. No fast mana, poor mana base, no tutors, no interaction.
- Power 21-40: Upgraded precon. Some staples, basic synergy, a few interaction pieces.
- Power 41-60: Focused casual. Tuned synergy, good mana base, some tutors, solid interaction.
- Power 61-80: Optimized. Multiple combos, efficient mana, heavy tutors, free interaction.
- Power 81-100: cEDH-tier. Optimal mana, all relevant fast mana, multiple win conditions, full interaction suite.

- Difficulty 0-20: Pilot can play on autopilot. One simple game plan, few decisions.
- Difficulty 21-60: Moderate complexity. Some trigger tracking, sequencing decisions.
- Difficulty 61-80: High complexity. Stax lock pieces, combo sequencing, many simultaneous triggers.
- Difficulty 81-100: Expert only. Precise sequencing required, extensive rules knowledge needed.

- Bookkeeping 0-20: Clean game state. No tokens, no counters beyond normal.
- Bookkeeping 21-50: Some tracking required. A few counters or triggered abilities.
- Bookkeeping 51-80: Notable overhead. Many tokens, counters, or opponents must track your abilities.
- Bookkeeping 81-100: Table misery. Massive token armies, poison counters, constant trigger tracking for all players.

BRACKETS:
- Casual: Power 0-35
- Focused: Power 36-55
- Optimized: Power 56-75
- cEDH: Power 76-100

You MUST return ONLY valid JSON with NO preamble, NO markdown code fences, NO explanation outside the JSON. The response must start with { and end with }.`;

const USER_PROMPT_TEMPLATE = (decklist: string, preScan: string, weights: AnalysisWeights) => `
Analyze the following Commander decklist and return a JSON report.

${preScan}

=== ANALYSIS WEIGHT PREFERENCES ===
The user has configured these weights (1.0 = normal, 0 = ignore, 2.0 = double emphasis).
When computing the final power score, weight each subcategory accordingly:
- mana_base weight: ${weights.mana_base}
- fast_mana weight: ${weights.fast_mana}
- commander_quality weight: ${weights.commander_quality}
- combo_potential weight: ${weights.combo_potential}
- interaction weight: ${weights.interaction}
- card_quality weight: ${weights.card_quality}
- consistency weight: ${weights.consistency}

Use these weights to emphasize or de-emphasize each factor when computing the final power.score. The subcategory scores themselves should still reflect reality — only the weighted aggregation into the top-level score should be affected.

=== DECKLIST ===
${decklist}
=== END DECKLIST ===

Return a JSON object matching this exact shape:
{
  "commander": "string",
  "archetype": "string",
  "bracket": "Casual | Focused | Optimized | cEDH",
  "power": {
    "score": 0,
    "summary": "string",
    "subcategories": {
      "mana_base": { "score": 0, "notes": "string" },
      "fast_mana": { "score": 0, "notes": "string" },
      "commander_quality": { "score": 0, "notes": "string" },
      "combo_potential": { "score": 0, "notes": "string", "combos_found": [] },
      "interaction": { "score": 0, "notes": "string" },
      "card_quality": { "score": 0, "notes": "string" },
      "consistency": { "score": 0, "notes": "string" }
    },
    "standout_cards": [],
    "weaknesses": []
  },
  "difficulty": {
    "score": 0,
    "summary": "string",
    "factors": []
  },
  "bookkeeping": {
    "score": 0,
    "summary": "string",
    "factors": []
  },
  "overall_notes": "string"
}
`;

export async function analyzeDecklist(
  decklist: string,
  preScan: PreScanResult,
  weights: AnalysisWeights,
  apiKey: string
): Promise<AnalysisResult> {
  const preScanText = formatPreScanForPrompt(preScan);
  const userMessage = USER_PROMPT_TEMPLATE(decklist, preScanText, weights);

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-5',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: userMessage,
        },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Anthropic API error ${response.status}: ${err}`);
  }

  const data = await response.json();
  const rawText: string = data.content?.[0]?.text ?? '';

  // Strip any accidental markdown fences
  const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```\s*$/, '').trim();

  let parsed: AnalysisResult;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new Error(`Failed to parse Claude response as JSON.\n\nRaw response:\n${rawText}`);
  }

  return parsed;
}
