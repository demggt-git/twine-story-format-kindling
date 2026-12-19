# Macro Reference for Authors

This is the author guide for the story format. It describes the macro language, the built-in bottom bar, the save system and the ways to customise a story with CSS and JavaScript.

## Contents

- [Getting started](#getting-started)
- [Variables](#variables) · [Temporary variables](#temporary-variables) · [`{cap}`](#cap--capitalize-variable)
- [Random numbers](#random-numbers) · [Dice](#dice)
- [Conditionals](#conditionals) · [Compound conditions](#compound-conditions)
- [Visit tracking](#visit-tracking)
- [Text formatting](#text-formatting)
- [Links](#links) · [Setter links](#setter-links) · [`{link}`](#link--setter-link-macro-form) · [`{include}`](#include--inline-passage)
- [Buttons](#buttons) · [Radio buttons](#radio-buttons) · [`{textbox}`](#textbox--text-input)
- [`{nobr}`](#nobr-block) · [Newlines and paragraphs](#newline--paragraph-behaviour)
- [Notifications](#notifications) · [Meters](#meters) · [Quick-time events](#qte--quick-time-event)
- [The bottom bar](#the-bottom-bar-uibar) · [`uibar` tag](#uibar-tag--overlay-passages) · [Special passages](#special-passages)
- [Chapter display](#chapter-display)
- [Save system](#save-system) · [Autosave](#autosave)
- [Story JavaScript](#story-javascript) · [Story Stylesheet tips](#story-stylesheet-tips)
- [Common mistakes](#common-mistakes) · [Tips and rules](#tips--rules)

---

## Getting started

This story format replaces Twine's default format. It provides a custom macro language (described in this document), a built-in bottom bar with saves, navigation and settings, and a responsive layout that works on desktop and mobile.

### Loading the format into Twine

1. Open Twine 2 (at [play.twinery.org](https://play.twinery.org) or in the desktop app).
2. On the main screen, click **Story Formats** in the left panel.
3. Click **Add a New Format**, paste the format URL into the field and click **Add**.
4. The format appears in the list. Click the radio button next to it to make it the default for new stories.

To use the format on an existing story: open the story, click the story title at the bottom of the editor, choose **Details**, and select the format from the **Story Format** dropdown.

### The three editing panels

Every Twine story has three special panels beside the passage map:

- **Story Stylesheet:** write CSS here to customise the appearance of your story.
- **Story JavaScript:** write JavaScript here; it runs once on startup. Used to configure autosave, define meters and add custom functions.
- **Story Format** (set via Details): controls which format interprets your passages.

Passages are the main building blocks. Each passage has a name and contains the text the player reads, along with macros.

---

## Variables

### Setting variables

```
{set $variableName to value}
```

```
{set $playerName to "Alice"}
{set $health to 100}
{set $hasKey to true}
{set $gold to $gold + 50}
{set $total to $gold + $silver}
```

> ⚠️ Math works in `{set}`: `+`, `−`, `*`, `/` and `()` for grouping. Numbers don't need quotes. Strings must be in quotes. Booleans are lowercase `true` or `false`.
>
> ⚠️ Extra spaces between keywords or brackets stop the command from being parsed correctly.

### Displaying variables

```
{$variableName}
```

```
Hello, {$playerName}! You have {$gold} gold coins.
```

### Removing variables

```
{unset $variableName}
```

```
{unset $temporaryFlag}
```

---

## Temporary variables

Variables prefixed with `_` instead of `$` are scoped to the current passage. They clear automatically when the player navigates to a different passage, but persist when the player cycles back to the same passage, which is useful for choice loops and paged content.

### Syntax

All existing commands accept the `_` prefix:

```
{set _varName to value}
{unset _varName}
{if _varName operator value} ... {endif}
{random _varName from min to max}
{button "Label" set _varName to value -> "Passage"}
{_varName}
{cap _varName}
```

### Initialisation pattern

Temporary variables persist when you re-enter the same passage. To initialise only on the first visit:

```
{if visited "CurrentPassage" is 1}{set _var to "initial"}{endif}
```

> ⚠️ Temporary variables are **not saved** by the save system. Use `$` variables for anything that must persist across passages or saves.

---

## `{cap}` — Capitalize variable

Outputs the variable's value with the first letter in uppercase. It works inline, like `{$varName}`.

```
{cap $varName}
{cap _varName}
```

```
{set $name to "mary"}
Hello, {cap $name}!      → Hello, Mary!
```

---

## Random numbers

Generates a random integer between `min` and `max` (inclusive) and stores it in a variable.

```
{random $variableName from min to max}
```

```
{random $diceRoll from 1 to 6}
You rolled: {$diceRoll}
```

## Dice

Rolls N dice with M sides each, sums the results and stores the total in a variable. Both `$` and `_` variables are accepted.

```
{dice $variable NdM}
```

| Part | Meaning |
| --- | --- |
| `N` | Number of dice (integer ≥ 1) |
| `d` | Literal separator |
| `M` | Number of sides per die (integer ≥ 1) |

```
{dice $roll 1d20}
{dice $damage 2d6}
{dice _check 3d4}
```

The macro produces no output; it only sets the variable. Use the result in conditions or arithmetic:

```
{dice $hit 1d20}

{if $hit + $strength >= 15}
You strike true.
{else}
The blow misses.
{endif}
```

> ⚠️ Unlike `{random $var from min to max}`, which picks a single number in a flat range, `{dice}` produces a bell-curve distribution when N > 1 (2d6 favours 7 over 2 or 12). This is standard RPG behaviour for skill checks.

---

## Conditionals

### Basic if

```
{if $variable operator value}
  Content shown if true
{endif}
```

Operators: `is`, `is not`, `>`, `<`, `>=`, `<=`

```
{if $health >= 50}
You feel healthy!
{endif}
```

You can compare one variable against another by using `$variable` syntax on both sides:

```
{if $playerScore > $computerScore}
You win!
{endif}
```

### If / elseif / else

```
{if $gold > 100}
You're rich!
{elseif $gold > 50}
You have some money.
{else}
You're broke.
{endif}
```

> ⚠️ Nested `{if}` blocks are supported: you can place `{if}…{endif}` inside another `{if}…{endif}`. Each level is handled by a depth counter in the parser.

### Compound conditions

Combine conditions with `and`, `or` and `nor`:

```
{if $hasKey is true and $doorOpen is false}
  You unlock the door.
{endif}

{if $gold > 50 or $hasTalisman is true}
  The merchant trusts you.
{endif}

{if $alive is true nor $escaped is true}
  You are trapped.
{endif}
```

---

## Visit tracking

### Display visit count

Returns the number of times a passage has been visited, as an inline value.

```
{visited "PassageName"}
```

```
You've been here {visited "Forest"} times.
```

### Conditional based on visits

```
{if visited "PassageName" operator number}
  Content
{endif}
```

```
{if visited "Tavern" is 1}
  The bartender eyes you suspiciously. "New around here?"
{elseif visited "Tavern" is 2}
  The bartender greets you warmly. "Back again?"
{elseif visited "Tavern" is 3}
  The bartender smiles. "You must really like this place."
{else}
  The bartender seems in shock. "How many times are you going to pass through here?"
{endif}
```

---

## Text formatting

| Effect | Syntax |
| --- | --- |
| **Bold** | `**bold text**` |
| *Italic* | `__italic text__` |

---

## Links

### Basic link

Creates a clickable link to a passage with the same name:

```
[[Link Text]]
```

### Link with a different target

All three syntaxes are equivalent:

```
[[Display Text|Target Passage]]
[[Display Text->Target Passage]]
[[Target Passage<-Display Text]]
```

```
[[Continue]]
[[Go to the forest|Forest]]
[[Enter the cave->Cave Entrance]]
[[Town Square<-Return to town]]
```

### Setter links

A link can set one or more variables when clicked. Put the setter between the display text and `->`, separated by `|`:

```
[[Display Text|$variable to value->Passage Name]]
```

Several variables, comma-separated:

```
[[Display Text|$var1 to 5, $var2 to true->Passage Name]]
```

The setter fires before navigation and supports the same value types as `{set}`.

> ⚠️ Avoid placing the setter after the arrow: `[[Text->Passage|setter]]` works at runtime but creates a phantom passage in Twine's editor map. The recommended form above keeps the setter before the `->`, so Twine reads only the passage name.

### `{link}` — Setter link (macro form)

A macro alternative to `[[…]]` setter links. It avoids phantom passages in the Twine editor while still setting variables on click.

```
{link "Display Text" -> PassageName}
{link "Display Text" -> PassageName | $var to value}
{link "Display Text" -> PassageName | $var to value $var2 to value2}
```

```
{link "Take the sword" -> Forest Path | $hasSword to true}
{link "Continue" -> Next Room}
```

> ⚠️ The setter after `|` uses the same format as link setters: `$var to value`, space-separated for several variables.

### `{include}` — Inline passage

Inserts the fully parsed content of another passage at the point where the macro appears. The macros inside the included passage (`{set}`, `{if}`, `{notify}` and so on) run as if they were written in the host passage.

```
{include "Passage Name"}
```

```
:: Stat Bar
HP: {$hp} / {$max_hp}  ·  Gold: {$gold}

:: Market
{include "Stat Bar"}
You browse the stalls. A merchant waves you over.

:: Tavern
{include "Stat Bar"}
The tavern is warm and loud. Someone calls your name.
```

Here `Stat Bar` is defined once and reused in both passages. The player sees the same HP and Gold line at the top of each, always reflecting the current variable values.

**Use cases**

- Reusable interface fragments shown across many passages (stat bars, navigation buttons, decorative headers)
- Shared conditional blocks that would otherwise be copy-pasted
- Passage templates where only certain variables differ

**Circular references.** If an included passage contains an `{include}` that points back to the original passage, directly or through a chain, the format detects the cycle and breaks the recursion. The circular reference is replaced with empty text and a warning is logged to the browser console (`Circular include detected: PassageName`). The passage renders normally with whatever content has already been resolved.

> ⚠️ The included passage is processed in full: its `{set}`, `{if}`, `{notify}` and so on all execute with the host passage's current variable state.
>
> ⚠️ If the named passage does not exist, the macro produces no output and no error. Passages used only as fragments need no special tag; any passage can be included.

---

## Buttons

Buttons look like UI buttons (styled differently from links) and navigate to a passage when clicked.

### Basic button

```
{button "Label" -> "PassageName"}
```

```
You've reached the end of the chapter.
{button "Continue" -> "Chapter 2"}
```

Buttons can also trigger **built-in UI actions** instead of navigating to a passage:

```
{button "Resume Game" resume}
{button "Open Saves" saves}
{button "Settings" settings}
```

This is useful on a custom title screen where you want styled buttons for the main menu.

### Button that sets a variable

Sets one variable before navigating. This is also a key mechanism for paged text within a single passage: navigate back to the same passage with a different variable value to show different content.

```
{button "Label" set $varName to value -> "PassageName"}
```

The value can be a number, a quoted string or a boolean (`true` / `false`).

**Paged text in one passage.** A previous passage initialises the variable first, so it doesn't reset on re-visit:

```
{set $page to 1}
[[Begin Tutorial->Tutorial]]
```

The `Tutorial` passage:

```
{if $page is 1}
Welcome to the tutorial. Here is the first lesson.
{button "Next" set $page to 2 -> "Tutorial"}
{endif}

{if $page is 2}
Here is the second lesson.
{button "Next" set $page to 3 -> "Tutorial"}
{endif}

{if $page is 3}
That's everything! You're ready to begin.
{button "Start Game" -> "Chapter 1"}
{endif}
```

**Alternative: a self-initialising passage** (no prior passage needed). Place this at the very top of the passage. It fires only on the first visit, because visit tracking runs before rendering:

```
{if visited "Tutorial" is 1} ...page 1 content... {endif}
```

### Button that sets multiple variables

Chain as many `set $var to value` clauses as needed before the arrow.

```
{button "Label" set $a to x set $b to y ... -> "PassageName"}
```

```
{button "Play as Male" set $heshe to "he" set $himher to "him" set $hisher to "his" set $hishers to "his" set $himself to "himself" -> "ancestry"}
{button "Play as Female" set $heshe to "she" set $himher to "her" set $hisher to "her" set $hishers to "hers" set $himself to "herself" -> "ancestry"}
```

> ⚠️ The closing `}` must immediately follow the closing quote. `-> "Passage"}` works; `-> "Passage" }` (trailing space) does not.

---

## Radio buttons

Displays a radio button option tied to a variable. Selecting it sets the variable to the given value. Radio buttons that share a variable name form a group, and selecting one deselects the others.

```
{radio $varName "value" "Display Label"}
{radio $varName "value" "Display Label" default}
```

Adding `default` marks that option as pre-selected and initialises the variable on first render, so the variable always has a value even if the player never interacts.

**Rules**

- Each group should have exactly one `default` option.
- Values are always stored as strings. Compare with quotes: `{if $var is "value"}`.
- You can place text or other commands between radio buttons.
- The selected state persists if the player navigates away and returns.

```
Choose your class:
{radio $class "warrior" "Warrior" default}
{radio $class "mage" "Mage"}
{radio $class "rogue" "Rogue"}
{button "Confirm" -> "Game Start"}
```

Checking the value later:

```
{if $class is "warrior"}
You swing your sword!
{elseif $class is "mage"}
You cast a spell!
{elseif $class is "rogue"}
You strike from the shadows!
{endif}
```

### Combined example: character creation with tabs

This shows buttons, variable setting and radio buttons together. `$tab` controls which section is visible; each tab button navigates back to the same passage with a different tab value.

Passage before this one:

```
{set $tab to "complexion"}
[[Create your character->Appearance]]
```

The `Appearance` passage:

```
== Choose Your Appearance ==

{button "Complexion" set $tab to "complexion" -> "Appearance"}
{button "Eyes"       set $tab to "eyes"       -> "Appearance"}
{button "Hair"       set $tab to "hair"       -> "Appearance"}

{if $tab is "complexion"}
--- Complexion ---
{radio $complexion "fair" "Fair" default}
{radio $complexion "tan"  "Tan"}
{radio $complexion "dark" "Dark"}
{button "Confirm Complexion" set $tab to "eyes" -> "Appearance"}
{endif}

{if $tab is "eyes"}
--- Eyes ---
{radio $eyes "blue"  "Blue"  default}
{radio $eyes "green" "Green"}
{radio $eyes "brown" "Brown"}
{button "Confirm Eyes" set $tab to "hair" -> "Appearance"}
{endif}

{if $tab is "hair"}
--- Hair ---
{radio $hair "blonde" "Blonde" default}
{radio $hair "black"  "Black"}
{radio $hair "red"    "Red"}
{button "Confirm and Continue" -> "Next Passage"}
{endif}
```

---

## `{textbox}` — Text input

Renders a text input field. The player can type freely, and the value is stored in the variable as they type.

```
{textbox $varName "Placeholder text"}
```

```
What is your name?
{textbox $playerName "Enter your name..."}
{button "Continue" -> "Chapter 1"}
```

The placeholder is shown when the variable has no value yet. If `$playerName` is already set, for example when the player navigates back, the field shows the current value instead.

> ⚠️ Only `$` variables are supported. Temporary variables cannot be used with `{textbox}`.

---

## `{nobr}` block

Strips all newlines from the enclosed block. Use it when you want to write a conditional or multi-part expression across several lines for readability, but need the result to appear inline, without paragraph breaks.

```
{nobr}
...content...
{/nobr}
```

Without `{nobr}`, an `{if}` structure introduces line breaks and splits the sentence. Wrapping it collapses the output into one line:

```
You feel {nobr}
{if $health > 75}
strong and rested
{elseif $health > 25}
tired but able
{else}
weak and exhausted
{endif}
{/nobr}.
```

The player sees: *You feel strong and rested.*

> ⚠️ Invisible macros (`{set}`, `{unset}`, `{random}`, `{notify}`) already consume their own trailing newline, so they don't necessarily need to be wrapped in `{nobr}`.

## Newline & paragraph behaviour

A single Enter in a passage produces a visible line break (`<br>`). A blank line (double Enter) creates a paragraph break (`<p>`).

Invisible macros (`{set}`, `{unset}`, `{random}`, `{notify}`) automatically consume their trailing newline, so they don't leave blank lines. `{if}` and the visit-based `{if}` also strip the newline immediately after their opening tag.

---

## Notifications

Displays a toast notification in the bottom-right corner of the screen, above the bottom bar. It fades in, stays, then fades out automatically.

```
{notify "text"}
{notify 2s "text"}
```

`{notify "text"}` shows for 3 seconds by default. Add a duration (`2s`, `5s`, …) to change it.

```
{notify "Your progress has been saved."}
{notify 5s "Warning: you are running low on supplies."}
```

---

## Meters

Meters are animated progress bars, useful for health displays, relationship trackers or quick-time events. They are defined once in Story JavaScript and then shown or updated in passages.

### Setup (Story JavaScript)

```js
MeterSystem.add('name', options, startValue);
```

`startValue` is a number from 0 to 1.

| Option | Meaning | Default |
| --- | --- | --- |
| `full` | Bar fill colour | `#2ECC40` |
| `back` | Background (empty) colour | `#333` |
| `width` | Any CSS unit, e.g. `'180px'` or `'100%'` | `180px` |
| `height` | Any CSS unit | `10px` |
| `animate` | Transition duration in ms | `400` |
| `easing` | `linear` or `ease` | `linear` |
| `label` | Text label; supports `$vars` | empty |
| `labelColor` | Label text colour | `#fff` |

```js
MeterSystem.add('healthBar', {
  full: '#2ECC40', back: '#333',
  width: '180px', height: '10px', animate: 400
}, 1);
```

### `{showmeter}` — Render a meter

```
{showmeter "name"}
{showmeter "name" value_expression}
```

```
{showmeter "healthBar" $health / 100}
{showmeter "charAffinity" $affinity / 100}
```

### `{updatemeter}` — Update a rendered meter

Updates a meter's fill with animation. Use it after a variable changes.

```
{set $health to $health - 20}
{updatemeter "healthBar" $health / 100}
```

> ⚠️ Only `$` story variables are substituted in meter value expressions. Temporary variables are not supported.

### `{qte}` — Quick-time event

Animates the named meter from its current fill to full over X seconds. If the player makes no choice in time, the story navigates to the default passage. Any player navigation cancels the timer.

```
{qte "name" Xs default "Passage"}
```

```
{showmeter "dreamTimer" 0}
{qte "dreamTimer" 30s default "Dream - Freeze - Choice"}
```

> ⚠️ The meter must be defined in Story JavaScript with `animate` matching the QTE duration in milliseconds (for example `animate: 30000` for a 30 s QTE).
>
> ⚠️ Meters are `display: block` and fill their container by default. Use pixel values for fixed-width bars and `100%` for full-width. Target `.meter-wrap` in the Story Stylesheet for further control.

---

## The bottom bar (UIBar)

A bar is fixed to the bottom of the screen. A thin strip showing the story title is always visible. Clicking anywhere on it (or the **+** button) slides the full bar up and reveals the navigation items. Clicking again closes it.

By default the bar has four items: **Go Back**, **Saves**, **Settings** and **Menu**.

### Customising the bar: the `StoryBar` passage

Create a passage in Twine named exactly `StoryBar` and put `{baritem}` commands in it, one per line. The format reads this passage and renders those items instead of the defaults. If the `StoryBar` passage does not exist, the four default items are shown.

```
{baritem "Label" action}
```

| Action | Effect |
| --- | --- |
| `back` | Go back to the previously visited passage |
| `saves` | Open the Save & Load window |
| `settings` | Open the Settings window |
| `menu` | Go to the first passage of the story (start node) |
| `-> "PassageName"` | Go to any passage of your choosing |

Default set:

```
{baritem "Go Back" back}
{baritem "Saves" saves}
{baritem "Settings" settings}
{baritem "Menu" menu}
```

Custom set with a Codex:

```
{baritem "Go Back" back}
{baritem "Saves" saves}
{baritem "Settings" settings}
{baritem "Codex" -> "Codex"}
```

Bar with a conditional item:

```
{baritem "Go Back" back}
{baritem "Saves" saves}
{if $chapter_1_done is true}
{baritem "Journal" -> "Journal"}
{endif}
```

> ⚠️ The `StoryBar` passage is re-rendered on every navigation, so `{if}` conditions update in real time based on the current game state.

**Hiding and showing the bar.** The bar can be hidden on specific passages, for example during cutscenes or on title screens where navigation controls would distract:

```
{bar hide}
{bar show}
```

Place either command anywhere in the passage. The bar state updates immediately when the passage renders.

### Dot indicator

A small glowing dot can be shown on any bar button to signal that its passage has new or updated content. The dot persists across navigations and clears automatically when the player opens that passage.

Call it from a passage `<script>` block:

```js
window.UIBar.setDot('PassageName', true);   // show dot
window.UIBar.setDot('PassageName', false);  // clear manually
```

The passage name must match exactly the name passed to `{baritem}`.

> ⚠️ The dot is styled via `var(--accent)` and needs no extra HTML. It renders as a CSS `::after` pseudo-element on the bar button.

### Go Back

The `back` bar item returns the player to the passage they were on before the current one. It works like a browser back button: each navigation pushes the current passage onto a history stack, and Go Back pops one entry off and navigates to it.

> ⚠️ Go Back does not re-run the previous passage from scratch. It navigates back and re-renders it, so variables set while in that passage are preserved.

The history stack is included in every save and restored fully on load, so Go Back works correctly even after loading a saved game.

> ⚠️ Passages tagged `uibar` are never added to the history stack. A player who opens an overlay screen (Settings, Saves, Journal and so on) and then presses Go Back returns to the story passage they were on before the overlay, not to the overlay itself.
>
> ⚠️ The start passage (title/menu screen) is also excluded from the navigation history, in the same way as `uibar`-tagged passages.

### Settings (built-in, no setup required)

The Settings window opens when the player clicks the Settings bar item. It offers:

- **Font size:** Small (15 px), Normal (18 px), Large (22 px)
- **Font:** Serif (Georgia), Sans-serif (Arial), Dyslexic (OpenDyslexic)
- **Theme:** Light (default) or Dark

All settings are saved automatically in the player's browser (`localStorage`) and restored the next time they open the game.

### Dark mode

When the player selects the Dark theme, the page switches to a dark colour scheme. To make your own CSS respond to dark mode, target `body.dark-mode`:

```css
body.dark-mode .my-custom-element {
  background: #222;
  color: #ddd;
}
```

---

## `uibar` tag — Overlay passages

Tag any Twine passage with `uibar` and it will never enter the navigation history stack. Apply this to overlay screens: Inventory, Journal, Codex, Maps, Hub and any other menu passage.

Inside a `uibar` passage, use this for a back link instead of hard-linking a specific passage:

```html
<a data-action="back">← Back</a>
```

> ⚠️ `data-action="back"` calls `goBack()` correctly regardless of which story passage the player came from. Hard-linking a specific passage breaks if the player reaches the menu from different locations.

Navigation behaviour with `uibar` passages:

- Story passage → Inventory → Back correctly returns to the story passage.
- Navigating between `uibar` screens (Inventory → Journal and so on) does **not** stack in the history.

### Bar item icons (Story Stylesheet)

Bar items render as plain text by default. Add icons with CSS in your Story Stylesheet:

```css
.ui-bar-item[data-baraction="back"]::before { content: "← "; }
.ui-bar-item[data-baraction="saves"]::before { content: "💾 "; }
.ui-bar-item[data-baraction="passage"][data-target="Codex"]::before { content: "📖 "; }
```

---

## Special passages

### `StoryInterface`

Create a passage named `StoryInterface` to add custom interface elements that appear on every page. This passage is parsed once at the start and its contents are added to the page body.

### `StoryBar`

Create a passage named `StoryBar` to customise the bottom bar. See [The bottom bar](#the-bottom-bar-uibar) for syntax and details.

---

## Chapter display

When `$chapter` is set, the header automatically shows the story name followed by the chapter name (`STORY NAME / CHAPTER`).

```
{set $chapter to "The Road North"}
```

The header updates immediately and stays visible across all following passages until `$chapter` changes. Set it to an empty string to clear it.

---

## Save system

### Accessing saves

Click the 💾 **Saves** button in the bottom bar. There are 8 save slots. Each slot shows the passage name and the date of the save.

### Save options

- **Save to slot:** click *Save Here* or *Overwrite* on any slot
- **Load from slot:** click *Load* on a saved slot
- **Delete save:** click *Delete* on a saved slot
- **Save to disk:** download the save as a JSON file
- **Load from disk:** load a previously downloaded save file
- **Delete all:** clear all save slots (requires confirmation)

### What gets saved

- All variables and their current values
- Passage visit history
- Navigation history (the back stack that makes Go Back work after loading a save)
- Current passage location

## Autosave

The format includes a two-mode autosave system, configured in the Story JavaScript panel.

| Mode | Behaviour |
| --- | --- |
| `'always'` (default) | Autosaves on every non-start passage visit |
| `'tagged'` | Autosaves only on passages tagged `autosave` or `bookmark` |

```js
window.example.config.autosave = 'always';
// or
window.example.config.autosave = 'tagged';
```

The autosave writes silently to the Autosave slot. The **Resume Game** button loads the slot with the most recent timestamp, whether that is an autosave or a manual save.

> ⚠️ The start passage (title/menu screen) is automatically excluded from autosave: the format never saves while the player is on it, regardless of the mode. `'always'` mode is therefore safe even if your first passage is a menu screen.
>
> ⚠️ To autosave only at specific story checkpoints, use `'tagged'` mode and add the `autosave` or `bookmark` tag to those passages.

---

## `<details>` popups

The format automatically closes any open `<details>` element when the player clicks outside it. Use `<details>` and `<summary>` natively in passage HTML for popup panels (inventory items, tooltips and so on); no extra JavaScript is needed.

---

## Story JavaScript

The format evaluates the Story JavaScript panel automatically on startup. Use it to configure the format or run custom code.

Common uses:

- Set the autosave mode: `window.example.config.autosave = 'tagged'`
- Define `MeterSystem` meters
- Define custom functions or global variables

---

## Story Stylesheet tips

### Responsive layout

The format includes built-in responsive CSS, so it adapts automatically on smaller screens.

- **≤ 700 px** (phones, small tablets): body padding collapses; font size reduces to 16 px; passage padding and box-shadow are reduced; modal width increases to 95%; save slots stack vertically; `{textbox}` inputs fill the full width; `{button}` gets a larger tap target.
- **≤ 400 px** (small phones): the passage goes edge to edge (no border radius, no padding) to maximise reading area.

> ⚠️ Your Story Stylesheet overrides apply on top of these breakpoints. Any custom CSS you write continues to work.

### Scroll behaviour

Add this to prevent bounce or rubber-band effects at scroll edges:

```css
html, body {
  overscroll-behavior: none;
  scroll-behavior: smooth;
}
```

> ⚠️ Passage navigation always scrolls to the top instantly, regardless of any `scroll-behavior` CSS setting.

### CSS hooks

The format exposes several CSS classes you can target in the Story Stylesheet:

```css
.passage { font-family: 'Your Font', serif; }       /* passage content area */
.passage a { color: var(--accent); }                 /* links inside passages */
.story-button { border: 1px solid var(--accent); }   /* buttons */
.meter-wrap { width: 100%; }                         /* full-width meters */
```

The `--accent` CSS variable is set by the format and follows the player's theme. You can override it:

```css
:root { --accent: #c0392b; }
```

To style a specific passage, add an HTML `class` attribute inside the passage and target it in the stylesheet:

```html
<div class="my-panel">
  Custom styled content here.
</div>
```

```css
.my-panel { background: rgba(0,0,0,0.3); padding: 1em; }
body.dark-mode .my-panel { background: #1a1a1a; color: #ddd; }
```

---

## Common mistakes

### Autosave on the title/menu passage

The start passage is automatically excluded from autosave, and the format never saves while the player is on it. To be cautious with `'always'` mode, switch to `'tagged'` mode and add the `autosave` tag only to story passages, not to the title screen.

### Go Back with paged content

If you use `{if $page is 1}` / `{if $page is 2}` and so on to show different content within the same passage, it is wiser not to enable Go Back on those passages. The history stack records every navigation, including the button presses that change `$page`, so Go Back undoes a page turn rather than returning to the previous passage. Paged content needs careful guarding of its variables.

One way to handle this is **visit-based paging** instead of a `$page` variable. Go Back does not increment the visit counter, so `{if visited "PassageName" is 1}` / `{if visited "PassageName" is 2}` always reflect the correct page on a back-navigation, and the right block re-renders automatically.

```
:: My Passage

{if visited "My Passage" is 1}
Page one content.
[[Next page->My Passage]]
{endif}

{if visited "My Passage" is 2}
Page two content.
[[Next page->My Passage]]
{endif}
```

> ⚠️ Visit-based paging only goes forward. If the player uses Go Back from within a paged passage, it re-renders the current page rather than stepping back one page. This is consistent, but means the paging is one-directional.

### Multiple `{if}` blocks instead of `{elseif}`

If a `{set}` inside one `{if}` block changes a variable, the next `{if}` block in the same passage already sees the updated value. Use `{if}` / `{elseif}` / `{endif}` when your conditions concern the same variable.

Wrong: the second `{if}` sees `$x` after it was changed.

```
{if $x is 1}{set $x to 2}{endif}
{if $x is 2}This always shows!{endif}
```

Correct:

```
{if $x is 1}First option
{elseif $x is 2}Second option
{endif}
```

### Spaces inside macro syntax

`{set $name to "Alice"}` works. `{ set $name to "Alice" }` or `{set  $name  to  "Alice"}` with extra spaces does not parse correctly.

### Trailing space before the closing `}` in buttons

`{button "Continue" -> "Chapter 2"}` works. `{button "Continue" -> "Chapter 2" }` with a space before the `}` does not.

### Temporary variables and saves

`_` variables are not saved. If a player saves and then reloads, all `_` variables are lost. Use `$` variables for anything that must survive a save/load cycle.

### Radio button values are strings

Values set by `{radio}` are always stored as strings. Always compare with quotes: `{if $class is "warrior"}`, not `{if $class is warrior}`.

---

## Tips & rules

- Variable names must start with `$` (story) or `_` (temporary) and can contain only letters, numbers and underscores.
- String values must be in quotes: `{set $name to "Alice"}`.
- Numeric values don't need quotes: `{set $age to 25}`.
- Boolean values are lowercase: `{set $flag to true}` or `{set $flag to false}`.
- Conditionals are processed in order, so put more specific conditions first.
- Math works in `{set}`: `+`, `−`, `*`, `/` and `()` for grouping.
- Radio button values are always stored as strings; compare with quotes.
- The `default` keyword on a radio button ensures the variable always has a value.
- Nested `{if}` blocks are supported.
- Temporary variables (`_varName`) clear on navigation and are **not** saved.
- Autosave mode is set in Story JavaScript: `window.example.config.autosave = 'always'` or `'tagged'`.
- Saves are namespaced per story title, so different stories never share save slots.
- Tag overlay passages (Inventory, Codex and so on) with `uibar` to keep them out of the history stack.
- Use `data-action="back"` links in `uibar` passages.
