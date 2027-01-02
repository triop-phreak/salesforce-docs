---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcb7f02bdad4f441ab552f0dba5f4e7e1441a6917169e470d8c58c83c7dfdb75
title: Navigate to Different Page Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-navigate-page-types.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-page-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a959ac5ae50faa37bce26c102581ba87f9797a95fc653a22f71f23ef4b585ea
products:
  - Salesforce Platform
---
# Navigate to Different Page Types

The navigation service supports different kinds of pages in Lightning. Each `PageReference` type supports a different set of attributes and state properties. Both APIs support these `PageReference` types.

## Example: Navigate to a Page

Let’s look at an example of how to create a button that navigates to a page.

Our sample has a `welcome` component, which is a page in a Salesforce app. At the bottom of the page, there’s a `navtab` component with the label **Next**. The `navtab` component can be used at the bottom of each page to let the user navigate through the app.


```html
<!-- welcome.html -->
<!-- lots and lots of code removed for brevity -->

<div class="slds-m-vertical_large">
  <c-navtab tab-name="lightning_components" label="Next"></c-navtab>
</div>
```

The `c-nav-tab` component customizes the `lightning-button` component to navigate to the next page in the app. The consumer specifies a `tab-name` and a `label`.


```html
<!-- navTab.html -->
<template>
  <lightning-button variant="brand" label={label} title={label} onclick={navigateNext}>
  </lightning-button>
</template>
```

```javascript
// navTab.js
import { LightningElement, api } from "lwc";
import { NavigationMixin } from "lightning/navigation";

export default class Navtab extends NavigationMixin(LightningElement) {
  @api tabName;
  @api label;
  navigateNext() {
    this[NavigationMixin.Navigate]({
      type: "standard__navItemPage",
      attributes: {
        apiName: this.tabName,
      },
    });
  }
}
```

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has lots of navigation examples. Check out the components named `nav*`.

## More Page Type Examples

This code shows examples of navigating to different [types of pages](https://developer.salesforce.com/docs/platform/lwc/reference/reference-page-reference-type.md) in Lightning. These examples show how to create page reference objects of different types and navigate to those pages. You can also pass page references to the `[NavigationMixin.GenerateUrl](https://developer.salesforce.com/docs/platform/lwc/guide/pageReference)` API to retrieve a `promise` that resolves to a URL for the page.

```javascript
// navigationToPagesExample.js
import { LightningElement, wire } from "lwc";
import { NavigationMixin } from "lightning/navigation";

export default class NavigationToPagesExample extends NavigationMixin(LightningElement) {
  navigateToObjectHome() {
    // Navigate to the Case object home page.
    this[NavigationMixin.Navigate]({
      type: "standard__objectPage",
      attributes: {
        objectApiName: "Case",
        actionName: "home",
      },
    });
  }

  navigateToListView() {
    // Navigate to the Contact object's Recent list view.
    this[NavigationMixin.Navigate]({
      type: "standard__objectPage",
      attributes: {
        objectApiName: "Contact",
        actionName: "list",
      },
      state: {
        // 'filterName' is a property on the page 'state'
        // and identifies the target list view.
        // It may also be an 18 character list view id.
        filterName: "Recent", // or by 18 char '00BT0000002TONQMA4'
      },
    });
  }

  navigateToNewRecordPage() {
    // Opens the new Account record modal
    // to create an Account.
    this[NavigationMixin.Navigate]({
      type: "standard__objectPage",
      attributes: {
        objectApiName: "Account",
        actionName: "new",
      },
    });
  }

  navigateToRecordViewPage() {
    // View a custom object record.
    this[NavigationMixin.Navigate]({
      type: "standard__recordPage",
      attributes: {
        recordId: "a03B0000002tEurIAE",
        objectApiName: "namespace__ObjectName", // objectApiName is optional
        actionName: "view",
      },
    });
  }

  navigateToRecordEditPage() {
    // Opens the Account record modal
    // to view a particular record.
    this[NavigationMixin.Navigate]({
      type: "standard__recordPage",
      attributes: {
        recordId: "001B000000ZBz22IAD",
        objectApiName: "Account", // objectApiName is optional
        actionName: "edit",
      },
    });
  }

  navigateToRelatedList() {
    // Navigate to the CaseComments related list page
    // for a specific Case record.
    this[NavigationMixin.Navigate]({
      type: "standard__recordRelationshipPage",
      attributes: {
        recordId: "500xx000000Ykt4AAC",
        objectApiName: "Case",
        relationshipApiName: "CaseComments",
        actionName: "view",
      },
    });
  }

  navigateToTabPage() {
    // Navigate to a specific CustomTab.
    this[NavigationMixin.Navigate]({
      type: "standard__navItemPage",
      attributes: {
        // CustomTabs from managed packages are identified by their
        // namespace prefix followed by two underscores followed by the
        // developer name. E.g. 'namespace__TabName'
        apiName: "CustomTabName",
      },
    });
  }

  navigateToWebPage() {
    // Navigate to a URL
    this[NavigationMixin.Navigate](
      {
        type: "standard__webPage",
        attributes: {
          url: "http://salesforce.com",
        },
      },
      true, // Replaces the current page in your browser history with the URL
    );
  }
}
```

**See Also**

- [PageReference Types](https://developer.salesforce.com/docs/platform/lwc/reference/reference-page-reference-type.md)
- [Navigate to a URL-Addressable Component](https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-url-addressable.md)
