# EDH Deck Analyzer

A Commander/EDH deck power level analyzer powered by the Anthropic Claude API.

Paste any decklist in MTGO/Moxfield format and get a detailed report across three scored dimensions:

- **Power Level (0–100)** — mana base, fast mana, commander quality, combo potential, interaction, card quality, and consistency
- **Difficulty to Play (0–100)** — how hard this deck is to pilot optimally
- **Bookkeeping / Tedium (0–100)** — how much overhead this deck creates at the table

A **Configure Weights** page lets you dial up or down the emphasis on each scoring factor before analysis.

## Setup

### 1. Clone and install

```bash
git clone https://github.com/gchen1308/Melvin.git
cd Melvin
npm install
```

### 2. Add your Anthropic API key

```bash
cp .env.example .env
```

Open `.env` and replace the placeholder with your key:

```
VITE_ANTHROPIC_API_KEY=sk-ant-your-key-here
```

Get a key at [console.anthropic.com](https://console.anthropic.com/).

> **Note:** The app calls the Anthropic API directly from the browser. Your API key is never sent anywhere except to `api.anthropic.com`.

### 3. Run

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Usage

1. Paste a decklist in MTGO/Moxfield format (e.g. `1 Rhystic Study`)
2. Identify the commander with a `// Commander` section header, or let the app infer it
3. Click **Analyze Deck**
4. Explore the Power, Difficulty, and Bookkeeping sections in the results
5. Optionally go to **Configure Weights** to adjust how each factor is weighted, then re-analyze

## Decklist Format

```
// Commander
1 Atraxa, Praetors' Voice

// Creatures
1 Eternal Witness
1 Deepglow Skate

// Instants
1 Cyclonic Rift
1 Counterspell

// Lands
1 Command Tower
1 Breeding Pool
10 Forest
```

Section headers (`// Creatures`, `// Instants`, etc.) are optional but improve the client-side pre-scan.

## Tech Stack

- Vite + React + TypeScript
- No external UI libraries
- Anthropic `claude-sonnet-4-5` model
- Weights persisted in `localStorage`
