---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08e5996caab2215e9ea05ab051f0ebe7bb94b424cf6b25a9db8cf6856883598b
title: Reflect JavaScript Properties to HTML Attributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/js-props/js-props-html-attributes.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/js-props-html-attributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afc013fb553e3347b5535fc0de133236ee6dc3cc235008d85ccd3cb5ac8ddb6b
products:
  - Salesforce Platform
---
# Reflect JavaScript Properties to HTML Attributes

You can control whether public JavaScript properties appear as attributes in the rendered HTML of a Lightning web component. Allowing properties to appear as attributes is especially important when creating accessible components, because screen readers and other assistive technologies use HTML attributes.

All HTML attributes are reactive by default. When an attribute’s value changes in the component HTML, the component is rerendered.

To enable a screen reader to read a value aloud to the user, use `@api` to expose a public `title` attribute.

**note:** When you take control of an attribute by exposing it as a public property, the attribute doesn't appear in the HTML output by default.

To pass the value through to the rendered HTML as an attribute (to reflect the property), define a getter and setter for the property and call the `setAttribute()` method.

You can also perform operations in the setter. Use a field to hold the computed value.

This example exposes `title` as a public property. It converts the title to uppercase and uses the property `_privateTitle` to hold the computed value of the title. The setter calls `setAttribute()` to reflect the property’s value to the HTML attribute.

```javascript
// myComponent.js
import { LightningElement, api } from "lwc";

export default class MyComponent extends LightningElement {
  _privateTitle;

  @api
  get title() {
    return this._privateTitle;
  }

  set title(value) {
    this._privateTitle = value.toUpperCase();
    this.setAttribute("title", this._privateTitle);
  }
}
```

```html
/* parent.html */
<template>
  <c-my-component title="Hover Over the Component to See Me"></c-my-component>
</template>
```

```html
/* Generated HTML */
<c-my-component title="HOVER OVER THE COMPONENT TO SEE ME">
  <div>Reflecting Attributes Example</div>
</c-my-component>
```

To make sure that you understand how JavaScript properties reflect to HTML attributes, look at the same code without the call to `setAttribute()`. The generated HTML doesn’t include the `title` attribute.

```javascript
// myComponent.js
import { LightningElement, api } from "lwc";

export default class MyComponent extends LightningElement {
  _privateTitle;

  @api
  get title() {
    return this._privateTitle;
  }

  set title(value) {
    this._privateTitle = value.toUpperCase();
    // this.setAttribute('title', this._privateTitle);
  }
}
```

```html
/* parent.html */
<template>
  <c-my-component title="Hover Over the Component to See Me"></c-my-component>
</template>
```

```html
/* Generated HTML */
<c-my-component>
  <div>Reflecting Attributes Example</div>
</c-my-component>
```

Before you set a value, check if the value has already been set by the consumer.

```javascript
// myComponent.js
import { LightningElement } from "lwc";

export default class MyComponent extends LightningElement {
  connectedCallback() {
    const tabindex = this.getAttribute("tabindex");

    // Set the tabindex to 0 if it hasn’t been set by the consumer.
    if (!tabindex) {
      this.setAttribute("tabindex", "0");
    }
  }
}
```

Setting the `tabindex` using `this.setAttribute()` results in this markup.

```html
<c-my-component tabindex="0"></c-my-component>
```

To set and get these attributes, use `setAttribute()` and `getAttribute()`.

- `for`
- `aria-activedescendant`
- `aria-controls`
- `aria-describedby`
- `aria-details`
- `aria-errormessage`
- `aria-flowto`
- `aria-labelledby`
- `aria-owns`

To hide HTML attributes from the rendered HTML, call `removeAttribute()`.

**See Also**

- [Component Accessibility](https://developer.salesforce.com/docs/platform/lwc/create/create-components-accessibility.md)
- [_MDN Web Docs_: setAttribute() method](https://developer.mozilla.org/en-US/docs/Web/API/Element/setAttribute)
- [_MDN Web Docs_: getAttribute() method](https://developer.mozilla.org/en-US/docs/Web/API/Element/getAttribute)
