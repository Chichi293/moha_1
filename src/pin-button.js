const UNPINNED_SVG = `
<svg class="icon-svg unpinned" height="24" width="24" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
  <path d="M10.1221 3.13782C10.7326 1.91683 12.3599 1.65275 13.3251 2.61804L17.382 6.67486C18.3472 7.64015 18.0832 9.26743 16.8622 9.87793L13.4037 11.6072C13.0751 11.7715 12.8183 12.0506 12.6818 12.3917L11.2459 15.9817C10.9792 16.6482 10.1179 16.825 9.61027 16.3174L7 13.7071L3.70711 17H3V16.2929L6.29289 13L3.68262 10.3897C3.17498 9.88209 3.35177 9.02078 4.01834 8.75415L7.60829 7.31817C7.94939 7.18173 8.22855 6.92486 8.39285 6.59628L10.1221 3.13782ZM12.618 3.32514C12.1354 2.8425 11.3217 2.97454 11.0165 3.58504L9.28727 7.04349C9.01345 7.59113 8.54818 8.01925 7.97968 8.24665L4.38973 9.68263L10.3174 15.6103L11.7534 12.0203C11.9808 11.4518 12.4089 10.9866 12.9565 10.7127L16.415 8.9835C17.0255 8.67826 17.1575 7.86461 16.6749 7.38197L12.618 3.32514Z"/>
</svg>`;

const PINNED_SVG = `
<svg class="icon-svg pinned" height="24" width="24" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
  <path d="M2.85355 2.14645C2.65829 1.95118 2.34171 1.95118 2.14645 2.14645C1.95118 2.34171 1.95118 2.65829 2.14645 2.85355L6.896 7.60309L4.01834 8.75415C3.35177 9.02078 3.17498 9.88209 3.68262 10.3897L6.29289 13L3 16.2929V17H3.70711L7 13.7071L9.61027 16.3174C10.1179 16.825 10.9792 16.6482 11.2459 15.9817L12.3969 13.104L17.1464 17.8536C17.3417 18.0488 17.6583 18.0488 17.8536 17.8536C18.0488 17.6583 18.0488 17.3417 17.8536 17.1464L2.85355 2.14645ZM11.6276 12.3347L10.3174 15.6103L4.38973 9.68263L7.66531 8.3724L11.6276 12.3347ZM12.9565 10.7127C12.9294 10.7263 12.9026 10.7403 12.8761 10.7548L13.6202 11.4989L16.8622 9.87793C18.0832 9.26743 18.3473 7.64015 17.382 6.67486L13.3251 2.61804C12.3599 1.65275 10.7326 1.91683 10.1221 3.13783L8.5011 6.37977L9.24523 7.1239C9.25971 7.09739 9.27373 7.07059 9.28728 7.04349L11.0165 3.58504C11.3218 2.97454 12.1354 2.8425 12.618 3.32514L16.6749 7.38197C17.1575 7.86461 17.0255 8.67826 16.415 8.98351L12.9565 10.7127Z"/>
</svg>`;

const STYLES = `
:host {
  display: inline-block;

  --button-background-color: #ffffff;
  --button-border-color: #d1d1d1;
  --button-radius: 8px;
  --button-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
  --button-pinned-background-color: #e1e1e1;
  --button-pinned-border-color: #a1a1a1;
  --button-hover-border-color: #4a4a4a;
  --button-hover-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  --button-unpinned-hover-background-color: #f3f3f3;
  --button-pinned-hover-background-color: #cacaca;
  --icon-size: 40px;
  --icon-margin: 4px;
  --svg-fill-color: #5a5a5a;
  --svg-size: 24px;
  --svg-margin: 8px;
  --svg-hover-fill-color: #404040;
}

@media (prefers-color-scheme: dark) {
  :host {
    --button-background-color: #1e1e1e;
    --button-border-color: #3c3c3c;
    --button-shadow: 0 1px 3px rgba(255, 255, 255, 0.12), 0 3px 8px rgba(0, 0, 0, 0.6);
    --button-pinned-background-color: #333333;
    --button-pinned-border-color: #555555;
    --button-hover-border-color: #cfcfcf;
    --button-hover-shadow: 0 2px 6px rgba(255, 255, 255, 0.16), 0 6px 12px rgba(0, 0, 0, 0.6);
    --button-unpinned-hover-background-color: #2a2a2a;
    --button-pinned-hover-background-color: #3d3d3d;
    --svg-fill-color: #cfcfcf;
    --svg-hover-fill-color: #ffffff;
  }
}

:host([hidden]) {
  display: none !important;
}

.icon {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: var(--icon-size);
  height: var(--icon-size);
  margin: var(--icon-margin);
  padding: var(--svg-margin);
  background-color: var(--button-background-color);
  border: 1px solid var(--button-border-color);
  border-radius: var(--button-radius);
  box-shadow: var(--button-shadow);
  cursor: pointer;
  color: inherit;
  font: inherit;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    box-shadow 0.2s;
}

.icon:hover {
  background-color: var(--button-unpinned-hover-background-color);
  border-color: var(--button-hover-border-color);
  box-shadow: var(--button-hover-shadow);
}

.icon[data-pinned="true"] {
  background-color: var(--button-pinned-background-color);
  border-color: var(--button-pinned-border-color);
}

.icon[data-pinned="true"]:hover {
  background-color: var(--button-pinned-hover-background-color);
  border-color: var(--button-hover-border-color);
}

.icon:focus-visible {
  outline: 2px solid var(--button-hover-border-color);
  outline-offset: 2px;
}

.icon-svg {
  width: var(--svg-size);
  height: var(--svg-size);
  fill: var(--svg-fill-color);
  transition:
    fill 0.2s,
    opacity 0.2s;
  pointer-events: none;
}

.icon:hover .icon-svg {
  fill: var(--svg-hover-fill-color);
}

.icon-svg.pinned { display: none; }
.icon[data-pinned="true"] .icon-svg.pinned { display: block; }
.icon[data-pinned="true"] .icon-svg.unpinned { display: none; }
`;

class PinButton extends HTMLElement {
  static get observedAttributes() {
    return ['pinned', 'hidden'];
  }

  #button;
  #initialized = false;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>${STYLES}</style>
      <button class="icon" type="button" part="button">
        ${UNPINNED_SVG}
        ${PINNED_SVG}
      </button>
    `;
    this.#button = root.querySelector('.icon');
  }

  connectedCallback() {
    this.#upgradeProperty('pinned');
    this.#upgradeProperty('hidden');
    this.#button.addEventListener('click', this.#onClick);
    this.#sync();
    this.#initialized = true;
  }

  disconnectedCallback() {
    this.#button.removeEventListener('click', this.#onClick);
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;

    if (name === 'pinned') {
      this.#sync();
      if (this.#initialized) {
        const type = newValue !== null ? 'pin' : 'unpin';
        this.dispatchEvent(new CustomEvent(type, { bubbles: true, composed: true }));
        this.dispatchEvent(new CustomEvent('change', {
          bubbles: true,
          composed: true,
          detail: { pinned: this.pinned },
        }));
      }
    }

    if (name === 'hidden' && this.#initialized) {
      this.dispatchEvent(new CustomEvent('visibilitychange', {
        bubbles: true,
        composed: true,
        detail: { hidden: this.hidden },
      }));
    }
  }

  get pinned() {
    return this.hasAttribute('pinned');
  }

  set pinned(value) {
    if (value) this.setAttribute('pinned', '');
    else this.removeAttribute('pinned');
  }

  toggle() {
    this.pinned = !this.pinned;
  }

  #sync() {
    const isPinned = this.pinned;
    this.#button.dataset.pinned = String(isPinned);
    this.#button.setAttribute('aria-pressed', String(isPinned));
    this.#button.setAttribute('aria-label', isPinned ? 'Unpin' : 'Pin');
    this.#button.setAttribute('title', isPinned ? 'Unpin' : 'Pin');
  }

  #onClick = () => {
    this.toggle();
  };

  #upgradeProperty(prop) {
    if (Object.prototype.hasOwnProperty.call(this, prop)) {
      const value = this[prop];
      delete this[prop];
      this[prop] = value;
    }
  }
}

if (!customElements.get('pin-button')) {
  customElements.define('pin-button', PinButton);
}

export { PinButton };
