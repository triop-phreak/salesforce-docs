---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bda389dcd64d1cbdc8856cc9d29e5204593647c63b0d8d139233479d7240f90c
title: Navigate to a URL-Addressable Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-navigate-url-addressable.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-url-addressable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea226f62108e36ef3a60153908d1675d9647ca396f2533669f2052d6a81ecde8
products:
  - Salesforce Platform
---
# Navigate to a URL-Addressable Component

You can navigate to a component that defines the `lightning__UrlAddressable` target in the component's `.js-meta.xml` configuration file. `lightning__UrlAddressable` is supported only in Lightning Experience and the Salesforce mobile app. It's also supported in custom apps, such as in a Lightning console app. This target isn't supported in Experience Builder sites, since it interferes with custom domain and CDN support.

To make the component available for navigation, set the `<isExposed>` tag to true. The `<apiVersion>` tag has no impact on the `lightning__UrlAddressable` target and can be set to an earlier version.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>61.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__UrlAddressable</target>
    </targets>
</LightningComponentBundle>
```

To navigate to the component, use the `standard__component` page reference type. Include the required `attributes` and optional `state` objects.

```javascript
this[NavigationMixin.Navigate]({
  type: "standard__component",
  attributes: {
    componentName: "c__MyComponent",
  },
  state: {
    c__optionalState: "stateValue",
  },
});
```

The `standard__component` page reference type has the `componentName` attribute that takes in a component name in the format `namespace__componentName`.

You can pass any key and value in the `state` object. The key must include a namespace, and the value must be a string. If you don’t have a registered namespace, add the default namespace of `c__`, like with `c__MyComponent`.

## Pass State Information to a Component

A component with the `lightning__UrlAddressable` target has a URL with the format `/lightning/cmp/c__MyComponent?c__mystate=value`. You can pass a property value to your URL-addressable component when navigating like this.

```javascript
// navToComponentWithState.js
import { LightningElement } from "lwc";
import { NavigationMixin } from "lightning/navigation";

export default class NavToComponentWithState extends NavigationMixin(LightningElement) {
  navigateToComponent() {
    this[NavigationMixin.Navigate]({
      // Pass in pageReference
      type: "standard__component",
      attributes: {
        componentName: "c__myComponent",
      },
      state: {
        c__propertyValue: "2000",
      },
    });
  }
}
```

In your URL-addressable component, `myComponent`, use a getter to return the property value from the `state` object.

```javascript
// myComponent.js
import { LightningElement, wire, api } from "lwc";
import { CurrentPageReference } from "lightning/navigation";

export default class MyComponent extends LightningElement {
  @wire(CurrentPageReference)
  currentPageRef;

  @api propertyValue;

  get propertyValue() {
    return this.currentPageRef.state.c__propertyValue;
  }
}
```

## Example: Navigate to a Component From an App Page

This example shows a component `navToComponent` with a button that opens a URL-addressable component. Its `.js-meta.xml` configuration file includes the `lightning__AppPage` target only. It assumes that you've added the `navToComponent` component to an app page using Lightning App Builder.


```html
<!-- navToComponent.html -->
<template>
  <lightning-button
  label="Go to Component"
  class="slds-var-m-around_medium"
  onclick={navigateToComponent}
  ></lightning-button>
</template>
```

The component's JavaScript passes in a page reference to the [`[NavigationMixin.Navigate](https://developer.salesforce.com/docs/platform/lwc/guide/pageReference, [replace])` method](use-navigate-basic.md) using the `standard__component` type.

```javascript
// navToComponent.js
import { LightningElement } from "lwc";
import { NavigationMixin } from "lightning/navigation";

export default class NavToComponent extends NavigationMixin(LightningElement) {
  navigateToComponent() {
    this[NavigationMixin.Navigate]({
      // Pass in pageReference
      type: "standard__component",
      attributes: {
        componentName: "c__myComponent",
      },
    });
  }
}
```

## Example: Navigate to a Component in a Lightning Console App

This example shows a component `workspaceOpenTab` with a button that opens a URL-addressable component in a new workspace tab. Its `.js-meta.xml` configuration file includes the `lightning__AppPage` target only. It assumes that you've added the `workspaceOpenTab` component to a Lightning console app.


```html
<!-- workspaceOpenTab.html -->
<template>
  <div class="slds-m-around_medium">
      <lightning-button label="Open Tab" onclick={handleOpen}>
      </lightning-button>
  </div>
</template>
```

The component's JavaScript calls the [`openTab()` method](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lightning_opentab.htm) from `lightning/platformWorkspaceApi`.

```javascript
// workspaceOpenTab.js
import { LightningElement, wire } from "lwc";
import { NavigationMixin } from "lightning/navigation";
import { IsConsoleNavigation, openTab } from "lightning/platformWorkspaceApi";

export default class WorkspaceOpenTab extends NavigationMixin(LightningElement) {
  @wire(IsConsoleNavigation) isConsoleNavigation;

  async handleOpen() {
    if (!this.isConsoleNavigation) {
      return;
    }
    try {
      await openTab({
        pageReference: {
          type: "standard__component",
          attributes: {
            componentName: "c__myComponent",
          },
          state: {
            c__stateKey: "stateValue",
          },
        },
        icon: "utility:sparkles",
        label: "My Component",
      });
    } catch (error) {
      // handle error
    }
  }
}
```

`myComponent` displays the URL and page reference information that's defined by the `workspaceOpenTab` component. The `myComponent.js-meta.xml` configuration file includes the `lightning__UrlAddressable` target.

```html
<!-- myComponent.html -->
<template>
  <div class="slds-var-m-around_medium">
    <p>Component URL: {connectedCallbackUrl}</p>
    <p>Current page reference:</p>
    <pre><code>{currentPageRefFormatted}</code></pre>
  </div>
</template>
```

The component's JavaScript uses the `CurrentPageReference` wire adapter to return page reference information. In this example, the URL returns `https://MyDomainName.my.salesforce.com/lightning/cmp/c__myComponent?c__mystate=value&uid=_uniqueId_`.

```javascript
// myComponent.js
import { LightningElement, wire } from "lwc";
import { CurrentPageReference } from "lightning/navigation";

export default class MyComponent extends LightningElement {
  @wire(CurrentPageReference)
  currentPageRef;

  connectedCallbackUrl;

  connectedCallback() {
    this.connectedCallbackUrl = window.location.href;
  }

  get currentPageRefFormatted() {
    return JSON.stringify(this.currentPageRef, undefined, 2);
  }
}
```

In a Lightning console app, navigating to a component displays the component in a new tab. To prevent the app from opening a new tab if the tab with the component is already opened, pass in a `uid` value to the `state` object.

```javascript
this[NavigationMixin.Navigate]({
  type: "standard__component",
  attributes: {
    componentName: "c__MyComponent",
  },
  state: {
    c__mystate: "value",
    uid: "1",
  },
});
```

**See Also**

- [Navigate to Different Page Types](https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-page-types.md)
- [_Salesforce Console Developer Guide_: Methods for Workspace Tabs and Subtabs in Lightning Experience](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_methods_lightning_workspaceAPI.htm)
