---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70735b90b2382bd0cb9b55f2dd7fcf6ef380272248ec66f7b5ba582131315d75
title: Access Elements the Component Owns
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-dom-work.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-dom-work.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c4c74df3e3bd93ccf2e68e3c749f5d703cc0e17671b61fb65deadfeea350554
products:
  - Salesforce Platform
---
# Access Elements the Component Owns

To access elements rendered by a component with standard DOM APIs, use `querySelector()` with `this.template` or `this`. To locate elements in the DOM without a selector, use refs.

**important:** Don’t use the `window` or `document` global properties to query for DOM elements. See [DOM Access Containment](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-dom.html). Also, we don’t recommend using JavaScript to manipulate the DOM unless you're working with a [third-party library via `lightning/platformResourceLoader`](https://developer.salesforce.com/docs/platform/lwc/js/js-third-party-library.md). It's better to use the Lightning Web Components [HTML directives](https://developer.salesforce.com/docs/platform/lwc/reference/reference-directives.md) to write declarative code.

## querySelector()

The standard way to access elements in the DOM is to use `querySelector()`. To locate shadow DOM nodes, use `querySelector()` or `querySelectorAll()` on `this.template`. For light DOM nodes, use one of those methods on `this`.

```javascript
// shadow DOM
this.template.querySelector("div");

// light DOM
this.querySelector("div");
```

**note:** You can also use `{element}.template.querySelector`.

Use these methods to look for the elements that your component rendered.

- The order of elements is not guaranteed.
- Elements not rendered to the DOM aren’t returned in the `querySelector` result.
- Don’t use ID selectors with `querySelector`. The IDs that you define in HTML templates may be transformed into globally unique values when the template is rendered. If you use an ID selector in JavaScript, it won’t match the transformed ID.
- For light DOM components, `this.querySelector()` searches through elements outside of the immediate template, such as light DOM children. Use a more specific selector to narrow the scope of the method.
- If the component runs in an org with Lightning Locker enabled, be aware of a [potential memory leak](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-queryselector.html). If possible, the org should [enable Lightning Web Security (LWS)](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-enable.html). Alternatively, consider using refs instead of `querySelector`.
- Place light DOM components within a shadow DOM component. Lightning Locker and LWS don’t support light DOM components outside shadow DOM.

```html
<!-- example.html -->
<template>
  <div>First <slot name="task1">Task 1</slot></div>
  <div>Second <slot name="task2">Task 2</slot></div>
</template>
```

```javascript
// example.js
import { LightningElement } from "lwc";

export default class Example extends LightningElement {
  renderedCallback() {
    this.template.querySelector("div"); // <div>First</div>
    this.template.querySelector("span"); // null
    this.template.querySelectorAll("div"); // [<div>First</div>, <div>Second</div>]
  }
}
```

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has a [miscDomQuery](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/miscDomQuery) component that demonstrates DOM querying using `querySelectorAll`.

## Refs

Refs locate DOM elements without a selector and only query elements contained in a specified template. First, add the `lwc:ref` directive to your element and assign it a value. To call that reference, use `this.refs`. In this example, the `<div>` element has the directive `lwc:ref="myDiv"`, which `this.refs` references to access the `<div>` at runtime.

```html
<template>
  <div lwc:ref="myDiv"></div>
</template>
```

```javascript
export default class extends LightningElement {
  renderedCallback() {
    console.log(this.refs.myDiv);
  }
}
```

### Considerations

You must define the directive `lwc:ref` before calling `this.refs`. If you call `this.refs` for a nonexistent ref, it returns `undefined`. If the template contains duplicate `lwc:ref` directives, `this.refs` references the last `<div>`.

```html
<template>
  <div lwc:ref="myDiv"></div>
  <div lwc:ref="myDiv"></div>
</template>
```

`this.refs` is a plain, read-only object. Trying to add, modify, or delete properties from within its component causes a runtime error. Its key is a string, and its value is a DOM element. The syntax for `this.refs` is the same for referencing elements in light DOM and shadow DOM.

Refs are configurable and writable, so refs defined in a component overwrite those from `LightningElement.prototype`.

You can’t apply `lwc:ref` to `<template>` elements, or to `<slot>` elements in light DOM.


```html
<template lwc:render-mode="light">
  <template lwc:if={myTemplate} lwc:ref="myTemplate"></template>
  <!-- Not allowed -->
</template>
```

```html
<template lwc:render-mode="light">
  <slot lwc:ref="mySlot"></slot>
  <!-- Not allowed -->
</template>
```

If you place `lwc:ref` in a `for:each` or `iterator:*` loop, the template compiler throws an error.


```html
<template for:each={items} for:item="item">
  <div key={item} lwc:ref="foo"></div>
  <!-- Not allowed -->
</template>
```

### Multiple Templates

`this.refs` refers to the most recently rendered template in a multi-template component. When the template changes, the `this.refs` object will change too.

```javascript
import a from "./a.html";
import b from "./b.html";

export default class extends LightningElement {
  count = 0;

  render() {
    return this.count % 2 === 0 ? a : b;
  }

  renderedCallback() {
    console.log(this.refs);
  }

  increment() {
    this.count++;
  }
}

const cmp = createElement("c-component", { is: Component });
// Logs `this.refs` for a.html

cmp.increment();
// Logs `this.refs` for b.html

cmp.increment();
// Logs `this.refs` for a.html
```

To conditionally define an element based on `<template lwc:if={boolean}>`, create multiple child templates under one parent template. In this example, `this.refs.toggleDarkMode` refers to the element inside of whichever child template is rendered.


```html
<template>
  <template lwc:if={darkMode}>
    <button lwc:ref="toggleDarkMode">Enable Light Mode</button>
  </template>
  <template lwc:else>
    <button lwc:ref="toggleDarkMode">Enable Dark Mode</button>
  </template>
</template>
```

## Access the Parent Element

| AVAILABLE API VERSIONS               |
| ------------------------------------ |
| Available in LWC API v62.0 and later |

To access the [`HTMLElement`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) of a Lightning web component from within a [callback function](https://developer.salesforce.com/docs/platform/lwc/guide/create-lifecycle-hooks.html), use `this.hostElement` in your component. The `hostElement` property lets you retrieve a property on the `HTMLElement` class. You can apply it to shadow DOM or light DOM components.

This example returns `this.hostElement` in a light DOM component.

```javascript
// c-light
import { LightningElement } from "lwc";

export default class extends LightningElement {
  static renderMode = "light"; // default is 'shadow'

  renderedCallback() {
    console.log(this.hostElement); // logs <c-light>
  }
}
```

In light DOM, `this.template.host` returns `undefined`. In shadow DOM, `this.hostElement` is interchangeable with `this.template.host`.

**See Also**

- [Light DOM](https://developer.salesforce.com/docs/platform/lwc/guide/create-light-dom.md)
- [API Versioning](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-api-versioning.md)
