---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30671052d2373829e5c2a5f8450c4071b767b2abf6c0bb521ccffd374e715b32
title: Confirm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/confirm/aura-confirm.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-confirm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6baba3e9a74af723e84ea016eb6a03d050ab327d2485ed35b556e5948909557
products:
  - Salesforce Platform
---

# Confirm

**`lightning:confirm`**

A modal that asks the user to respond before they continue. This component requires API version 54.0 and later.

For Aura components only. For LWC development, use [`lightning-confirm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-confirm.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Lightning Out (Beta), Standalone Lightning App


**Example**





**Develop**


The `lightning:confirm` library lets you create an confirm modal within your component. Use `.openConfirm` in your components to ask the user to provide information before they continue.

Use `lightning:confirm` instead of the native `window.confirm()` for a more consistent user experience. They have similar functions, but `lightning:confirm` works in cross-origin iframes, where the `.confirm()` method is no longer supported in Chrome and Safari. Unlike `window.confirm()`, `.openConfirm` doesn't halt execution on the page, it returns a Promise. Use `async/await`, or `.then()` for any code you want to execute after the confirm has closed.

To create a confirm in your Aura component, import `lightning:confirm`, and call `.openConfirm`. Define the confirm's style in the component helper.

```html
<aura:component>
  <aura:import library="lightning:confirm" property="LightningConfirm" />
  <lightning:button onclick="{! c.openConfirm }" label="Open Confirm" />
</aura:component>
```

```javascript
/* c:myAppController.js */
({
  openConfirm: function (cmp, event, helper) {
    helper.openConfirm(cmp, event);
  },
});
```

```javascript
/* c:myAppHelper.js */
({
  openConfirm: function (cmp, event) {
    this.LightningConfirm.open({
      message: "this is the confirm message",
      theme: "warning",
      label: "Please Confirm",
    }).then(function (result) {
      // result is true if clicked "OK"
      // result is false if clicked "Cancel"
      console.log("confirm result is", result);
    });
  },
});
```

## Component Styling

This component uses the Salesforce Lightning Design System (SLDS) [`prompt` blueprint](https://v1.lightningdesignsystem.com/components/prompt/#site-main-content) .

`LightningConfirm` supports the following attributes:

- `message`: Message text that displays in the confirm.
- `label`: Header text, also used as the `aria-label`. Default string is `Confirm`.
- `variant`: Two values, `header` and `headerless`. Default value is `header`.
- `theme`: Color theme for the header.

The `theme` attribute supports the following [ options ](https://v1.lightningdesignsystem.com/utilities/themes/#site-main-content) from SLDS:

- `message`: Message text that displays in the prompt.
- `label`: Header text, also used as the `aria-label`. Default string is "Confirm".
- `variant`: Two values, `header` and `headerless`. Default value is `header`.
- `theme`: Color theme for the header. The `theme` attribute supports the following [options](https://v1.lightningdesignsystem.com/utilities/themes/#site-main-content) from SLDS:
- `default`: white
- `shade`: gray
- `inverse`: dark blue
- `alt-inverse`: darker blue
- `success`: green
- `info`: gray-ish blue
- `warning`: yellow
- `error`: red
- `offline​`: black

If an invalid value is provided, `lightning:prompt` uses the `default` theme.



**Specifications**



