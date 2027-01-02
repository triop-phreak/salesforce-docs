---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78b01816b6051b6ff8b88f92aede9993885863a514507d731ed34aa9d12ce979
title: Prompt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/prompt/aura-prompt.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-prompt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 488cda8b14d4f73e1ed51c85feb0ff54fd85dd16c6bf947dfa9485257a47056c
products:
  - Salesforce Platform
---

# Prompt

**`lightning:prompt`**

A modal that asks the user to provide information before they continue. This component requires API version 54.0 and later.

For Aura components only. For LWC development, use [`lightning-prompt`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-prompt.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Lightning Out (Beta), Standalone Lightning App


**Example**





**Develop**


The `lightning:prompt` library lets you create an prompt modal within your component. Use `.openPrompt` in your components to ask the user to provide information before they continue.

Use `lightning:prompt` instead of the native `window.prompt()` for a more consistent user experience. They have similar functions, but `lightning:prompt` works in cross-origin iframes, where the `.prompt()` method is no longer supported in Chrome and Safari. Unlike `window.prompt()`, `.openPrompt` doesn't halt execution on the page, it returns a Promise. Use `async/await`, or `.then()` for any code you want to execute after the prompt has closed.

To create a prompt in your Aura component, import `lightning:prompt`, and call `.openPrompt`. Define the prompt's style in the component helper.

```html
<aura:component>
  <aura:import library="lightning:prompt" property="LightningPrompt" />
  <lightning:button onclick="{! c.openPrompt }" label="Open Prompt" />
</aura:component>
```

```javascript
/* c:myAppController.js */
({
  openPrompt: function (cmp, event, helper) {
    helper.openPrompt(cmp, event);
  },
});
```

```javascript
/* c:myAppHelper.js */
({
  openPrompt: function (cmp, event) {
    this.LightningPrompt.open({
      message: "this is the prompt message",
      variant: "headerless",
      label: "Please Respond",
      defaultValue: "default input value",
    }).then(function (result) {
      // result is input value if clicked "OK"
      // result is null if clicked "Cancel"
      console.log("prompt result is", result);
    });
  },
});
```

## Component Styling

This component uses the Salesforce Lightning Design System (SLDS) [`prompt` blueprint](https://v1.lightningdesignsystem.com/components/prompt/#site-main-content) .

`lightning:prompt` supports the following attributes:

- `message`: Message text that displays in the prompt.
- `defaultValue`: Optional. Initial leading text for the input text box.
- `label`: Header text, also used as the `aria-label`. Default string is "Prompt".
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



