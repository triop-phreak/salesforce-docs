---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46d583b88dada426c0f423363ab98e52d0a5a6c9f65ab288b938b468632bcdd4
title: Work with Custom Elements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-use-custom-elements.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-use-custom-elements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6aede6fc011dcbbce1ae5666f325a0ad5b191f0f6c3104d66d655f7e6a475a79
products:
  - Salesforce Platform
---
# Work with Custom Elements

Third-party web components are [web components](https://developer.mozilla.org/en-US/docs/Web/API/Web_components) that you can create using `customElements.define()`, resulting in custom elements you can reuse in an LWC app. You don't need to use custom elements with LWC unless you're working with third-party web components. When you implement a third-party web component in LWC, we recommend that you refer to that component's documentation for usage information. For the purpose of this article, custom elements and third-party web components are interchangeable.

**note:** [Lightning Web Security (LWS) must be enabled](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-enable.html) in the Salesforce org because Lightning Locker doesn’t support third-party web components.

A custom element must follow these characteristics.

- Define a component class that extends `HTMLElement`.
- Register the custom element within the `CustomElementRegistry` using [`customElements.define(name, constructor)`](https://developer.mozilla.org/en-US/docs/Web/API/CustomElementRegistry/define). The `name` must contain a hyphen and be unique on a page.

Using a `<template>` tag in your custom element is optional. You can create a `<template>` tag using `document.createElement("template");`. You can't use a nested `<template>` tag in your LWC HTML template.

To keep your custom element separate and maintainable, you can define and register the custom element in several ways.

- In the LWC JavaScript file before the LWC component class definition
- In a separate JavaScript file within the LWC bundle

## Define the Custom Element

Third-party web components contain a custom element definition, which extends the [HTMLElement class](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement). The custom element definition describes how to show the element and what to do when the element is added or removed.

The [HTML specification](https://html.spec.whatwg.org/multipage/custom-elements.html#custom-element-conformance) states that the constructor is used to set up initial state, default values, event listeners, and a shadow root.

```javascript
class MyCustomElement extends HTMLElement {
  constructor() {
    super();
    // Custom element created
  }
  connectedCallback() {
    // Element is added to document
  }
  disconnectedCallback() {
    // Element is removed from the document
  }
  static get observedAttributes() {
    return [
      // Array of attribute names to monitor for changes
    ];
  }
  attributeChangedCallback(name, oldValue, newValue) {
    // One of attributes listed above is modified
  }
  adoptedCallback() {
    // Element is moved to a new document
  }
}
// Registers the element
customElements.define("my-custom-element", MyCustomElement);
```

The third-party web component behavior is described in [lifecycle callbacks](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements#using_the_lifecycle_callbacks), such as in `connectedCallback()` or `disconnectedCallback()`.

- `constructor()`-Called when the custom element is initialized. To establish the prototype chain, the constructor must call `super()` first and can specify any pre-rendering processes like setting the content of the shadow. The constructor sets up the initial state and default values, and registers event listeners. The constructor also attaches a shadow root to the custom element using `this.attachShadow()`.
- `connectedCallback()`-Invoked when the custom element is connected to the DOM.
- `disconnectedCallback()`-Invoked when the custom element is disconnected from the DOM.
- `observedAttributes()`-Returns an array of attributes to observe.
- `attributeChangedCallback()`-Invoked when an attribute is added, removed, or changed. Specify the attributes to observe in `observeAttributes()`.
- `adoptedCallback()`-Invoked when the custom element is moved to a new document.

## Attach a Shadow Root to A Custom Element

A custom element attaches a shadow root to its internals using the [`attachShadow()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/attachShadow) Web API method, which specifies one of these encapsulation modes-`open` or `closed`. Using open mode, third-party custom elements can use `appendChild` to append HTML tags like `<div>` and `<style>` to its shadow root. They can also use `adoptedStyleSheets` and other Web APIs on the shadow root.

```javascript
constructor() {
  // Always call super first in constructor
  super();
  const shadow = this.attachShadow({ mode: "open" });
  const div = document.createElement("div");
  shadow.appendChild(div);
}
```

The custom element renders like this in the DOM.


```html
<my-custom-element>
  #shadow-root (open)
  |  <div></div>
</my-custom-element>
```

In closed mode, JavaScript access to the shadow DOM tree is blocked and `shadowRoot` returns null. A custom element can append HTML tags using the [`ShadowRoot.innerHTML`](https://developer.mozilla.org/en-US/docs/Web/API/ShadowRoot/innerHTML) property.

**note:** To create a custom element in closed mode, save the reference to the shadow root with a different variable, such as `shadow` or `__shadow`.

```javascript
constructor() {
  // Always call super first in constructor
  super();
  this._shadow = this.attachShadow({ mode: 'closed' });
  this._shadow.innerHTML = "<div></div>";
  }
```

Despite its name, closed mode doesn't completely block access to a custom element's shadow root. For example, a custom element can query a tag in a closed shadow root and update its internals.

```javascript
constructor() {
  // Always call super first in constructor
  super();
  this._shadow = this.attachShadow({ mode: 'closed' });
  this._shadow.innerHTML = "<div></div>";
}

connectedCallback() {
  this._shadow.querySelector('div').textContent = "Hello closed mode";
}
```

The custom element renders like this in the DOM.


```html
<my-custom-element>
  #shadow-root (closed)
  |  <div>Hello closed mode</div>
</my-custom-element>
```

For more information, see [_MDN Web Docs_: Element.shadowRoot and the "mode" option](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM#element.shadowroot_and_the_mode_option).

## Define and Register a Custom Element

To create the internal shadow DOM structure, a custom element can append content using `.innerHTML` or DOM APIs such as `createElement()` and `appendChild()`. This example defines the custom element outside of the LWC component class.

```javascript
//myComponent.js
import { LightningElement } from "lwc";

// Define and register the element
customElements.define(
  "my-custom-element",
  class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "closed" }).innerHTML = "<div>Custom Element Constructor</div>";
    }
  },
);

export default class MyComponent extends LightningElement {
  greeting = "World";
}
```

To work with the custom element's attributes and children, use `connectedCallback()` or `renderedCallback()` instead. For example, if you're creating elements and setting attributes on them, defer them to one of the lifecycle callbacks and use `attributeChangedCallback()` to define a callback when the attribute is changed. For more information, see the [custom element specification](https://html.spec.whatwg.org/multipage/custom-elements.html#custom-element-conformance).

## Use the Custom Element in LWC

Use the custom element in your LWC template with the `lwc:external` directive.

```html
<!-- myComponent.html -->
<template>
  <div class="slds-var-m-around_medium">Hello, {greeting}!</div>
  <my-custom-element lwc:external></my-custom-element>
</template>
```

## Import A Custom Element Within the Component Bundle

If you define and register a custom element in a separate JavaScript file within a component bundle, import the JavaScript file in your LWC JavaScript file. For example, define and register the custom element in a JavaScript file `myCustomElement.js` in the `myComponent` component bundle that follows this folder structure.

```ascii
main/default/lwc/myComponent
   ├──myComponent.html
   ├──myComponent.js
   ├──myComponent.js-meta.xml
   └──myCustomElement.js
```

In the `myCustomElement.js` file, define and register the custom element.

```javascript
// myCustomElement.js
class MyCustomElement extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "closed" }).innerHTML = "<div>Hello Custom Element</div>";
  }
}

// Registers the element
customElements.define("my-custom-element", MyCustomElement);
```

To import the JavaScript file from your Lightning web component, use the `import` syntax.

```javascript
// myComponent.js
import { LightningElement } from "lwc";
import "./myCustomElement";

export default class MyComponent extends LightningElement {}
```

In the HTML template file, create an instance of your custom element using `lwc:external`.

```html
<!-- myComponent.html -->
<template>
  <my-custom-element lwc:external></my-custom-element>
</template>
```

## Example: Create a Custom Element that Increments a Button Label

Here's an example to demonstrate the structure of a custom element. The example creates a button that increments the counter on its label when pressed.

```javascript
//myCounterButton.js
import { LightningElement } from "lwc";

class MyCounter extends HTMLElement {
  count = 0;
  handler = () => {
    this.count++;
    this._shadow.firstElementChild.innerHTML = this.count;
  };
  shadow = null;
  constructor() {
    super();
    this._shadow = this.attachShadow({ mode: "closed" });
    this._shadow.innerHTML = `Button:<button>${this.count}</button>`;
  }
  connectedCallback() {
    this._shadow.firstElementChild.addEventListener("click", this.handler);
  }
  disconnectedCallback() {
    this._shadow.firstElementChild.removeEventListener("click", this.handler);
  }
}
customElements.define("my-counter", MyCounter);
export default class MyCounterButton extends LightningElement {}
```

To use the custom element in LWC, add it to your template using the `lwc:external` directive.

```html
<!-- myCounterButton.html -->
<template>
  <my-counter lwc:external></my-counter>
</template>
```

The component renders in the DOM like this. The button label `${this.count}` is incremented each time it's clicked.


```html
<my-counter-button>
    <my-counter>
      #shadow-root (closed)
      |  "Button:"
      |  <button>0</button>
    </my-counter>
</my-counter-button>
```

## Example: Increment a Button with Attribute Change Callback

This example is similar to the previous example, but it watches the custom element's `count` attribute, using `attributeChangedCallback()` to define a callback when the attribute is changed.

```javascript
//myCounterWithCallback.js
import { LightningElement } from "lwc";

customElements.define(
  "my-counter",
  class MyCounter extends HTMLElement {
    constructor() {
      super();
      this._shadow = this.attachShadow({ mode: "closed" });
    }

    get count() {
      return this.getAttribute("count");
    }

    set count(val) {
      this.setAttribute("count", val);
    }

    connectedCallback() {
      this.renderButton();
      let btn = this._shadow.querySelector("#btn");
      btn.addEventListener("click", this.increment.bind(this));
    }

    static get observedAttributes() {
      return ["count"];
    }

    attributeChangedCallback(prop, oldVal, newValue) {
      if (prop === "count") {
        this.renderButton();
        let btn = this._shadow.querySelector("#btn");
        btn.addEventListener("click", this.increment.bind(this));
        // do something else
      }
    }

    increment() {
      this.count++;
    }

    renderButton() {
      this._shadow.innerHTML = `
        <button id="btn">${this.count}</button>
      `;
    }
  },
);

export default class extends LightningElement {}
```

Add the custom element tag to your LWC template.

```html
<!-- myCounterWithCallback.html -->
<template>
  <my-counter count="0" lwc:external></my-counter>
</template>
```

## Example: Generate a Square with Random Attributes

This example is adapted from the [MDN lifecycle callbacks article](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements#lifecycle_callbacks). It uses a `<custom-square>` custom element that's defined and registered in a separate `customSquare.js` JavaScript file within the same `myCustomSquare` component bundle.

```ascii
main/default/lwc/myCustomSquare
   ├──myCustomSquare.html
   ├──myCustomSquare.js
   ├──myCustomSquare.js-meta.xml
   └──customSquare.js
```

The `customSquare.js` file creates a class for the custom element and registers it using `customElements.define("custom-square", Square);`. It also exports the `random` function, so that the `myCustomSquare` component can import and use it.

```javascript
// customSquare.js
class Square extends HTMLElement {
  // Specify observed attributes so that
  // attributeChangedCallback will work
  static get observedAttributes() {
    return ["color", "size"];
  }

  constructor() {
    // Always call super first in constructor
    super();

    this._shadow = this.attachShadow({ mode: "closed" });
    this._shadow.innerHTML = `<style></style><div></div>`;
  }

  connectedCallback() {
    console.log("Custom square element added to document.");
    this.updateStyle();
  }

  disconnectedCallback() {
    console.log("Custom square element removed from document.");
  }

  adoptedCallback() {
    console.log("Custom square element moved to new document.");
  }

  attributeChangedCallback(name, oldValue, newValue) {
    console.log("Custom square element attributes changed.");
    this.updateStyle();
  }

  updateStyle() {
    this._shadow.querySelector("style").textContent = `
      div {
        width: ${this.getAttribute("size")}px;
        height: ${this.getAttribute("size")}px;
        background-color: ${this.getAttribute("color")};
      }
    `;
  }
}

customElements.define("custom-square", Square);

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

export { random };
```

The `myCustomSquare.js` file contains the button click handlers to add, update, and remove the custom square from the DOM. The JavaScript initializes the custom attributes and updates these attributes on the custom element. It also imports the `random` function from the `customSquare.js` file that defines and registers the custom element.

```javascript
// myCustomSquare.js
import { LightningElement, api } from "lwc";
import { random } from "./customSquare";

export default class MyCustomSquare extends LightningElement {
  // Initialize square attributes
  size = 100;
  color = "red";
  showSquare = false;

  // Initialize disabled property for buttons
  buttonDisabled = true;

  handleAdd() {
    // Add a custom square element to the DOM
    this.showSquare = true;

    // Enable the buttons for
    // interacting with the custom square
    this.buttonDisabled = false;
  }

  handleUpdate() {
    // Randomly update square's attributes
    this.size = random(50, 200);
    this.color = `rgb(${random(0, 255)}, ${random(0, 255)}, ${random(0, 255)})`;
  }

  handleRemove() {
    // Remove the square
    this.showSquare = false;
    this.buttonDisabled = true;
  }
}
```

**important:** We don’t recommend using JavaScript to manipulate the DOM. It's better to use [HTML directives](https://developer.salesforce.com/docs/platform/lwc/reference/reference-directives.md) to write declarative code. This example uses `lwc:if` to conditionally display the custom element instead of using `appendChild` and `removeChild`. Using the conditional directive also triggers the `disconnectedCallback` and `connectedCallback` lifecycle callbacks for the custom element.

Add the buttons to the `myCustomSquare` HTML template file.


```html
<template>
  <lightning-card title="ComponentJavaScriptFile" icon-name="custom:custom14">
    <div class="slds-var-m-around_medium">
      <lightning-button onclick={handleAdd} label="Add custom-square to DOM"></lightning-button>
      <lightning-button onclick={handleUpdate} disabled={buttonDisabled} label="Update attributes">
      </lightning-button>
      <lightning-button onclick={handleRemove} disabled={buttonDisabled} label="Remove custom-square from DOM">
      </lightning-button>
      <template lwc:if={showSquare}>
        <custom-square lwc:external 
          size={size}
          color={color}></custom-square>
      </template>
    </div>
  </lightning-card>
</template>
```

**See Also**

- [Custom Elements - Reusable Web Components](https://web.dev/custom-elements-v1)
