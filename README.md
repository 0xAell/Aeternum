<div align="center">

<img src="https://raw.githubusercontent.com/0xAell/Aeternum/main/artwork/aeternum-curseforge.png" width="80" height="80" alt="A golden arch over a winding map trail">

# Aeternum

Dungeon maps and character guides for *World of Warcraft: Forever*

[**Download the add-on**](https://github.com/0xAell/Aeternum/releases/latest) · [CurseForge](https://www.curseforge.com/wow/addons/aeternum) · [Install](#install) · [Player guide](https://github.com/0xAell/Aeternum/blob/main/docs/map-guide.md) · [Commands](#controls--commands)

</div>

Press **M**, find **The Deadmines** in Westfall and hover over a boss skull. At Sneed’s shredder, a Shaman sees when to use Tremor Totem. The loot list changes with your class and professions. Hold **Shift** for the full encounter guide.

Aeternum adds 71 floors across 34 dungeons and wings to Blizzard’s map. The maps, tactics and loot tables ship with the add-on and work offline.

[![Durgen Dirgehammer in the Hall of Thanes. The guide highlights Stoneform for a Dwarf Shaman and lists usable loot beside the map.](docs/screenshots/forever-boss-guide.webp)](docs/screenshots/forever-boss-guide.webp)

*The Hall of Thanes. Move the pointer into the guide to inspect a spell or item without closing the map.*

## Features

### Dungeon floors, boss tactics and loot

Choose **Dungeons by level** in the tracking menu or click a dungeon entrance. Inside, the map follows your floor and shows your position when the game supplies coordinates. Boss encounters help place you in rooms without names. Defeated bosses dim as you go.

[![The Deadmines map with both phases of the Sneed encounter and a Shaman’s Tremor Totem tip.](docs/screenshots/boss-encounter.webp)](docs/screenshots/boss-encounter.webp)

*Sneed and his shredder share a skull. The guide keeps both phases together.*

- **Hover** for a priority action and a short loot preview. Hold **Shift** for role tactics, phases, effects, extra enemies and [recorded spells](docs/boss-audit/mechanics.md).
- **Click** a skull to compare a drop with your gear. Shift-click an item to link it in chat or Ctrl-click to try it on. Your class, weapon skills and professions determine which drops appear. Known recipes stay hidden.
- **Open the floor menu** to check your dungeon keys or find bosses without a confirmed location under **Boss loot**.

[![Twilight Lord Kelris in Blackfathom Deeps. The Rod of the Sleepwalker is compared with the equipped item.](docs/screenshots/boss-loot-comparison.webp)](docs/screenshots/boss-loot-comparison.webp)

*An encounter roll and a verified boss drop get different labels. [What counts as a drop?](https://github.com/0xAell/0xAell/blob/main/COUNTING.md) follows Rockslicer through the source records.*

### Party boss callouts

When three players run Aeternum, who sends the reminder? [The add-on](PartyCallouts.lua) tries the assigned tank first, then the party leader, then another enabled player. The group gets one message per encounter per visit.

In five-player dungeons, a ready check with a nearby boss selected or the start of the fight can trigger a tip. Aeternum checks levels and classes and favors abilities confirmed by the party, such as Tremor Totem against Terrify. [Mechanics and coverage](docs/boss-audit/mechanics.md#party-boss-callouts)

Callouts are on by default. Use `/aeternum callouts off` to silence yours.

### Entrances and minimap directions

Hover over a zone for its recommended levels, even on unexplored terrain. The world, continent and zone maps show 41 entrances, including separate doors for Dire Maul, Uldaman and Blackrock Mountain.

- Open **Dungeon atlas** to zoom toward the pointer and drag across zone borders. At close range, terrain replaces the painted overview. Leaving a floor returns you to your previous view.
- Right-click an entrance to start directions. Ten approaches include waypoints, such as the path through Moonbrook to The Deadmines. You can also click trainer and quest pins for directions.
- The route survives `/reload`, pauses on another continent or inside an unrelated instance, and clears on arrival.

| World map dungeon pins | Minimap directions |
| :---: | :---: |
| [![Azeroth world map showing dungeon entrances across Kalimdor and Eastern Kingdoms with Wailing Caverns level range tooltip](docs/screenshots/world-entrances.webp)](docs/screenshots/world-entrances.webp) | [![Westfall map with the Moonbrook dungeon entrance menu open and Show path to The Deadmines visible](docs/screenshots/dungeon-entrance.webp)](docs/screenshots/dungeon-entrance.webp) |
| *Every dungeon portal on the world map with level ranges.* | *Right-click Moonbrook to start minimap directions.* |

### Offline trainer catalogues

Check what you can learn before walking across town. Click a trainer to see lessons, ranks, requirements and prices. **Later training** and **Learned** separate future and completed lessons from what you can train now.

The map filters trainers by class, faction, professions and eligible weapon skills. Turn on **Other classes and professions** to see everyone. Visiting a trainer updates their catalogue for your character.

[![Daryl Riknussun’s Cooking catalogue in Ironforge with recipe prices and the Crab Cake tooltip.](docs/screenshots/trainer-catalogue.webp)](docs/screenshots/trainer-catalogue.webp)

### Quests and live objectives

Exclamation marks show available quests. A gold question mark means you can turn one in. **Dungeon quests** on the floor menu points to the giver before you accept a quest and the recipient afterward.

For your focused quest, or your first watched one, Aeternum fills gaps in Blizzard’s markers with recorded locations for unfinished objectives.

[![The Deadmines floor menu open to the list of dungeon quests.](docs/screenshots/dungeon-quests.webp)](docs/screenshots/dungeon-quests.webp)

### Keyboard shortcuts for NPCs and quests

**Space** advances a conversation or quest, selects the first NPC option and confirms supported popups. Use **1–9** and **0** to choose an option or reward. Pick a reward before turning in a quest that offers a choice.

Shortcuts pause while typing, in combat or using the gamepad UI. Dialog keys are on by default. If you use another shortcut add-on, disable this one with `/aeternum dialog off`. [Inspired by Foxthorn’s DialogKey](https://www.curseforge.com/wow/addons/dialogkey)

## Install

### CurseForge (recommended)

Search for **Aeternum** in the CurseForge app or [open the project page](https://www.curseforge.com/wow/addons/aeternum).

### Manual install from GitHub

1. Download `Aeternum-<version>.zip` under **Assets** on the [latest release](https://github.com/0xAell/Aeternum/releases/latest).
2. Extract it into the WoW Forever `AddOns` folder. Check that the file sits at `World of Warcraft/_forever_/Interface/AddOns/Aeternum/Aeternum.toc`.
3. Launch the game or type `/reload`. Press **M** and open **Dungeons by level**.

## Controls & Commands

### On the map

| Action | Result |
| --- | --- |
| **Left-click** a dungeon entrance | Open its floor map and boss pins |
| **Right-click** a dungeon entrance | Start or stop minimap directions to a wing or door |
| **Hover** a boss skull | See the priority action or a personal tip and a short loot preview |
| **Hold Shift** while hovering | Read every phase, role, spell, and usable drop |
| **Scroll** inside the guide | Read longer encounter and loot lists |
| **Left-click** a boss skull | Open the boss menu for item links, previews, and encounter selection |
| **Left-click** a trainer or quest pin | Browse lessons and prices, track a quest, or start directions |
| **Scroll / drag** in the atlas or on a dungeon floor | Zoom toward the pointer and pan |
| **Middle-click** in the atlas or on a dungeon floor | Find your character in the atlas or fit the current floor |
| **Right-click** empty map space | Go back from a dungeon floor or return from the atlas to the world map (**Escape** closes the map) |
| **Map tracking menu** (magnifying glass) | Open **Dungeon atlas** or **Dungeons by level**, or change pin filters |
| **Addon compartment** (minimap) → **Aeternum** | Open the map with **Dungeons by level** |

### Slash commands

| Command | What it does |
| --- | --- |
| `/aeternum` | Open the world map |
| `/aeternum <search>` | Search dungeons, bosses, or usable drops in any word order (e.g. `/aeternum herod scarlet`) |
| `/aeternum dungeons [name]` | List every dungeon by level, or jump straight to a matching boss or item (e.g. `/aeternum dungeons Cruel Barb`) |
| `/aeternum stop` | Stop active minimap directions |
| `/aeternum callouts on\|off` | Enable or disable high-priority boss tips in dungeon party chat |
| `/aeternum dialog on\|off` | Enable or disable keyboard shortcuts for NPCs and quests |
| `/aeternum dialog key CTRL-SPACE` | Change the advance key from Space |
| `/aeternum dialog second F` | Assign a second advance key. Use `second none` to clear it |
| `/aeternum dialog popup off` | Leave confirmation popups to the mouse |
| `/aeternum dialog scroll on` | Scroll a quest window with the wheel when the pointer is outside it |
| `/aeternum dialog add [FrameName]` | Track a named button. Omit the name to use a hovered button. Use `remove` to stop tracking it |
| `/aeternum reset` | Reset Aeternum's map filters to defaults |
| `/aeternum help` | Show available commands in chat |

For the full walkthrough of map filters, floor tracking, and tooltip indicators, see the **[Player Guide](docs/map-guide.md)**.

## Database Coverage

| Area | Coverage | Audit & details |
| --- | --- | --- |
| **Dungeons & floors** | 34 dungeons & wings · 71 floors · 41 outdoor entrances (10 with approach waypoints) | [Player Guide](docs/map-guide.md) |
| **Bosses & loot** | 302 boss & encounter entries · 277 floor pins · 1,428 audited items (1,420 with verified requirements) | [Boss & Loot Audit](docs/boss-audit/README.md) |
| **Trainers** | 561 trainers (562 map locations, 8 weapon masters) · 522 offline catalogues · 1,743 spells & recipes | [Trainer Coverage](docs/trainer-data/README.md) |
| **Quests** | 5,323 quests · 11,100 start & turn-in pins · 5,207 objective sites across 2,097 quests | [Data Sources](DATA_SOURCES.md) |

## What Aeternum Adds to WoW Forever

Three Lua files handle the parts of the guide that change during a run.

- [DungeonMap.lua](DungeonMap.lua) follows the player between floors and tracks defeated bosses.
- [Loot.lua](Loot.lua) checks drops against the character. The [boss audit](docs/boss-audit/README.md) records where the item data came from.
- [PartyCallouts.lua](PartyCallouts.lua) coordinates reminders across clients. The [headless tests](tests/run.lua) run with LuaJIT outside the game.

## AI Disclosure

AI tools helped brainstorm features and explore design ideas and visual references. They also helped generate and revise Lua code, draft placeholder copy, encounter notes, and documentation, and edit promotional materials. OpenAI ImageGen generated the arch logo used as the project icon. The gameplay screenshots and footage were captured in WoW Forever.

## Feedback & Contributing

Found a misplaced pin, a missing drop or an outdated price? [Open an issue](https://github.com/0xAell/Aeternum/issues) with the dungeon, floor and NPC or item name. A screenshot helps.

The [contributor guide](CONTRIBUTING.md) covers the map API, linting, tests, data checks and packaging. [View the latest checks](https://github.com/0xAell/Aeternum/actions/workflows/ci.yml).

---

<div align="center">

[Data Sources & Credits](DATA_SOURCES.md) · [Contributing](CONTRIBUTING.md) · [GPL-3.0 License](LICENSE)

<sub>README by Neon 4</sub>

</div>
