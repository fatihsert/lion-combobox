import { html, LitElement } from "lit";

import { ScopedElementsMixin } from "@open-wc/scoped-elements/lit-element.js";
import { LionCombobox } from "@lion/ui/combobox.js";
import { LionOption } from "@lion/ui/listbox.js";

class MyElement extends ScopedElementsMixin(LitElement) {
  static get scopedElements() {
    return {
      "lion-combobox": LionCombobox,
      "lion-option": LionOption,
    };
  }

  render() {
    return html`
      <h3>lion combobox with modelValue without autocomplete</h3>
      <lion-combobox
        name="search"
        label="Search"
        .modelValue=${"Cherry"}
        autocomplete="list"
      >
        <lion-option .choiceValue="${"Apple"}">Apple</lion-option>
        <lion-option .choiceValue="${"Banana"}">Banana</lion-option>
        <lion-option .choiceValue="${"Cherry"}">Cherry</lion-option>
      </lion-combobox>
      <br />
      <br />
      <hr />
      <br />
      <br />
      <h3>lion combobox with modelValue with autocomplete</h3>
      <lion-combobox
        name="search"
        label="Search"
        .modelValue=${"Cherry"}
        autocomplete="list"
      >
        <lion-option .choiceValue="${"Apple"}">Apple</lion-option>
        <lion-option .choiceValue="${"Banana"}">Banana</lion-option>
        <lion-option .choiceValue="${"Cherry"}">Cherry</lion-option>
      </lion-combobox>
    `;
  }
}

customElements.define("my-element", MyElement);
