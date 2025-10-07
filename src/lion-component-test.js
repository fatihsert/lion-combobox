import { LitElement, html, css } from "lit";
import "@webcomponents/scoped-custom-element-registry";

import "./my-element.js";

const logo = new URL("../assets/open-wc-logo.svg", import.meta.url).href;

class LionComponentTest extends LitElement {
  static properties = {
    header: { type: String },
  };

  static styles = css`
    :host {
      background-color: var(--lion-component-test-background-color);
      display: flex;
      justify-content: center;
      align-items: center;
      height: 300px;
    }

    main {
      margin-top: 500px;
      width: 300px;
      height: 300px;
      padding: 100px;
      border: 1px solid #ccc;
    }

    .logo {
      margin-top: 36px;
      animation: app-logo-spin infinite 20s linear;
    }

    @keyframes app-logo-spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    .app-footer {
      font-size: calc(12px + 0.5vmin);
      align-items: center;
    }

    .app-footer a {
      margin-left: 5px;
    }
  `;

  constructor() {
    super();
    this.header = "My app";
  }

  render() {
    return html`
      <main>
        <my-element></my-element>
      </main>
    `;
  }
}

customElements.define("lion-component-test", LionComponentTest);
