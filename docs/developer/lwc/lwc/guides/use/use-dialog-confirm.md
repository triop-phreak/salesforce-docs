---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd4ed9879aac887ba4732a71486891e9d600f189f655a13fa9db36b0b7cd1819
title: Confirm Modals
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-dialog-confirm.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-dialog-confirm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d51c6d0c9e8d21cb7028b141ecbafb92fa9e6699f466cbe1e040a791d98748d
products:
  - Salesforce Platform
---
# Confirm Modals

Use a confirm modal to ask users to respond before they continue. The confirm modal is displayed as a dialog on top of the page content using an overlay.

To display a confirm modal in Lightning Experience, import `LightningConfirm` from the `lightning/confirm` module, and call `LightningConfirm.open()` with your desired attributes.

`LightningConfirm` is an alternative to the native `window.confirm()` function, which isn’t supported for cross-origin iframes in Chrome and Safari. Unlike the native confirm function, `LightningConfirm.open()` doesn't halt execution on the page, it returns a promise. Use `async`/`await` or `.then()` for any code you want to execute after the confirm modal is closed.

![A headerless confirm modal over a darkened org.](https://developer.salesforce.com/media/dialog_confirm_example.png '{"class": "image-full", "title": "A headerless confirm modal"}')

This example component creates a button that opens the confirm modal that you see in the screenshot.


```html
<!-- c/myApp.html -->
<template>
  <lightning-button 
      onclick={handleConfirmClick} 
      label="Open Confirm Modal">
  </lightning-button>
</template>
```

Import `LightningConfirm` from `lightning/confirm` in the JavaScript file of the component that opens the confirm modal. Create and dispatch a `LightningConfirm` event with `message`, `variant`, and `label` attributes. The `.open()` function returns a promise that resolves to `true` when you click **OK** and `false` when you click **Cancel**.

```javascript
// c/myApp.js
import { LightningElement } from "lwc";
import LightningConfirm from "lightning/confirm";

export default class MyApp extends LightningElement {
  async handleConfirmClick() {
    const result = await LightningConfirm.open({
      message: "This is the confirmation message.",
      variant: "headerless",
      label: "This is the aria-label value",
      // label value isn't visible in the headerless variant
    });
    // confirm window has been closed
  }
}
```

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has a [miscNotificationModules](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/miscNotificationModules) component that demonstrates confirm modals.

For information about the attributes for `LightningConfirm`, see the [Component Reference](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-confirm?type=Specifications.

**See Also**

- [Component Reference: `lightning/confirm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-confirm)
