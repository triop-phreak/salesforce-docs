---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1455f3143824ad551a9419c5986c0c7e95ccaee6603876f9e558d2cd2495adb0
title: Component Accessibility Attributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-accessibility-attributes.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-accessibility-attributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 964e9b00fa621888a1c2eac48726bb5c275278a0f0922b40d389352b369d7516
products:
  - Salesforce Platform
---
# Component Accessibility Attributes

To make your components available to screen readers and other assistive technologies, use HTML attributes on your components. HTML attributes describe the UI elements that they contain. Accessibility software interprets UI elements by reading the attributes aloud.

One critical piece of accessibility is the use of the `label` attribute. By associating labels with a control, you allow assistive technology to present it to the user and let the user identify the purpose of the control. See [WCAG label techniques](https://www.w3.org/WAI/WCAG21/Understanding/labels-or-instructions.html#techniques).

Lightning base components provide built-in accessibility. When you use a base component like `lightning-input` and `lightning-record-form`, the label you provide is automatically associated with the input field.

```html
<lightning-input type="text" label="Enter some text"></lightning-input>
```

The input field is rendered with an associated label.

```html
<!-- Generated HTML -->
<lightning-input class="slds-form-element">
  <label for="input-2" class="slds-form-element__label slds-no-flex">Enter some text</label>
  <div class="slds-form-element__control slds-grow">
    <input type="text" id="input-2" class="slds-input" />
  </div>
</lightning-input>
```

When the `label` element cannot be used, use the `aria-label` attribute to identify form controls like buttons and input fields for screen reader users. Screen readers read `aria-label` attribute values to a user.

**note:** The `aria-label` attribute doesn't display visibly for all users, and it only communicates the label to screen readers. If you're including important information for users and want your content to be accessible, we recommend making the text visible.


```html
<!-- parent.html -->
<template>
  <lightning-button aria-label="Log In" label="Log In" 
</template>
```

That template creates HTML output like the following for the screen reader to read out “Log In” to the user.

```html
<!-- Generated HTML -->
<lightning-button>
  <button aria-label="Log In">Log In</button>
</lightning-button>
```

Note that the sample code above doesn't need to use `aria-label` because the `label="Log In"` attribute is sufficient to label the component for all users. Use the `aria-label` attribute to create a label only when one isn't visually present or to provide additional text for a screen reader user beyond what's already visible.

**note:** The base component examples are for demonstration purposes only. Base component internals are subject to change. We document changes to the features and behavior of components, but don’t document changes to their internals. See the [Component Reference](https://developer.salesforce.com/docs/platform/lightning-component-reference/) for the public attributes and methods on a base component.

## Use an Accessibility Attribute as a Public Property

When you’re creating a Lightning web component, use `@api` to expose a public `aria-label` attribute if you want a screen reader to read a value aloud to the user.

**note:** When you take control of an attribute by exposing it as a public property, the attribute no longer appears in the HTML output by default.

To pass the value through to the rendered HTML as an attribute (to reflect the property), define a getter and setter for the property and call the `setAttribute()` method.

You can also perform operations in the setter. Use a private property to hold the computed value.

```javascript
// myComponent.js
import { LightningElement, api } from "lwc";

export default class MyComponent extends LightningElement {
  privateAriaLabel;
  @api
  get ariaLabel() {
    return this.privateAriaLabel;
  }

  set ariaLabel(value) {
    this.privateAriaLabel = value.toUpperCase();
    this.setAttribute("aria-label", this.privateAriaLabel);
  }
}
```

```html
<!-- parent.html -->
<template>
  <c-my-component aria-label="Custom Input"></c-my-component>
</template>
```

```html
/* Generated HTML */
<c-my-component aria-label="Custom Input">
  <input type="text" class="slds-input" placeholder="Custom Input" />
</c-my-component>
```

For more information on using `setAttribute()`, see [Reflect JavaScript Properties to HTML Attributes](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-html-attributes.md).

## ARIA Attributes

To provide more advanced accessibility, such as a screen reader reading out a button’s current state, use [ARIA](https://www.w3.org/TR/wai-aria-1.1/#usage) attributes. These attributes give more detailed information to the screen readers that support the ARIA standard.

You can associate ARIA attributes with `id` attributes in your HTML template. In a component’s template file, `id` values must be unique so that screen readers can associate ARIA attributes such as `aria-describedby`, `aria-details`, and `aria-owns` with specific elements.

**note:** When a template is rendered, `id` values may be transformed into globally unique values. Don’t use an `id` selector in CSS or JavaScript because it won’t match the transformed `id`. Instead, use the element's `class` attribute or a `data-*` attribute like `data-id`.

Let’s look at some code. The `aria-pressed` attribute tells screen readers to say when a button is pressed. When using a `lightning-button` component, you write:


```html
<!-- parent.html -->
<template>
  <lightning-button
    label="Liked"
    onclick={login}
    aria-label="Like"
    aria-pressed="true"
  ></lightning-button>
</template>
```

The component defines the ARIA attributes as public properties, and uses fields to get and set the public properties.


```html
<!-- lightning-button.html -->
<template>
  <button
    label="Liked"
    onclick={login}
    aria-label={innerLabel}
    aria-pressed={pressed}
  ></button>
</template>
```

The component JavaScript uses the camel-case attribute mappings to get and set the values in `lightning-button.js`.

```javascript
// lightning-button.js
import { LightningElement, api } from "lwc";
export default class LightningButton extends LightningElement {
  innerLabel;

  @api
  get ariaLabel() {
    return this.innerLabel;
  }

  set ariaLabel(newValue) {
    this.innerLabel = newValue;
  }

  pressed;

  @api
  get ariaPressed() {
    return this.pressed;
  }

  set ariaPressed(newValue) {
    this.pressed = newValue;
  }
}
```

The generated HTML is:


```html
<lightning-button>
  <button
    label="Liked"
    onclick={login}
    aria-label="Like"
    aria-pressed="true">
  </button>
</lightning-button>
```

A screen reader that supports ARIA reads the label and indicates that the button is pressed.

**note:** ARIA attributes use camel-case in accessor functions. For example, `aria-label` becomes `ariaLabel`. The complete mapping list is defined in the [LWC GitHub repo](https://github.com/salesforce/lwc/blob/master/packages/%40lwc/aria-reflection/README.md#implementation).

## Default ARIA Values

A component author may want to define default ARIA attributes on a custom component, and still allow component consumers to specify attribute values. In this case, a component author defines default ARIA values on the component’s element.

```javascript
// lightning-button.js sets "Submit Form" as the default label
import { LightningElement } from "lwc";
export default class LightningButton extends LightningElement {
  connectedCallback() {
    this.template.querySelector("lightning-button").ariaLabel = "Submit Form";
  }
}
```

**note:** Define attributes in `connectedCallback()`. Don’t define attributes in `constructor()`. See [Constructor Considerations](https://developer.salesforce.com/docs/platform/lwc/guide/create-lifecycle-hooks-created.md).

When you use the component and supply an `aria-label` value, the supplied value appears.


```html
<!-- parent.html -->
<template>
  <lightning-button
    label="Submit"
    onclick={submit}
    aria-label="Submit This Form"
    aria-pressed
  ></lightning-button>
</template>
```

The generated HTML is:

```html
<lightning-button>
  <button label="Submit" aria-label="Submit This Form" aria-pressed="true"></button>
</lightning-button>
```

And, when you don’t supply an `aria-label` value, the default value appears.


```html
<!-- parent.html -->
<template>
  <lightning-button label="Submit" onclick={submit}></lightning-button>
</template>
```

The generated HTML is:


```html
<lightning-button>
  <button label="Submit" onclick={submit} aria-label="Submit Form"></button>
</lightning-button>
```

## Static Values

What if you create a custom component and don't want the value of an attribute to change? A good example is the `role` attribute. You don't want a component consumer to change `button` to `tab`. A button is a button.

You always want the generated HTML to have the `role` be `button`, like in this example.


```html
<lightning-button>
  <div label="Log In" onclick={login} role="button"></div>
</lightning-button>
```

To prevent a consumer from changing an attribute’s value, simply return a string. This example always returns `"button"` for the `role` value.

```javascript
// lightning-button.js
import { LightningElement, api } from "lwc";
export default class LightningButton extends LightningElement {
  set role(value) {}

  @api
  get role() {
    return "button";
  }
}
```

## Link IDs and ARIA Attributes from Different Templates

IDs and ARIA attributes in the same template are linked automatically. If attributes are in different templates, you must link them manually.

In native shadow DOM, you can’t link IDs and ARIA attributes between elements in separate templates.

To link together two elements using IDs and ARIA attributes, use light DOM to place them in the same shadow root. See the **Accessibility** section in [Light DOM](https://developer.salesforce.com/docs/platform/lwc/guide/create-light-dom.md).
