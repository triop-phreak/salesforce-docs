---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: baa9a3816b2abb5c7465248d6e3945a2adeca7418c290eb0dbd67c896fcd6334
title: LightningElement Class Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/js-props/js-props-lwc.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/js-props-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 764343f91fabda4acc5518bf080e6b8fd2966d2d8759f2be9c8175088a5ece94
products:
  - Salesforce Platform
---
# `LightningElement` Class Properties

`LightningElement` is the base class for Lightning web components.

## Unique Properties

Properties that are specific to `LightningElement` include:

- `constructor`: The constructor for the `LightningElement` class.
- `hostElement`: Accesses the `HTMLElement` of the Lightning web component in shadow DOM and light DOM. See [Access the Parent Element](https://developer.salesforce.com/docs/platform/lwc/create/create-components-dom-work.md#access-the-parent-element).
- [Template Access](https://developer.salesforce.com/docs/platform/lwc/create/create-components-dom-work.md)
  - `template`: The template for the Lightning web component. In light DOM components, use `this` instead of `this.template` to access the template as there's no shadow root.
  - `refs`: Accesses DOM elements in a specified template.
- [Lifecycle Callbacks](https://developer.salesforce.com/docs/platform/lwc/create/create-lifecycle-hooks.md)
  - `connectedCallback`
  - `disconnectedCallback`
  - `render`
  - `renderedCallback`
  - `errorCallback`

## Inherited Properties and Methods

`LightningElement` is a wrapper of the standard [`HTMLElement` interface](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement). A custom Lightning web component, which extends `LightningElement`, inherits properties and methods from `HTMLElement`.

The inherited properties and methods are:



- `accessKey`
- `addEventListener`
- `attachInternals`
- `children`
- `childNodes`
- `classList`
- `dir`
- `dispatchEvent`
- `draggable`
- `firstChild`
- `firstElementChild`
- `getAttribute`
- `getAttributeNS`
- `getBoundingClientRect`
- `getElementsByClassName`
- `getElementsByTagName`
- `hasAttribute`
- `hasAttributeNS`
- `hidden`
- `id`
- `isConnected`
- `lang`
- `lastChild`
- `lastElementChild`
- `ownerDocument`
- `querySelector`
- `querySelectorAll`
- `removeAttribute`
- `removeAttributeNS`
- `removeEventListener`
- `setAttribute`
- `setAttributeNS`
- `shadowRoot`
- `spellcheck`
- `style` (LWC API v62.0 and later)
- `tabIndex`
- `tagName`
- `template`
- `title`

LWC also reflects [`aria` properties](https://developer.salesforce.com/docs/platform/lwc/js/js-web-apis.md#wai-aria-states-and-properties) to support accessibility.

**See Also**

- [Reflect JavaScript Properties to HTML Attributes](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-html-attributes.md)
- [Component Accessibility Attributes](https://developer.salesforce.com/docs/platform/lwc/create/create-components-accessibility-attributes.md)
