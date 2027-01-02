---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4b32643c5a1e8bf9de9d512f773262cd4590a4185457f2d3545b552da9435df
title: Breadcrumb
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/breadcrumb/aura-breadcrumb.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-breadcrumb.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 547a5db0dce62de1c46c08d5724136422540c85b8b47bd2113b6908a09106fa3
products:
  - Salesforce Platform
---
# Breadcrumb

**`lightning:breadcrumb`**

An item in the hierarchy path of the page the user is on.

For Aura components only. For LWC development, use [`lightning-breadcrumb`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-breadcrumb.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Develop**


A `lightning:breadcrumb` component displays the path of a page relative to a parent page. Breadcrumbs are nested in a `lightning:breadcrumbs` component. Each breadcrumb is actionable and separated by a greater-than sign. The order the breadcrumbs appear depends on the order they are listed in markup.

This component implements styling from [breadcrumbs](https://v1.lightningdesignsystem.com/components/breadcrumbs/) in the Lightning Design System.

Here is an example.

```html
<aura:component>
  <lightning:breadcrumbs>
    <lightning:breadcrumb label="Parent Account" href="path/to/place/1" />
    <lightning:breadcrumb label="Case" href="path/to/place/2" />
  </lightning:breadcrumbs>
</aura:component>
```

## Creating Links Using Breadcrumbs

The behavior of a breadcrumb is similar to a link for the purpose of navigation. If a link is not provided via the `href` attribute, the value defaults to `#`. Since a breadcrumb is used as navigation, we don't recommend leaving out the `href` attribute since `#` links to the same page when middle-clicked or opened in a new tab.

To provide custom navigation, use an `onclick` handler. For example, using `onclick` is useful if you're navigating using an event like `force:navigateToSObject`. If you provide a link in the `href` attribute, calling `event.preventDefault()` enables you to bypass the link and use your custom navigation instead.

```html
<aura:component>
  <lightning:breadcrumbs>
    <lightning:breadcrumb
      label="Parent Account"
      href="path/to/place/1"
      onclick="{! c.navigateToCustomPage1 }"
    />
    <lightning:breadcrumb
      label="Case"
      href="path/to/place/2"
      onclick="{! c.navigateToCustomPage2 }"
    />
  </lightning:breadcrumbs>
</aura:component>
```

Handle the `click` events in your client-side controller.

```javascript
/** Client-Side Controller **/
({
  navigateToCustomPage1: function (cmp, event) {
    event.preventDefault();
    //your custom navigation here
  },
  navigateToCustomPage2: function (cmp, event) {
    event.preventDefault();
    //your custom navigation here
  },
});
```

## Generating Breadcrumbs with `aura:iteration`

Iterate over a list of items using `aura:iteration` to generate breadcrumbs. If you don't provide a link with an `onclick` handler, `href` defaults to `#`. For example, you can create an array of breadcrumbs with label and name values. Set these values in the `init` handler.

```html
<aura:component>
  <aura:attribute name="myBreadcrumbs" type="Object" />
  <aura:handler name="init" value="{! this }" action="{! c.init }" />
  <lightning:breadcrumbs>
    <aura:iteration items="{! v.myBreadcrumbs }" var="crumbs">
      <lightning:breadcrumb
        label="{! crumbs.label }"
        onclick="{! c.navigateTo }"
        name="{! crumbs.name }"
      />
    </aura:iteration>
  </lightning:breadcrumbs>
</aura:component>
```

Load the breadcrumbs in your client-side controller.

```javascript
/* Client-Side Controller */
({
  init: function (cmp, event, helper) {
    var myBreadcrumbs = [
      { label: "Account", name: "objectName" },
      { label: "Record Name", name: "record" },
    ];
    cmp.set("v.myBreadcrumbs", myBreadcrumbs);
  },
  navigateTo: function (cmp, event, helper) {
    //get the name of the breadcrumb that's clicked
    var name = event.getSource().get("v.name");

    //your custom navigation here
  },
});
```

## Design Guidelines

A breadcrumb shows your location in an app's hierarchy, not your browsing history. Breadcrumbs are especially useful when you need to go to a parent page from another page in the app. They also help you situate yourself in the app.

Breadcrumbs are commonly used in conjunction with a tree for navigating between nested pages. The full hierarchy path is listed on a second or third level page. When you are on a page deeper than three levels, the breadcrumb should display the last two links and truncate the rest of the hierarchy path for simplicity.



**Specifications**



