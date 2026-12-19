<div align="center">

# ✦ A Custom Story Format for Twine 2

**A single-file story format with a general-purpose macro system for interactive fiction: variables, conditions, randomness mechanics, save/load and a customisable UI, with no JavaScript required from the author.**

[![Play the demo](https://img.shields.io/badge/play-Kindling_on_itch.io-fa5c5c?logo=itchdotio&logoColor=white)](https://demggt-git.itch.io/kindling)
![Twine](https://img.shields.io/badge/Twine-2.x-2b6cb0)
![Vanilla JS](https://img.shields.io/badge/vanilla-HTML5%20%2B%20CSS3%20%2B%20JS-f7df1e)
![License](https://img.shields.io/badge/license-MIT-blue)

<img src="docs/images/passage_screen.png" alt="A passage in the default look of the story format, with the bottom bar open" width="820">

<br>
<br>

<img src="docs/images/saves overlay.png" alt="The Save and Load window with an autosave and manual save slots" width="400" align="top">

<br>
<br>

<img src="docs/images/settings_overlay.png" alt="The Settings window with font size, font, theme, fullscreen and quick-time event options" width="400" align="top">

</div>

---

## Overview

[Twine](https://twinery.org/) is a popular open-source editor for non-linear stories, but what a story can *do* is decided by its **story format**, the JavaScript file that turns passages into a playable HTML page.

This project is a story format written from scratch. Authors get RPG-style building blocks (variables, conditions, random rolls, buttons, meters, notifications, a save system) through a simple `{curly brace}` syntax, and can assemble simple inventories, skill checks or quick-time events from them without writing complex code. Anyone who does want to write JavaScript or CSS still can, through Twine's own Story JavaScript and Story Stylesheet.

The format was developed together with **[Kindling](https://demggt-git.itch.io/kindling)**, an RPG-style interactive story. Kindling served as the test bench for every macro and is included in this repository as a worked example.

<div align="center">

<img src="docs/images/Kindling_start.png" alt="Kindling start screen with a custom title menu" width="360" align="top">

<br>
<br>

<img src="docs/images/kindling_map_with_CSS.png" alt="Interactive city map built with custom CSS and HTML" width="320" align="top">

<br>
<br>

<img src="docs/images/kindling_appearance_sect.png" alt="Character creation with tabs and radio buttons" width="360" align="top">

<br>
<br>

<img src="docs/images/kindling_QTE.png" alt="Quick-time event with a draining bar and an unavailable option" width="360" align="top">

<br>
<br>

<img src="docs/images/kindling_inv.png" alt="Inventory overlay showing quest items" width="360" align="top">

<br>
<br>

<img src="docs/images/kindling_modified_UIbar.png" alt="Customised bottom bar with Codex, Maps, Journal and Inventory" width="420">


<sub>Kindling uses the format's own macros plus custom CSS and HTML from the story's stylesheet.</sub>

</div>

> This project is the practical part of a diploma thesis at the Department of Electrical and Computer Engineering, University of Patras (see [Thesis](#thesis)).

## Features

- **One file, zero libraries.** The whole format is a single `format.js` (about 2,000 lines, 93 KB). The only external resource is the optional OpenDyslexic font, loaded from a CDN.
- **Simple macro syntax** in curly braces, visually distinct from the story text.
- **Variables** of type string, number and boolean. `$story` variables persist and are saved; `_temporary` variables live for one passage and are never saved.
- **Conditions** with `is`, `is not`, `>`, `<`, `>=`, `<=`, combined with `and`, `or`, `nor`, with nested `{if}` blocks and conditions on **visit counts**.
- **Randomness:** random integers and `XdY` dice rolls.
- **Setter links** that change state and navigate in one step.
- **Interface elements:** buttons, radio buttons, text boxes, toast notifications, meters and quick-time events.
- **Save system:** 8 `localStorage` slots, autosave (`always` or `tagged`), and export/import of saves as JSON files.
- **Customizable bottom bar** and built-in settings: font size, serif / sans / OpenDyslexic, light and dark theme.
- **Responsive layout** for desktop and mobile.
- **Extensible:** per-story CSS, JavaScript and special passages, with no change to the format file.

## Quick start

### 1. Add the format to Twine 2

In Twine 2: **Twine → Story Formats → Add**, then paste

```
https://YOUR-USERNAME.github.io/REPO-NAME/format.js
```

and click **Add**. The format appears in the list as **Example**.

Or install it from a local copy: download `format.js`, serve it over `http://localhost`, and add that URL the same way.

### 2. Use it in a story

Open a story, choose **Story → Details → Story Format → Example**, write your passages and press **Build → Publish to File**. The result is a single, self-contained HTML file you can host anywhere, including itch.io.

### 3. Write your first passage in the Twine editor

```
{set $gold to 10}
{set $name to "Mira"}

Welcome, {cap $name}. You have {$gold} coins.

{if $gold >= 10}
The innkeeper nods at your purse.
{endif}

[[Enter the tavern|$met_innkeeper to true->Tavern]]
```

## Documentation

The complete author guide, with every macro, its syntax and examples, is in **[`docs/macro-reference.md`](docs/macro-reference.md)**.


## The demo story: Kindling

[**Kindling**](https://demggt-git.itch.io/kindling) is a choice-based story set in the town of Maurkeme during the Winter Solstice festival. It uses nearly every feature of the format: character creation with radio buttons and tabs, skill allocation, dice-based checks with toast notifications, a quick-time event, an inventory, a journal, a codex and an interactive map.

- ▶️ **Play:** https://demggt-git.itch.io/kindling (password: `1234`)
- 📂 **Source:** [`examples/kindling/Kindling.twee`](examples/kindling/Kindling.twee). Import it into Twine, or compile it with [Tweego](https://www.motoslave.net/tweego/) after putting the format in Tweego's formats folder.

## Repository structure

```
.
├── format.js                  # the story format (add this URL to Twine)
├── examples/
│   └── kindling/
│       └── Kindling.twee      # the demo story
├── docs/
│   ├── macro-reference.md     # author guide (all macros)
│   └── images/
├── LICENSE
└── README.md
```

## Thesis

This project is the practical part of the diploma thesis *"Development of a New Story Format for Twine Supporting Core Interactive Narrative Functions"* by **Dimitra-Athanasia Gougouta**, supervised by **Kyriakos Sgarbas**, Department of Electrical and Computer Engineering, University of Patras (2027).

If you use this work, please cite it as:

```
Gougouta, D.A. (2027). Development of a New Story Format for Twine Supporting
Core Interactive Narrative Functions (Diploma thesis). University of Patras.
```

## License

The source code is released under the [MIT License](LICENSE).

The story and artwork of *Kindling* are © Dimitra-Athanasia Gougouta, all rights reserved, unless stated otherwise.

