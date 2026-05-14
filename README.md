# Pin Button

A small, reusable **Web Component** that lets users mark something as pinned or unpinned. Drop it into any panel, toolbar, card, or dashboard widget.

Zero dependencies. No build step. Works in any modern browser.

## Quick start

```bash
# Clone and serve any static-file server. Examples:
npx serve .
# or
python -m http.server 8000
```

Open `index.html` in the browser.

## Usage

```html
<script type="module" src="./src/pin-button.js"></script>

<pin-button></pin-button>
<pin-button pinned></pin-button>
```

```js
const btn = document.querySelector('pin-button');

btn.pinned = true;   // set programmatically
btn.toggle();        // flip
btn.hidden = true;   // hide cleanly (no gap)

btn.addEventListener('pin',   () => console.log('pinned'));
btn.addEventListener('unpin', () => console.log('unpinned'));
btn.addEventListener('change', (e) => console.log(e.detail.pinned));
btn.addEventListener('visibilitychange', (e) => console.log(e.detail.hidden));
```

## API

### Attributes
| Attribute | Description |
|-----------|-------------|
| `pinned`  | Presence = pinned state. Toggleable. |
| `hidden`  | Standard HTML attribute. Hides the button with no layout gap. |

### Properties
| Property | Type    | Description |
|----------|---------|-------------|
| `pinned` | boolean | Reflects the `pinned` attribute. |
| `hidden` | boolean | Reflects the `hidden` attribute. |

### Methods
| Method     | Description |
|------------|-------------|
| `toggle()` | Flips between pinned and unpinned. |

### Events
| Event              | When |
|--------------------|------|
| `pin`              | The button transitions to pinned. |
| `unpin`            | The button transitions to unpinned. |
| `change`           | Either transition — `detail.pinned: boolean`. |
| `visibilitychange` | `hidden` attribute changes — `detail.hidden: boolean`. |

Events do **not** fire for the initial state set via HTML attribute.
Hover does **not** fire any events — it is purely cosmetic.

## Requirements coverage

| # | Requirement         | How |
|---|---------------------|-----|
| 1 | Visibility Control  | Standard `hidden` attribute / property. `:host([hidden]) { display: none }` removes it from layout. `visibilitychange` event fires on each transition. |
| 2 | Pin / Unpin         | `pinned` attribute/property, `toggle()` method, click handling, distinct `pin` and `unpin` events. |
| 3 | Hover Responsiveness | CSS `:hover` adjusts background, border, shadow, and SVG fill. No state changes, no events. |
| 4 | Theme Compatibility | `@media (prefers-color-scheme: dark)` inside Shadow DOM. Switches live with the OS — no reload, no config. |

## Theming hooks (optional)

All visual values are CSS custom properties on `:host`. Override them from outside if you want to skin the component:

```css
pin-button {
  --button-radius: 12px;
  --icon-size: 36px;
  --svg-fill-color: tomato;
}
```

See [src/pin-button.js](src/pin-button.js) for the full list (matches the design spec).

## Files

- [src/pin-button.js](src/pin-button.js) — the component (single file, ~180 LOC).
- [index.html](index.html) — interactive demo + event log.
- [documents/](documents/) — original business requirements and design tokens.

## Accessibility

- Renders a real `<button type="button">` inside Shadow DOM → keyboard-focusable, supports Enter/Space natively.
- `aria-pressed` reflects pin state.
- `aria-label` and `title` switch between "Pin" / "Unpin".
- Visible focus ring via `:focus-visible`.
