---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e06ad715e0e68250eaeeca893922f89611a0096af4b15ba740a62ec3b22de44
title: Handle Focus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-focus.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-focus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c1f5ba4815e24950168e1d5f64d09feb423fa8ed80c850c279514d1de132b68
products:
  - Salesforce Platform
---
# Handle Focus

To make your components accessible to people with disabilities, program them to handle which element has focus and can receive input.

Web browsers are fully navigable with the keyboard using the tab key. For accessibility purposes, users who rely on keyboard navigation need a visual cue to see which element has focus. People with low vision also use screen readers to navigate web pages. Screen readers read aloud the elements on the page, including the element that has focus. As a developer, you need to ensure that when a user tabs through a page, the browser moves focus to the next logical element.

When a user tabs through a page, interactive elements like `<a>`, `<button>`, `<input>`, and `<textarea>` receive focus automatically. Elements that are not natively focusable, such as `<div>` or `<span>`, can use `tabindex="0"` to receive keyboard focus.

**note:** Only `0` and `-1` tabindex values are supported. Assigning `tabindex="0"` means that the element focuses in standard sequential keyboard navigation. Assigning it `tabindex="-1"` removes the element from sequential keyboard navigation. For more information, see [Keyboard Accessibility](https://webaim.org/techniques/keyboard/tabindex).

## Focus Behavior During Tab Navigation

For custom components, focus skips the component container and moves to the elements inside the component.

Let’s look at some code.

In this example, when a user tabs, focus moves from a button element in `parent` to an input element in `child`, skipping `child` itself.

```html
<!-- parent.html -->
<template>
  <button>Button</button>
  <c-child></c-child>
</template>
```

```html
<!-- child.html -->
<template>
  <span
    >Tabbing to the custom element moves focus to the input, skipping the component itself.</span
  >
  <br /><input type="text" />
</template>
```

![Code output with custom component selected.](https://developer.salesforce.com/media/handle_focus_input.png)

## Apply Focus on Child Component

To add focus to a custom component, use the `tabindex` attribute. In the parent template, we set the child component's `tabindex` to `0` to add the child component itself to the navigation sequence.

```html
<!-- parent.html -->
<template>
  <button>Button</button>
  <c-child tabindex="0"></c-child>
</template>
```

```html
<!-- child.html -->
<template>
  <span>Tabbing to the custom element moves focus to the whole component.</span>
  <br /><input type="text" />
</template>
```

```javascript
// child.js
import { LightningElement } from "lwc";

export default class Child extends LightningElement {}
```

![Code output with whole custom component selected.](https://developer.salesforce.com/media/handle_focus_component.png)

## Delegate Focus in Custom Components

When creating custom components that contain focusable elements, you might find yourself managing tab indexes or setting focus manually on these elements. To manage focus automatically, set `delegatesFocus` to `true`.

Let’s say we have a custom component with a button, which behaves like a native HTML button.

```html
<!-- coolButton.html -->
<template>
  <button>Focus!</button>
</template>
```

```javascript
// coolButton.js
import { LightningElement } from "lwc";

export default class CoolButton extends LightningElement {
  static delegatesFocus = true;
}
```

Using `delegatesFocus` enables the following cases.

- Adds focus to the native button HTML element using `coolButton.focus()`.
- If you click a node inside shadow DOM and the node is not a focusable area, the first focusable area becomes focused. This is similar to when you click on a label and focus jumps into an input.
- When a node inside shadow DOM gains focus, the `:focus` CSS selector applies to the host in addition to the focused element.

**note:** Don’t use `tabindex` with `delegatesFocus` because it throws off the focus order.
