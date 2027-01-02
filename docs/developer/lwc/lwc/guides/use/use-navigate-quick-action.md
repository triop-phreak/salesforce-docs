---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c90899e610d108b3ef275adb7804dc63d7c8e7b9470d9e0931e9d86bc8091d6
title: Quick Action Navigation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-navigate-quick-action.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-quick-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c33628feab2dbc39dce43a3be2136983f9b5dbdd0fb9e9ee7c01f144a91d0d37
products:
  - Salesforce Platform
---
# Quick Action Navigation

Use quick actions to invoke a custom Lightning web component on a record page. First, configure a component for quick action and then add it to a record page by adding it to your page layout. A headless quick action doesn't open a modal window, but a screen quick action does.

## Navigate With a Headless Quick Action

To create a component for a headless quick action, create an empty template for your component and use the `[NavigationMixin.Navigate](https://developer.salesforce.com/docs/platform/lwc/guide/pageReference, [replace])` function.

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has a [`navigateToRecordHeadlessAction` component](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/navigateToRecordHeadlessAction) example that uses a headless quick action to navigate to a contact create page.

In this example, clicking the quick action button on a record page opens a modal window that displays the contact create page.

```javascript
// navigateToRecordHeadlessAction.js
import { LightningElement, api } from "lwc";
import { NavigationMixin } from "lightning/navigation";

export default class NavigateToRecordHeadlessAction extends NavigationMixin(LightningElement) {
  @api invoke() {
    this[NavigationMixin.Navigate]({
      type: "standard__objectPage",
      attributes: {
        objectApiName: "Contact",
        actionName: "new",
      },
    });
  }
}
```

By default, `replace` is false. When the modal window opens, the URL changes. So you can use the browser's Back button to return to the record page that you previously opened. Similarly, if you use the lookup field to open another modal window, such as to create a new record via the Account Name field, the URL changes again when the New Account modal is displayed.

If `replace` is true, the `pageReference` replaces the existing entry in the browser history. When you are on the modal window that's defined by `pageReference`, clicking the Back button on the browser returns you to the page you visited before the record page that contains the quick action button.

```javascript
this[NavigationMixin.Navigate](
  {
    type: "standard__objectPage",
    attributes: {
      objectApiName: "Contact",
      actionName: "new",
    },
  },
  true,
);
```

## Navigate With a Screen Quick Action

Let's say you have a screen quick action that displays a modal, and that modal uses the `[NavigationMixin.Navigate](https://developer.salesforce.com/docs/platform/lwc/guide/pageReference, [replace])` function to display another modal with the specific `pageReference`, such as a record create page.

By default, `replace` is false and the previous modal isn't closed automatically. In this case, the newer modal overlays and stacks on the previous modal.

For example, if your component navigates to a record create page, the modal that contains your component remains open but inactive while another modal overlays it with the record create page. When you dismiss the new modal with the record create page, the previous modal that contains your component becomes active again.

To automatically close the previous modal when navigating, set `replace` to `true`.

This `screenQuickAction` example shows a screen quick action that contains a button. The button navigates to a contact create page.


```html
<!-- screenQuickAction.html -->
<template>
  <lightning-quick-action-panel header="Quick action"> 
    <lightning-button onclick={navToRecord} label="Create Contact"></lightning-button>
      <!-- Standard footer with cancel/save buttons -->
      <div slot="footer">
        <lightning-button
            variant="neutral"
            label="Cancel"
            onclick={handleCancel}
        ></lightning-button>
        <lightning-button
            variant="brand"
            label="Save"
            onclick={handleSave}
        ></lightning-button>
    </div>
  </lightning-quick-action-panel>
</template>
```

By default, `replace` is false. So when you click the button to navigate to the contact create page, your `screenQuickAction` modal remains open and inactive while the contact create modal overlays and stacks on it.

```javascript
// screenQuickAction.js
import { LightningElement, api, wire } from "lwc";
import { NavigationMixin } from "lightning/navigation";
import { CloseActionScreenEvent } from "lightning/actions";

export default class ScreenQuickAction extends NavigationMixin(LightningElement) {
  navToRecord() {
    this[NavigationMixin.Navigate]({
      type: "standard__objectPage",
      attributes: {
        objectApiName: "Contact",
        actionName: "new",
      },
    });
  }
}
```

When you successfully created a record from the page reference, such as the contact create modal in the previous example, you're redirected back to the record page that contains your quick action.

If `replace` is true, opening the page reference via the **Create Contact** button on the quick action removes the quick action modal. However, opening a new modal via the following methods preserve the previous modal.

- Creating a record via a lookup field, which opens a record create modal, such as via the Account Name field on a contact create modal
- Opening another modal by importing `LightningModal` from the `lightning/modal` module from the quick action modal

When you successfully create a record from the page reference, such as from a contact create modal, you're redirected to the newly created record.

**See Also**

- [Post-Save Navigation](https://developer.salesforce.com/docs/platform/lwc/migrate/migrate-quick-actions.md#post-save-navigation)
