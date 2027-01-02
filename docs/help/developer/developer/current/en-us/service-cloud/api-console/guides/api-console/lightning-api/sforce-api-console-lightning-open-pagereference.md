---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0077d906822ee578ee4329ee6f11b2b48409f745c5bea9795c3469d4dba74321
title: Using Page References to Open Console Workspace Tabs and Subtabs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/sforce-api-console-lightning-open-pagereference.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-open-pagereference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd6d6cb0bb2c7085054b08c0f4a41c0a021f3355633a7f034af11d5c6e344a83
products:
  - Service Cloud
---

# Using Page References to Open Console Workspace Tabs and Subtabs

You can navigate to different page types, including a URL addressable custom component. To make a custom component URL addressable using LWC, use the `lightning__UrlAddressable` target. To make an Aura component URL addressable, implement the `lightning:isUrlAddressable` interface on your custom component.

## Use Page References in LWC

You can use a page reference to open different page types in a tab or subtab. This example opens a subtab using [openTab()](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-opentab.md) to display the view page on a specified PersonAccount record.


```javascript
import { LightningElement, wire } from 'lwc';
import { EnclosingTabId, openSubtab } from 'lightning/platformWorkspaceApi';

export default class MyComponent extends LightningElement {
  @wire(EnclosingTabId) enclosingTabId;

  openAnotherSubTab() {
    if (!this.enclosingTabId) {
      return;
    }
    openSubtab(this.enclosingTabId, {
      pageReference: {
        type: 'standard__objectPage',
        attributes: {
          recordId: '001xx000003DGg0AAG',
          objectApiName: 'PersonAccount',
          actionName: 'view',
        },
      },
    });
  }
}
```


## Navigate to a URL Addressable Component in LWC

Making a component URL addressable provides the following benefits for console apps:

- Future-proofs your apps from changes in URL formats.
- Generates a user-friendly URL for your tabs.
- Opens an Aura component as a subtab, even if called from a utility, a hover, or another page.
- Allows a mechanism to conditionally open a given component more than once or redirect to an already open workspace or subtab using the `uid` parameter.

  **warning:** Other uses for the `uid` parameter that are not explicitly outlined in this document are not supported.

For example, you have a URL addressable `myComponent` component, and a `workspaceOpenTab` component that navigates to the addressable component.

To make `myComponent` available for navigation, set the `<isExposed>` tag to true in the `myComponent.js-meta.xml` configuration file. The `<apiVersion>` tag has no impact on the `lightning__UrlAddressable` target and can be set to an earlier version.

```xml
<!-- myComponent.js-meta.xml -->
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>61.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__UrlAddressable</target>
    </targets>
</LightningComponentBundle>
```

`myComponent` displays the URL and page reference information that the `workspaceOpenTab` component passes in.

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

The component's JavaScript uses the `CurrentPageReference` wire adapter to return page reference information. In this example, the URL returns `https://MyDomainName.my.salesforce.com/lightning/cmp/c__myComponent?c__mystate=value&uid=_uniqueId_`.


```javascript
// myComponent.js
import { LightningElement, wire } from 'lwc';
import { CurrentPageReference } from 'lightning/navigation';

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


This `workspaceOpenTab` has a button that opens the URL addressable component in a new workspace tab. Its `.js-meta.xml` configuration file includes the `lightning__AppPage` target only. It assumes that you add the `workspaceOpenTab` component to a Lightning console app.


```html
<!-- workspaceOpenTab.html -->
<template>
  <div class="slds-m-around_medium">
    <lightning-button label="Open Tab" onclick={handleOpen}>
    </lightning-button>
  </div>
</template>
```


The component's JavaScript calls the [openTab()](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-opentab.md) method from `lightning/platformWorkspaceApi`. To prevent the app from opening a new tab if the tab with the component is already opened, pass in a `uid` value to the `state` object.


```javascript
// workspaceOpenTab.js
import { LightningElement, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { IsConsoleNavigation, openTab } from 'lightning/platformWorkspaceApi';

export default class WorkspaceOpenTab extends NavigationMixin(LightningElement) {
  @wire(IsConsoleNavigation) isConsoleNavigation;

  async handleOpen() {
    if (!this.isConsoleNavigation) {
      return;
    }
    try {
      await openTab({
        pageReference: {
          type: 'standard__component',
          attributes: {
            componentName: 'c__myComponent',
          },
          state: {
            c__stateKey: 'stateValue',
            uid: "1",
          },
        },
        icon: 'utility:sparkles',
        label: 'My Component',
      });
    } catch (error) {
      // handle error
    }
  }
}
```


## Use Page References in Aura Components

To create a page reference we can use to open workspace tabs and subtabs, let’s create greetings.cmp, and implement `lightning:isUrlAddressable`. This component displays “Hello, \<name>” where a URL parameter, `c__name`, provides the name when the component is opened. The component also defines a `pageReference` that we can use to navigate to it.

```html
<aura:component implements="lightning:isUrlAddressable">
  <aura:attribute name="name" type="String" description="The person that will be greeted" />
  <aura:handler name="init" value="{!this}" action="{!c.init}" />
  <aura:handler name="change" value="{!v.pageReference}" action="{!c.handlePageChange}" />
  <h1>Greeting Page</h1>
  <div>Hello, {!v.name}</div>
</aura:component>
```

The JavaScript controller greetingsController.js handles URL parameters in the `init` method and assigns the `name` attribute using that URL parameter.

```javascript
({
  init: function (cmp, evt, hlp) {
    var myPageRef = cmp.get("v.pageReference");
    var name = myPageRef && myPageRef.state ? myPageRef.state.c__name : "World";
    cmp.set("v.name", name);
  },
  handlePageChange: function (cmp, evt, hlp) {
    var myPageRef = cmp.get("v.pageReference");
    var name = myPageRef && myPageRef.state ? myPageRef.state.c__name : "World";
    cmp.set("v.name", name);
  },
});
```

Now let’s create openGreetings.cmp, which includes an input field to set the `c__name` URL parameter when we open greetings.cmp.

```html
<aura:component>
  <aura:attribute name="pageReference" type="Object" />
  <lightning:workspaceAPI aura:id="workspace" />
  <lightning:button label="Open Greeting in Subtab" onclick="{!c.openSubtab}" />
  <lightning:input label="Name" name="myname" />
</aura:component>
```

The controller openGreetingsController.js uses [`openSubtab()`](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-opensubtab.md) and sets `c__name` to the value of the `myname` input field. You can use the `uid` parameter to conditionally dedupe tabs and subtabs. Omit the `uid` to open a new tab or subtab every time.

```javascript
({
  openSubtab: function (component, event, helper) {
    var workspaceAPI = component.find("workspace");
    workspaceAPI.getEnclosingTabId().then(function (enclosingTabId) {
      workspaceAPI
        .openSubtab({
          parentTabId: enclosingTabId,
          pageReference: {
            type: "standard__component",
            attributes: {
              componentName: "c__greetings",
            },
            state: {
              uid: "1",
              c__name: component.get("v.myName"),
            },
          },
        })
        .then(function (subtabId) {
          console.log("The new subtab ID is:" + subtabId);
        })
        .catch(function (error) {
          console.log("error");
        });
    });
  },
});
```

Now that we have everything set up, we can test our components by creating a custom tab in Setup for `openGreetings.cmp`. Add the custom tab to a console app and open the console app. Select the custom tab from the nav menu to open `openGreetings.cmp`. Enter a name and click “Open Greeting in Subtab.” `greetings.cmp` opens as a subtab and displays its greeting with the provided name.

**See Also**

- [_Lightning Web Components Developer Guide_: Basic Navigation](https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-basic.html)
- [_Lightning Web Components Developer Guide_: `pageReference` Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-page-reference-type.html)
- [_Aura Components Developer Guide_: Navigate Across Your Apps with Page References](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_navigation.htm)
