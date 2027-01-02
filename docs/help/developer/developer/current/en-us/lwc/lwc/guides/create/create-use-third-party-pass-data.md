---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b35b27a7b37c06c0939c919418d0aa285a721e3563fe0778e0641d6fd1a21cbf
title: Pass Data to a Custom Element
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-use-third-party-pass-data.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-use-third-party-pass-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c23640832b1482f6d71dcb4f1308e1ec0bd50ac1377b7e6336e96dc0ab370963
products:
  - Salesforce Platform
---
# Pass Data to a Custom Element

Custom elements are the building blocks of third-party web components. Pass data to a custom element using an attribute, property, or the [`lwc:spread` directive](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-spread-properties.md). When passing data, LWC sets the data as attributes by default, and sets properties only if they exist.

The constructor that initializes your shadow content using `this.attachShadow({ mode: 'closed' })` is only invoked once. Consider these guidelines when working with an attribute or property.

## Pass Data Using An Attribute

After a third-party web component is rendered, attribute changes are ignored. To observe attributes and ensure the third-party web component renders your changes, use the `observedAttributes()` static getter and `attributeChangedCallback()` method. The `attributeChangedCallback()` callback runs when an observed attribute is changed. To handle serializing and deserializing of the attribute data, use a getter and setter such as in this example.

```javascript
class extends HTMLElement {
    static observedAttributes = ["myAttr"];
    attributeChangedCallback(attr, oldVal, newVal) {
      if (attrName === "myAttr") {
        this.shadow.getElementById("myElement").myAttr = newVal === "true";
      }
    }
    set myAttr(bool) {
      this.setAttribute("myAttr", bool.toString());
    }
    get myAttr() {
      return this.getAttribute("myAttr") === "true";
    }
}
```

See [an example](https://developer.salesforce.com/docs/platform/lwc/guide/create-use-custom-elements.md) that increments a button with an attribute change.

## Pass Data Using Properties

To work with properties, use a getter and setter.

```javascript
class extends HTMLElement {
  _message = 'Hello';
  set message(value) {
    this._message = value;
  }
  get message() {
    return this._message;
  }
}
```

For example, you have a custom element with a property that's passed to the custom element using the [`lwc:spread` directive](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-spread-properties.md).


```html
<!-- myMessage.html -->
<template>
  <c-message lwc:external lwc:spread={props}></c-message>
</template>
```

The custom element displays a button. To add an event listener to the button, use `addEventListener()`.

```javascript
// myMessage.js
import { LightningElement } from "lwc";

customElements.define(
  "c-message",
  class extends HTMLElement {
    constructor() {
      super();
      this.shadow = this.attachShadow({ mode: "closed" });
      this.shadow.innerHTML = `<button>click</button>`;
      this.shadow.querySelector("button").addEventListener("click", (event) => {
        console.log(`message: ${this.message}`);
      });
    }

    set message(value) {
      this._message = value;
    }
    get message() {
      return this._message;
    }
  },
);

export default class MyMessage extends LightningElement {
  props = {
    message: "Hello custom element",
  };
}
```

## Pass Data to a Child Component

Consider a parent component that contains a child component that defines a custom element. Pass the properties to a child component using the [`lwc:spread` directive](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-spread-properties.md).


```html
<!-- myApp.html -->
<template>
  <c-cmp lwc:spread={myProps}></c-cmp>
</template>
```

Use an object with key-value pairs.

```javascript
// myApp.js
import { LightningElement } from "lwc";

export default class MyApp extends LightningElement {
  myProps = {
    name: "Guest",
    greeting: "Hello",
  };
}
```

In your child component, create an instance of the custom element.

```html
<!-- myCmp.html -->
<template>
  <c-custom-el lwc:external> {greeting}, {name} </c-custom-el>
</template>
```

Call the `constructor()` in your JavaScript and expose your properties to the parent component.

```javascript
// myCmp.js
import { LightningElement, api } from "lwc";

customElements.define(
  "c-custom-el",
  class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "closed" }).innerHTML = "<slot></slot>";
    }
  },
);
export default class MyCmp extends LightningElement {
  @api name;
  @api greeting;
}
```

The custom element renders like this.


```html
<my-app>
  #shadow-root (open)
  |  <my-cmp> 
  |    #shadow-root (open) 
  |    |  <c-custom-el>
  |    |    #shadow-root (closed)
  |    |    | Hello, Guest
  |    |  </c-custom-el>
  |  </my-cmp>
</my-app>
```

## Pass Markup to a Slot in the Custom Element

Passing markup to a slot in a third-party web component behaves similarly to [a slot in an LWC component](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-slots.md).

**note:** Slotting implementation for synthetic shadow is not supported in third-party web components.

Consider a third-party web component with some markup.

```javascript
customElements.define(
  "c-custom-slot",
  class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "closed" }).innerHTML = `
    <h1>My title</h1>
    <div>
        <p>Some content here</p>
    </div>
    <slot></slot>
    `;
    }
  },
);
```

The following slotted content appears in the `<slot>` element.

```html
<template>
  <c-custom-slot lwc:external>
    <div class="slotted">slot content</div>
  </c-custom-slot>
</template>
```

The component renders in the DOM like this.


```html
<c-custom-slot>
  #shadow-root (closed)
  |  <h1>My title</h1>
  |  <div><p>Some content here</p></div>
  |  <slot>
  |    <div class="slotted">slot content</div>
  |  </slot>
</c-custom-slot>
```

Similarly, you can use a named slot like this.

```javascript
// mySlot.js
import { LightningElement, api } from "lwc";

customElements.define(
  "c-slotting",
  class extends HTMLElement {
    constructor() {
      super();
      this.shadow = this.attachShadow({ mode: "closed" });
      this.shadow.innerHTML = `<slot name="myslot"></slot>`;
    }
  },
);
export default class MySlot extends LightningElement {}
```

Include the named slot in your markup.

```html
<!-- mySlot.html -->
<c-slotting lwc:external>
  <p>slotted incorrectly</p>
  <p slot="myslot">slotted correctly</p>
</c-slotting>
```

The component renders in the DOM like this.


```html
<my-slot>
  #shadow-root (open)
  |  <c-slotting>
  |    #shadow-root (closed)
  |    |  <p>slotted incorrectly</p>
  |    |  <p slot="myslot">slotted correctly</p>
  |  </c-slotting>
</my-slot>
```

In native shadow components, slotted content is preserved in top-level `CustomElementConstructor` elements.

For example, this top-level `<slot>` element in an `index.html` file includes slotted content.


```html
<c-custom-slot>
  <div class="slotted">Pre-existing slot content</div>
</c-custom-slot>
```

The component renders in the DOM like this. It retains the original slotted content.


```html
<c-custom-slot>
  #shadow-root (closed)
  |  <slot>
  |    <div class="slotted">Pre-existing slot content</div>
  |  </slot>
</c-custom-slot>
```

## Work with Events in Third-Party Web Components

Events in third-party web components behave similarly with [events in LWC](https://developer.salesforce.com/docs/platform/lwc/events/events.md). The event bindings support only lowercase events. To use events with non-lowercase names, add an event listener using the [addEventListener() API](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener).

Add your event listeners in the `constructor()`.

```javascript
customElements.define(
  "c-element-with-events",
  class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "closed" });
      this.shadow.innerHTML = `CLICK ME!`;
      this.addEventListener("click", this.handleClick);
    }
    handleClick() {
      this.dispatchEvent(new CustomEvent("lowercaseevent"));
      this.dispatchEvent(new CustomEvent("camelEvent"));
    }
  },
);
```

## Third-Party Web Component Considerations

A custom element that isn't registered renders as an instance of the native `HTMLUnknownElement` interface, which extends `HTMLElement` without adding any properties or methods. The browser then treats the external component as a native component no different from a `span` or a `div`.

For registered components, the engine renders the associated third-party web component and defers the upgrading to the browser.

For more information, see [HTML Spec: Upgrading elements after their creation](https://html.spec.whatwg.org/multipage/custom-elements.html#custom-elements-upgrades-examples).

Additionally, consider these upgrade behaviors on third-party web components.

- If a third-party web component is not upgraded, LWC sets its attributes on mount and on update.
- If there's a delayed upgrade, the attribute is set instead of the property.
- After the upgrade, the property is set instead of the attribute, if the property exists.

**See Also**

- [MDN lifecycle callback examples](https://github.com/mdn/web-components-examples/blob/main/life-cycle-callbacks/main.js)
