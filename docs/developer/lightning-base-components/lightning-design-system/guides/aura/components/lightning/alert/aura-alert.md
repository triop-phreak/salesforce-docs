---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2a1ac8bd9817d627887cde2a0788f3f5cddc66792531d62c4d6c4049209a11d
title: Alert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/alert/aura-alert.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-alert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62e99b2947a8009a6ffeaef0fae218c472434d20b9cf7beef47ed75adb0a7047
products:
  - Salesforce Platform
---

# Alert

**`lightning:alert`**

A modal that communicates a state affecting the entire system, not just a feature or page. This component requires API version 54.0 and later.

For Aura components only. For LWC development, use [`lightning/alert`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-alert.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Lightning Out (Beta), Standalone Lightning App


**Example**





**Develop**


The `lightning:alert` library lets you create an alert modal within your component. Use `.openAlert` in your components to ask the user to provide information before they continue.

Use `lightning:alert` instead of the native `window.alert()` for a more consistent user experience. They have similar functions, but `lightning:alert` works in cross-origin iframes, where the `.alert()` method is no longer supported in Chrome and Safari. Unlike `window.alert()`, `.openAlert` doesn't halt execution on the page, it returns a Promise. Use `async/await`, or `.then()` for any code you want to execute after the alert has closed.

To create an alert in your Aura component, import `lightning:alert`, and call `.openAlert`. Define the alert's style in the component helper.

```html
<aura:component>
  <aura:import library="lightning:alert" property="LightningAlert" />
  <lightning:button onclick="{! c.openAlert }" label="Open Alert" />
</aura:component>
```

```javascript
/* c:myAppController.js */
({
  openAlert: function (cmp, event, helper) {
    helper.openAlert(cmp, event);
  },
});
```

```javascript
/* c:myAppHelper.js */
({
  openAlert: function (cmp, event) {
    this.LightningAlert.open({
      message: "this is the alert message",
      theme: "error",
      label: "Error!",
    }).then(function () {
      console.log("alert is closed");
    });
  },
});
```

## Component Styling

This component uses the Salesforce Lightning Design System (SLDS) [`prompt` blueprint](https://v1.lightningdesignsystem.com/components/prompt/#site-main-content) .

`LightningAlert` supports the following attributes:

- `message`: Message text that displays in the prompt.
- `label`: Header text, also used as the `aria-label`. Default string is "Alert".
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

If an invalid value is provided, `lightning:alert` uses the `default` theme.

## Accessibility

`lightning:alert` implements the SLDS [prompt blueprint](https://v1.lightningdesignsystem.com/components/prompt/#site-main-content), which follows the [WAI-ARIA Authoring Practices for the alert and message dialogs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/). Like modals, the alert dialog is a focus trap, but it displays with `role="alertdialog"` to indicate its severity.

Use the keyboard interaction guidelines on the SLDS site. When the dialog opens, focus moves to the header text on the dialog, which has `tabindex="-1"`.

To close the dialog, you can press the Esc key. Alternatively, you can tab to the OK button and press Enter.

`lightning:alert` observes these roles, states, and properties.

- The section element has `role="alertdialog"` with an `aria-description`, which uses the value you provide for the `message` attribute.
- The `aria-labelledby` value on the section is set to the ID of the header text. Provide a header text using the `label` attribute.



**Specifications**



