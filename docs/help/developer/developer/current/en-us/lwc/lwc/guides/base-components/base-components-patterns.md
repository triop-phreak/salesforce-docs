---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c360b5fb9f6d133d2b898a16c6a1b266a19f4896c31487ff249930f8fe9d754c
title: Base Components Usage Patterns
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/base-components/base-components-patterns.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/base-components-patterns.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6ac600d92c1b65f7196c29027459e5fc35e65429241bfb04fd4424d8ed01ea5
products:
  - Salesforce Platform
---
# Base Components Usage Patterns

Base components provide a consistent and reusable way to add functionality to your apps.

You can use a base component in one of several ways:

- As markup in the component’s HTML template
- As a module import in the component’s JavaScript
- As a component class extension

This section covers common patterns for UI-based components only. For utility modules, see [Base Components Categories: Utility Modules](https://developer.salesforce.com/docs/platform/lwc/guide/base-components-all.md#utility-modules).

## Use a Base Component in Markup

As base components are built on LWC using W3C web standards, you can use them in a template like regular HTML. Create an instance of a base component within the `<template>` HTML element.

Most of the base components that are UI-based follow this pattern. Let's say you add a `lightning-button` base component to a template.


```html
<!-- c-custom-component -->
<template>
  <lightning-button
    variant="brand"
    label="Submit"
    title="Submit this form"
    onclick={handleClick}
    class="slds-m-left_x-small"
  ></lightning-button>
</template>
```

The component renders using the `<button>` element.

```html
<!-- c-custom-component renders like this -->
<lightning-button class="slds-m-left_x-small">
  <button title="Submit this form" type="button" class="slds-button slds-button_brand">
    Submit
  </button>
</lightning-button>
```

**note:** You can see how a base component renders in the DOM to understand its expected behavior. But don’t rely on any internal markup or CSS classes of a base component because they can change in future releases.

Base components encapsulate many functionalities while making it easy for you to customize the look-and-feel of the component. For example, while `variant` and `label` attributes are part of the `lightning-button` base component's [specification](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button?type=Specifications, `title`, `class`, and `onclick` are HTML global attributes.

In this example, the `variant` and `label` attributes and the HTML [global attributes](base-components-patterns-global.md) are exposed as a [public property](https://developer.salesforce.com/docs/platform/lwc/reactivity/reactivity-public.md) so you can provide your own values in the custom component. The base component then passes your values down to the `<button>` element, implementing logic such as converting the `variant` value to a `class` on the `<button>` element.

## Use a Base Component via a Module Import

Some UI-based components are available via a module import, including notification and toast components.

### Import Notification Component Modules

These notification components require a module import.

- [`lightning/alert`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-alert)
- [`lightning/confirm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-confirm)
- [`lightning/prompt`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-prompt)

For example, you use `lightning/prompt` by first importing the module, and then create an instance of the base component by calling a `.open()` method on the module.

```javascript
import { LightningElement } from "lwc";
import LightningPrompt from "lightning/prompt";
export default class MyComponent extends LightningElement {
  async handlePrompt() {
    // Returned value is input text if OK clicked
    // or null if cancel is clicked
    this.promptValue = await LightningPrompt.open({
      message: "This is the prompt message",
      label: "This is the header title",
      defaultValue: "initial input value",
      theme: "shade",
    });
  }
}
```

The usage of these components resemble the `window.*()` APIs. As
the HTML specification has [deprecated support](https://developer.salesforce.com/blogs/2022/01/preparing-your-components-for-the-removal-of-alert-confirm-prompt) for the `window.alert()`, `window.confirm()`, and `window.prompt()` methods when used in a third-party context, we recommend that you use these notification components instead.

Unlike the `window.*()` APIs, these modules' `.open()` method don't halt execution on the page, and they each return a promise. Use `async`/`await` or `.then()` for any code that you want to execute after the modal closes.

### Import Toast Component Modules

These toast components require a module import.

- [`lightning/toast`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-toast)
- [`lightning/platformShowToastEvent`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-platform-show-toast-event)

Although both toast components require a module import, `lightning/platformShowToastEvent` uses an event-based mechanism to display a toast, and it's not supported in environments like LWR sites for Experience Cloud or standalone apps. We recommend that you use [lightning/toast](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-toast) instead.

## Use a Base Component by Extension

Unless stated otherwise, extending any class besides `LightningElement` to create a Lightning web component isn’t supported. Only several base components allow for class extension.

- `lightning/modal`
- `lightning/datatable`

Using `lightning/modal` by extension:

- Enables your custom modal component to appear as an overlay on the current app window.
- Provides the open and close mechanisms for your custom modal component.

To create the modal’s UI, use the `lightning-modal-header`, `lightning-modal-body`, and `lightning-modal-footer` components.

Similarly, using `lightning/datatable` by extension enables you to create a custom data type for the datatable component.

**See Also**

- [Modal Windows](https://developer.salesforce.com/docs/platform/lwc/use/use-dialog-modal.md)
- [Define Your Custom Type by Extending LightningDatatable](https://developer.salesforce.com/docs/platform/lwc/data/data-table-custom-types.md)
