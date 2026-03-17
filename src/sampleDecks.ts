export interface SampleDeck {
  name: string;
  description: string;
  decklist: string;
}

// Atraxa Praetors' Voice precon (Commander 2016 / Atraxa)
export const ATRAXA_DECK: SampleDeck = {
  name: "Atraxa, Praetors' Voice",
  description: 'Superfriends/Proliferate precon — Focused-level',
  decklist: `// Commander
1 Atraxa, Praetors' Voice

// Planeswalkers
1 Ajani Steadfast
1 Ajani, Mentor of Heroes
1 Ashiok, Nightmare Weaver
1 Freyalise, Llanowar's Fury
1 Garruk, Apex Predator
1 Jace, Unraveler of Secrets
1 Karn Liberated
1 Kiora, Master of the Depths
1 Liliana, Death's Majesty
1 Nissa, Voice of Zendikar
1 Ob Nixilis Reignited
1 Tamiyo, Field Researcher
1 Teferi, Temporal Archmage
1 Venser, the Sojourner

// Creatures
1 Contagion Engine
1 Crystalline Crawler
1 Dark Impostor
1 Deepglow Skate
1 Dreampod Druid
1 Durable Handicraft
1 Eternal Witness
1 Forgotten Ancient
1 Ghave, Guru of Spores
1 Kalonian Hydra
1 Lighthouse Chronologist
1 Nissa, Voice of Zendikar
1 Orzhov Advokist
1 Reyhan, Last of the Abzan
1 Spike Weaver
1 Vorel of the Hull Clade
1 Viral Drake
1 Walker of the Grove

// Instants
1 Abzan Charm
1 Disallow
1 Fuel for the Cause
1 Grip of Phyrexia
1 Heroic Intervention
1 Inexorable Tide
1 Path to Exile
1 Putrefy
1 Swan Song

// Sorceries
1 Bred for the Hunt
1 Cultivate
1 Deadbridge Chant
1 Doubling Season
1 Explore
1 Kodama's Reach
1 Nature's Lore
1 Phyrexian Reclamation
1 Primevals' Glorious Rebirth
1 Spread the Sickness
1 Triumph of the Hordes
1 Wargate

// Artifacts
1 Astral Cornucopia
1 Everflowing Chalice
1 Fellwar Stone
1 Inexorable Tide
1 Mana Crypt
1 Sol Ring
1 Strionic Resonator
1 Thran Dynamo
1 Thought Vessel

// Enchantments
1 Cathars' Crusade
1 Corpsejack Menace
1 Death's Presence
1 Doubling Season
1 Mirari's Wake
1 Oath of Ajani
1 Oath of Gideon
1 Oath of Jace
1 Oath of Liliana
1 Oath of Nissa
1 Parallel Lives
1 Sphere of Safety

// Lands
1 Breeding Pool
1 Canopy Vista
1 Command Tower
1 Evolving Wilds
1 Exotic Orchard
1 Flooded Strand
1 Forbidden Orchard
1 Godless Shrine
1 Hallowed Fountain
1 Indatha Triome
1 Krosan Verge
1 Morphic Pool
1 Murmuring Bosk
1 Opulent Palace
1 Overgrown Tomb
1 Prairie Stream
1 Seaside Citadel
1 Sunken Hollow
1 Temple Garden
1 Watery Grave
7 Forest
3 Island
3 Plains
3 Swamp`,
};

// The Ur-Dragon precon (Commander 2017)
export const UR_DRAGON_DECK: SampleDeck = {
  name: 'The Ur-Dragon',
  description: 'Dragon Tribal precon — Casual/Focused-level',
  decklist: `// Commander
1 The Ur-Dragon

// Creatures
1 Atarka, World Render
1 Bladewing the Risen
1 Boneyard Scourge
1 Broodmother
1 Chromium
1 Crosis, the Purger
1 Darigaaz, the Igniter
1 Deathbringer Regent
1 Destructor Dragon
1 Dragon Broodmother
1 Dragon Mage
1 Dromoka, the Eternal
1 Fearsome Awakening
1 Firkraag, Cunning Instigator
1 Hellkite Tyrant
1 Intet, the Dreamer
1 Karrthus, Tyrant of Jund
1 Kolaghan, the Storm's Fury
1 Lathliss, Dragon Queen
1 Numot, the Devastator
1 O-Kagachi, Vengeful Kami
1 Ojutai, Soul of Winter
1 Ramos, Dragon Engine
1 Savage Ventmaw
1 Scourge of the Throne
1 Silumgar, the Drifting Death
1 Steel Hellkite
1 Sunscorch Regent
1 Thunderbreak Regent
1 Tyrant's Familiar
1 Utvara Hellkite
1 Wasitora, Nekoru Queen

// Instants
1 Countersquall
1 Cyclonic Rift
1 Doesn't Untap
1 Earthquake
1 Fist of Suns
1 Painful Truths
1 Predetermined
1 Sarkhan's Triumph
1 Sol Ring

// Sorceries
1 Crux of Fate
1 Cultivate
1 Explosive Vegetation
1 Kodama's Reach
1 Lurking Predators
1 Sarkhan's Unsealing
1 Selvala's Stampede
1 Tempt with Vengeance

// Artifacts
1 Coat of Arms
1 Door of Destinies
1 Dragon's Hoard
1 Dragonskull Summit
1 Fellwar Stone
1 Herald's Horn
1 Mirror of the Forebears
1 Quicksilver Amulet
1 Sight of the Scalelords
1 Sol Ring
1 Urza's Incubator
1 Vanquisher's Banner

// Enchantments
1 Dragon Tempest
1 Favorable Winds
1 Kindred Discovery
1 Leyline of the Void
1 Mirari's Wake
1 Obscuring Haze
1 Temur Ascendancy

// Lands
1 Arid Mesa
1 Blood Crypt
1 Breeding Pool
1 Cinder Glade
1 Clifftop Retreat
1 Command Tower
1 Exotic Orchard
1 Frontier Bivouac
1 Godless Shrine
1 Gruul Turf
1 Hallowed Fountain
1 Haven of the Spirit Dragon
1 Jungle Shrine
1 Mosswort Bridge
1 Murmuring Bosk
1 Naya Panorama
1 Opulent Palace
1 Overgrown Tomb
1 Path of Ancestry
1 Reflecting Pool
1 Rupture Spire
1 Sacred Foundry
1 Savage Lands
1 Seaside Citadel
1 Sunpetal Grove
1 Watery Grave
1 Woodland Cemetery
3 Forest
3 Island
2 Mountain
2 Plains
2 Swamp`,
};

export const SAMPLE_DECKS: SampleDeck[] = [ATRAXA_DECK, UR_DRAGON_DECK];
