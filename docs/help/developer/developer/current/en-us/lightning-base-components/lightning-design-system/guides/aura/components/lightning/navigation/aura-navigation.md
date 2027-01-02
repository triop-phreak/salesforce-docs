---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49da3a8c34c2d408c6afd884f2797159d81a939a3653a27d5a9fc007012f9769
title: Navigation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/navigation/aura-navigation.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-navigation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb69afe534b6bc083403c886d3e7206e68367f1049cb3eba29eb68b5b25ed357
products:
  - Salesforce Platform
---
# Navigation

**`lightning:navigation`**

Generates URL for a given pageReference. This component requires API version 43.0 and later.

For Aura components only. For LWC development, use [`lightning/navigation`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-navigation.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Mobile Offline


**Develop**


Use `lightning:navigation` component to navigate to a given pageReference or to generate a URL from a pageReference.

The following example generates a URL to an Account Object home based on its pageReference and sets the URL on an `<a>` element. The example assumes that you're creating the component for a custom Lightning Component tab or a Lightning page by implementing `force:appHostable` and `flexipage:availableForAllPageTypes`.

```html
<aura:component implements="force:appHostable,flexipage:availableForAllPageTypes">
  <aura:attribute name="url" type="String" />
  <aura:attribute name="pageReference" type="Object" />
  <aura:handler name="init" value="{! this }" action="{! c.init }" />
  <lightning:navigation aura:id="navService" />
  <a href="{!v.url}">Link</a>
</aura:component>
```

In your client-side controller, set the `pageReference` attribute for the Account home page. Set the URL on your link using the `generateUrl()` method, which is useful for opening links in a new tab. Depending on whether you’re using the new URL format available as part of the Summer ’18 critical update, you might see a URL that begins with the new format `/lightning/cmp/` or the old format `one/one.app#/cmp/`.

```javascript
({
  init: function (cmp, event, helper) {
    var navService = cmp.find("navService");
    // Sets the route to /lightning/o/Account/home
    var pageReference = {
      type: "standard__objectPage",
      attributes: {
        objectApiName: "Account",
        actionName: "home",
      },
    };
    cmp.set("v.pageReference", pageReference);
    // Set the URL on the link or use the default if there's an error
    var defaultUrl = "#";
    navService.generateUrl(pageReference).then(
      $A.getCallback(function (url) {
        cmp.set("v.url", url ? url : defaultUrl);
      }),
      $A.getCallback(function (error) {
        cmp.set("v.url", defaultUrl);
      }),
    );
  },
});
```

You can also navigate directly to a page using a `onclick` handler.

```html
<lightning:navigation aura:id="navService" />
<a href="{!v.url}" onclick="{!c.handleClick}">Link</a>
<lightning:button label="Navigate" onclick="{!c.handleClick}" />
```

In your client-side controller, use the `navigate()` method to navigate to the page.

```javascript
({
  handleClick: function (cmp, event, helper) {
    var navService = cmp.find("navService");
    // Uses the pageReference definition in the init handler
    var pageReference = cmp.get("v.pageReference");
    event.preventDefault();
    navService.navigate(pageReference);
  },
});
```

## Working with the `PageReference` Object

`PageReference` is a reference to a page, providing a well-defined structure that describes the page type and its corresponding values. You should use the `PageReference` definitions instead of attempting to parse the URL directly. The following `PageReference` properties are supported.

| Property   | Type   | Description                                                                                                                                                                          |
| ---------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| type       | string | Required. The API name of the PageDefinition.                                                                                                                                        |
| attributes | object | Required. Values for each attribute specified by the PageDefinition.                                                                                                                 |
| state      | object | Additional parameters, such as `filterName`, which is tied to the query string of the URL in Lightning Experience. The routing framework doesn't depend on `state` to render a page. |

For example, to set the route to `/lightning/o/Account/list?filterName=MyAccounts`:

```javascript
var pageReference = {
  type: "standard__objectPage",
  attributes: {
    objectApiName: "Account",
    actionName: "list",
  },
  state: {
    filterName: "MyAccounts",
  },
};
```

For more information on the `PageReference` object, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_navigation.htm).



**Specifications**



