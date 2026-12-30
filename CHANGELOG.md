# Changelog

All notable changes to this mod are recorded here. Versions follow the mod's own
`manifest.json`, which is what the game reads, and each released version has a
matching git tag that an install pins itself to.

An entry has to matter to somebody running the mod. Documentation wording,
internal refactoring and test-only additions are not recorded here. Bug fixes
are, however small.

Every restoration in this mod defaults to **off**. Enabling the mod restores
nothing on its own; each switch is a separate decision, taken in
Mods -> Cutting Room Floor -> Fixes & tweaks.

Starting with this entry, an entry opens with one or more bracketed tags.
`[Visible]` marks a change a player would notice in the game or mod itself;
`[Internal]` marks one that touches only code, tooling, or a maintainer's own
workflow, with nothing for a player to see. A further tag (`[Security]`,
`[Balance]`, `[UI]`, `[Modding-API]`, `[Localization]`, `[Save-Compat]`,
`[Docs]`, `[Content]`, `[Compatibility]`, and others as they come up) names
what kind of change it is. Lists appear in this order and each is omitted
when empty for a release: Added, Changed, Removed, Fixed. Earlier entries
were not retagged.

## [Unreleased]

## 1.4.0-beta.4 - 2026-12-30

### Added

- [Visible] [UI] **Optional shop bargaining brings back offers and counteroffers when buying or selling.** Bargaining starts at the current price, and the shopkeeper concedes up to 10%, subject to available funds and the owner's purse. Successful prices are remembered for the current character by shop, known item kind, and whether the item was bought or sold. At the prompt, press Enter to accept, R to reuse a remembered price, or Escape to cancel. Home storage and autoplayer trades work as before and show no prompt.

## 1.4.0-beta.3 - 2026-12-29

### Added

- [Visible] [Content] **A new optional restoration, off by default, makes cursed lights from Angband 4.0.5 go dark again.** With "Restore cursed light suppression" on, worn items that carried the light curse in 4.0.5 give no light: the ten 4.0.5 artifacts with that curse, the egos of Morgul and of the Nazgul, and twelve curse counterparts. An item keeps the marking after you remove its curse, and other cursed lights and sticky curses still give their normal light.
- [Visible] [Content] Added the Restore active searching setting, which brings back Angband 4.0.5 active searches on s and search mode on S or #. It is off by default, and keys already in use keep their bindings.
- [Visible] [Balance] Added the Restore general trap density setting, off by default. It gives newly generated classic dungeon levels Angband 4.0.5's general trap count, in rooms as well as corridors, and changing it requires a reload.

### Changed

- [Visible] [Compatibility] The mod now requires Neo Angband 1.23.0-beta.6 or later.
- [Visible] [Compatibility] **Cutting Room Floor now needs a newer Neo Angband build.** Update Neo Angband to the build that provides mod API 2.6.0 before you run this version of the mod.

## 1.4.0-beta.2 - 2026-10-30

### Changed

- [Visible] [Compatibility] **Cutting Room Floor now needs Neo Angband 1.23.0-beta.1 or later.** The earlier 1.22.0 floor named a game that offers only mod API 1, so a player on it could be offered this mod and fail to load it.

## 1.4.0-beta.1 - 2026-10-30

### Added

- [Visible] [Balance] **Every curse can be made sticky.** With `sticky-curses-all` on, any cursed item stays on until its curse is lifted, including curses Angband 4.0 never had, such as siren, stone and the summoning curses. Remove Curse can lift a curse of power 40 or less, *Remove Curse* one of up to 99, and a power of 100 never comes off. `sticky-curses` still pins only the curses that match 4.0's, and either setting works without the other.
- [Visible] **Door spiking has its `j` key.** The key asks for a direction, jams the door that way with an Iron Spike, and spends the turn. If another mod or your own keys already hold `j`, the mod leaves it alone and says so in the log.

### Changed

- [Visible] [Compatibility] **Cutting Room Floor now needs Neo Angband 1.22.0 or later.** The mod runs on mod API 2, which that game build introduced.
- [Internal] [Modding-API] **Store discounts are a policy table.** The five tiers and the 5 gold floor are declared as `storeDiscountRoll` data and the game rolls them itself, so the mod no longer installs a handler. Junk items use the `newCharacter` entry in `engineHooks`.

### Fixed

- [Visible] **Lose Memories and the two sticky-curse scrolls load.** Their effect names held a colon, which the game reads as a separator, so the records failed to load. The names are now `FEATURE_RESTORATION_LOSE_EXP`, `FEATURE_RESTORATION_CURSE_WEAPON`, and `FEATURE_RESTORATION_CURSE_ARMOR`.

## 1.3.0 - 2026-10-01

### Added

- [Visible] [Content] **"Of Fury" can appear on weapons again.** Upstream commented out the ego's three weapon types in 2011; the new `fury` switch puts them back, and the ego keeps 4.2.6's own numbers.
- [Visible] [Content] **Six magic devices cut between 3.0.9 and 4.1.3.** Rods of Door/Stair Location and Trap Location, the wand of Door Destruction, and staffs that locate traps, doors and stairs, or objects.
- [Visible] [Content] **Stat-draining potions, Apple Juice and Water.** Five potions each drain one stat until your next level; the other two just feed you a little.
- [Visible] [Content] **The Sabre, the Small Sword, two chain mails and three diggers.** Their armour and digging are converted to 4.2's scales, so a Double Chain Mail sits beside 4.2's Augmented Chain Mail rather than far below it.
- [Visible] [Content] **Death, Ruination and Detonations.** Rare, deep, and ruinous to drink unidentified.
- [Visible] [Content] **54 monsters that 4.2.0 replaced, back beside their replacements.** The dark elves, Medusa, the Titans, the ninja, the drider and the rest of the 4.1.3 cast return with their own numbers; where an old monster and its replacement are exact equals, each appears half as often.
- [Visible] [Content] **The novices, the Swordsman, the Hardened warrior and the angels.** Sixteen 3.x monsters, including the angel uniques Uriel, Azriel and Gabriel.
- [Visible] [Content] **The Amulet of Amandil, which no Angband release ever enabled.** Upstream wrote it in 2011 and commented it out; its own switch turns the record on unchanged apart from its base.
- [Visible] [Content] **Bronze dragons and confusion breath.** Five bronze dragons, the Great Wyrm of Perplexity and Bronze Dragon Scale Mail come back, with confusion restored as an element for them to breathe.
- [Visible] [Content] **Ruby, Sapphire, Mithril, Amber, Coral, Bronze and Golden return as ring and amulet looks.** A Ruby ring may once again be Narya, or may not.
- [Visible] [Content] **The Potion of Lose Memories.** A cheap bad potion from 3.0 through 4.1.3: drinking it costs a quarter of your current experience unless you have hold life, and Restore Life Levels brings the experience back.
- [Visible] [Content] [Balance] **Sticky curses, the cursed rings, the Amulet of DOOM and the Staff of Slowness.** With `sticky-curses` on, a cursed item can't be taken off, and nothing else goes into its slot, until the curse is lifted, as in 4.0. Only the curses that match 4.0's cursed items stick, plus the air swing curse on "(Shattered)" weapons. Light ones yield to Remove Curse, heavy ones need *Remove Curse*, and a permanent curse never comes off. The Rings of Woe, Weakness, Stupidity and Aggravate Monster, the Amulet of DOOM and the Staff of Slowness return from 3.0.9 in the same section, each with a light curse as in 3.0.9. The Curse Weapon scroll turns a melee weapon "(Shattered)", with air swing and lower to-hit and to-dam, and Curse Armour turns body armour "(Blasted)", with a vulnerability and lower armour class. An artifact resists half the time, and neither ego is ever found on a dropped item.
- [Visible] [Balance] **Classic uncursing.** With `classic-uncurse` on, Remove Curse clears every worn item whose curses are all light, *Remove Curse* clears items with heavy curses too, neither can fail, and neither makes an item fragile. Each point an enchant scroll tries to add gets back its one-in-four chance to break a curse, one in eight on an artifact.
- [Visible] [Content] **Junk items return with their own classes, defaults and tiles.** Empty bottles, shards of pottery, broken sticks, skulls and bones, six kinds of skeleton, the Filthy Rag and the broken dagger and sword are back on the dungeon floor, rarely. New characters start with the bottles, shards, sticks, skulls, bones and skeletons ignored; the item ignoring setup lists Junk, Skeletons and Bottles so those kinds can be brought back. The Filthy Rag and broken weapons stay unignored in Angband's own item classes. All 14 items draw their own historical tile in every bundled pack.
- [Visible] [UI] **Restored monsters and ring and amulet looks have tiles.** All 76 restored monsters draw their own historical tile in every bundled tile pack, taken from the upstream sheet of the last release that had them. A pack with no tile of its own borrows one from a pack at the same or a lower resolution, never a larger one scaled down. The seven restored ring and amulet looks reuse the tile they used to share.
- [Visible] [Compatibility] **Twins can be told apart under Linoleum.** When a restored monster or ring and amulet look shares its old tile with a 4.2 monster or an artifact's look, Linoleum tints it so the two differ. The mod lists Linoleum as an optional dependency; without Linoleum, the twins draw the same tile.
- [Visible] [Content] [Balance] **Angband 4.1's spellbooks.** Two new switches bring back the nine arcane books for the Mage, Rogue and Ranger (with the Ranger casting from INT again) and the nine prayer books for the Priest and Paladin, 254 spell entries in all, and a third restores the old casters' experience penalties, skills and hit dice. Each is fixed when a character is born, so changing it later only affects new characters. Spells that still exist in 4.2 keep 4.2's mana and failure chance, the rest are priced from those, and the full table is in the README. Every caster starts with its first town book, and all 18 books have their historical tiles.

### Changed

- [Visible] [Compatibility] **Cutting Room Floor now needs Neo Angband 1.21.1 or later.** It is built and tested against that version.
- [Internal] **The tests compose and bind the mod with the game.** Each section now goes through the same composition and binding a player's game runs, so an unknown flag or a renamed record fails a test.

### Removed

- [Internal] **Removed this repo's own Discord release announcer.** Its workflow, script and test are gone. The releases site at releases.rpgm.tools now posts each new release to the Neo Angband announcements forum.

## 1.2.2 - 2026-09-26

### Changed

- [Visible] [UI] **Renamed to Cutting Room Floor.** The mod now also takes content upstream wrote and never switched on, alongside features later releases removed. Its id, settings and saved items are unchanged, so existing characters and choices carry over.

## 1.2.1 - 2026-09-26

### Changed

- [Visible] [Docs] **Store-discount documentation now gives the combined 7.045 percent chance for an eligible item.** The exact historical tiers are unchanged (#219).

- [Visible] [UI] **Setting descriptions read more plainly.** The restored-feature descriptions in the mod manager are rewritten for clarity; the features themselves are unchanged.
- [Visible] [Docs] **The README explains in plainer words why restored spells use 4.2.6 prices rather than the 4.1.3 records.** The terms and AI usage policy are reworded too.

## 1.2.0 - 2026-09-12

### Added

- [Visible] [UI] [Modding-API] **Door spiking now claims the original j key by default when it is free.** (#229)

### Fixed

- [Visible] [Content] **Iron Spikes no longer appear as lamp fuel when used.** (#229)

## 1.1.2 - 2026-09-12

### Fixed

- [Visible] [UI] [Content] **Iron Spike uses native Old, Adam Bolt, and Gervais art under Linoleum instead of synthetic slots that can resolve to unrelated tiles** (#218).
- [Visible] [UI] [Content] **Iron Spike uses its native Shockbolt art under Linoleum instead of a synthetic slot that can resolve to a dragon** (#218).

## 1.1.1 - 2026-09-12

### Fixed

- [Visible] [UI] [Content] **Iron Spike's Nomad tile substitute now uses the lower-resolution Old tile instead of a higher-resolution donor** (#218).
- [Visible] [UI] [Content] **Iron Spike now uses its recovered historical art in every bundled tile pack, including a confirmed Shockbolt substitute for Nomad** (#218).

## 1.1.0 - 2026-09-11

### Fixed

- [Visible] [Modding-API] **Toggling "Restore store discounts" mid-run now correctly prompts a reload instead of silently doing nothing** (neostryder/neo-angband#186).

## 1.0.0 - 2026-08-26

### Added

- **Door spiking (neo-angband#28), off by default.** Iron spikes still
  existed as an object kind and doors still carried a jammed state, but
  nothing opened onto it. A new `feature-restoration:spike` command and an
  Iron Spikes object record restore it, gated behind the `spike-doors`
  section. Not yet reachable by a player: the web front end has no general
  mechanism to dispatch a mod-registered `registry:command` to a keypress,
  so the command exists and is tested but has no key bound to it yet.

## 0.3.4

Added a Terms of Use, a shared Code of Conduct, and `AI_USAGE_POLICY.md`
alongside the existing LICENSE policy, and a README screenshot of the mod's
description panel.

## 0.3.3

### Fixed

- Both restorations cited a version that had the behaviour without saying whether it
  was the last one to have it, which is the question the citation exists to answer.
  Teleport Other's README, `manifest.json` and code comments cited Angband 4.1.2. The
  Priest, Paladin and Ranger rows in `class.txt` are byte-identical across the entire
  4.1.x series, and Angband 4.1.3 (released 22 July 2018) is the last official release
  before 4.2.0's spellbook rewrite, which cut pure casters from nine
  spellbooks to five and hybrid casters to two or three, and dropped the spell from all
  three classes. Store discounts cited Angband v3.0.0. The discount roll in
  `mass_produce` is unchanged from 3.0.0 through 3.0.6, and Angband 3.0.6 (released 18
  June 2005) is the last OFFICIAL release to carry it: three snapshot betas that followed
  it (3.0.7s1, s2 and s3) still carried the same code but were released by a
  maintainer-to-be before she was appointed maintainer, so Angband never shipped an
  official 3.0.7, and Angband 3.0.8 (8 July 2007) removed the roll as part of what its
  own changelog calls a "semi-rewrite of the store code." Every number and every test
  assertion in both restorations is unaffected; only which release is named as the last
  one that had the behaviour has changed.

## 0.3.2

### Fixed

- The build section said the game's content pack and plugin builder come from a
  checkout of the game rather than from npm. They are published packages, so
  `npm ci` is the whole setup, and the builder's own documentation had the same
  order backwards. A sibling checkout is an override for developing against an
  engine change that has not reached the registry yet.
- One menu path used an arrow glyph where the rest of the documentation writes
  `->`.

### Changed

- Tested against engine and content 0.24.0 rather than 0.20.0. A mod tested
  against an older engine than the one it installs onto has been tested against
  the wrong thing.

## 0.3.1

### Fixed

- The install section claimed the game checks every file against a SHA-256 that
  ships inside it. It does not. The install records a digest of the bytes that
  arrived, which answers whether the copy on your machine has changed since it was
  installed, and cannot answer whether what arrived is what was published here.
  What the install does give is a pinned tag rather than a branch, so what arrived
  cannot change under you afterwards.

## 0.3.0

### Changed

- **Restore Teleport Other: the restored spell is now priced for the game as it is,
  not as it was.** The three rows previously carried Angband 4.1.2's values verbatim.
  Angband 4.2 repriced spells to cost the same in every class that has them, so a
  4.1.2 price landed in the current game as a penalty rather than a restoration: it
  charged a Priest 20 mana at 80 percent failure for a spell the Mage buys at 10 mana
  and 30 percent.

  | Class | Before | After |
  |---|---|---|
  | Priest | 20:20:80:16 | 18:10:30:20 |
  | Paladin | 25:25:80:12 | 24:10:30:50 |
  | Ranger | 31:25:70:3 | 30:10:30:50 |

  Mana 10 and fail 30 are measured: both surviving copies of the spell sit there. Level
  and exp follow the model for the caster class, the Mage for the Priest and the Rogue
  for the Paladin and the Ranger. How far to soften the Priest's level cut, and the
  exact exp for the Paladin, are judgment calls and are labelled as such in the README.
  The Ranger's result is identical to the Rogue's current row, which is the expected
  outcome given the two classes had identical 4.1.2 rows.

  The effect and description text are unchanged; they were already copied from the
  Mage's current copy.

### Added

- Two tests that pin the restored rows to the published content pack rather than to a
  constant in the test file: one asserting mana and fail still equal what both surviving
  copies of the spell cost in core, and one asserting the Ranger's row still matches the
  Rogue's. A core release that reprices either surviving copy now fails the suite instead
  of leaving this mod quietly stale.

### Documentation

- README gained a "Where these numbers come from" section carrying the measurement:
  the cross-class pricing convergence counts, the two model deltas, the per-axis basis,
  and an explicit split between what is measured and what is judgment. It replaces the
  earlier claim that nothing in the table was derived.
- `manifest.json`'s section description no longer states that every value comes from
  Angband 4.1.2.

## 0.2.0 - 2026-08-19

### Added

- Restored Teleport Other to the Priest, the Paladin and the Ranger as an opt-in
  section, defaulting off.
- **Restored pre-4.2.6 store discounts** as an opt-in rule flag, defaulting off.
  Angband 4.2.6 dropped the discount field entirely, so this needed code and a
  small seam in the game's own store registry rather than a content patch. The
  odds and tiers are transcribed from upstream's v3.0.0 source and cited in the
  README.

### Changed

- The Ranger's restored level moved from 28 to 23, re-derived from Haste Self,
  the one spell that survived the class's rewrite from the arcane realm to the
  nature one, rather than from an unanchored guess.

## 0.1.0

Never released. The first commit carried this version and no tag was cut from
it; 0.2.0 is the first version a player could install.
