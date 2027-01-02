---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c09c41fd4525856d8960e9e461afc5be1eeea20cacfcd62f962920066c4b3c93
title: Spinner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/spinner/aura-spinner.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-spinner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30a3bc5e4e8b9aa39ce3a07267a6f34e1c316349c68e9e0d059de35b7939368a
products:
  - Salesforce Platform
---

# Spinner

**`lightning:spinner`**

Displays an animated spinner.

For Aura components only. For LWC development, use [`lightning-spinner`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-spinner.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:spinner` displays an animated spinner image to indicate that a feature is loading. This component can be used when retrieving data or anytime an operation doesn't immediately complete.

The `variant` attribute changes the appearance of the spinner. If you set `variant="brand"`, the spinner matches the Lightning Design System brand color. Setting `variant="inverse"` displays a white spinner. The default spinner color is dark blue.

This component implements styling from [spinners](https://v1.lightningdesignsystem.com/components/spinners/) in the Lightning Design System.

Here is an example.

```html
<aura:component>
  <lightning:spinner variant="brand" size="large" />
</aura:component>
```

`lightning:spinner` is intended to be used conditionally. You can use `aura:if` or the Lightning Design System utility classes to show or hide the spinner.

```html
<aura:component>
  <lightning:button label="Toggle" variant="brand" onclick="{!c.toggle}" />
  <div class="exampleHolder">
    <lightning:spinner aura:id="mySpinner" />
  </div>
</aura:component>
```

This client-side controller toggles the `slds-hide` class on the spinner.

```javascript
({
  toggle: function (cmp, event) {
    var spinner = cmp.find("mySpinner");
    $A.util.toggleClass(spinner, "slds-hide");
  },
});
```



**Specifications**



