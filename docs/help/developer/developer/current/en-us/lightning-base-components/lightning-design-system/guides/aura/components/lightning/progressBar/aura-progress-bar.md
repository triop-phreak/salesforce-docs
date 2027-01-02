---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08ce4196d85e25420d79a903599e77fb61bad3f9cf63a98199ae583c115c0ca1
title: Progress Bar
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/progressBar/aura-progress-bar.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-progress-bar.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e74b9f614594362b9f3eaa724661fdbb9fb440f57e392d72e9dad3db9b67a766
products:
  - Salesforce Platform
---

# Progress Bar

**`lightning:progressBar`**

Displays a horizontal progress bar from left to right to indicate the progress of an operation. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-progress-bar`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-progress-bar.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:progressBar` component displays the progress of an operation from left to right, such as for a file download or upload.

This component implements styling from [progress bars](https://v1.lightningdesignsystem.com/components/progress-bar/) in the Lightning Design System.

This example loads the progress bar on rendering and rerendering of the component.

```html
<aura:component>
  <aura:handler name="render" value="{!this}" action="{!c.onRender}" />
  <aura:attribute name="progress" type="Integer" default="0" />
  <lightning:progressBar value="{!v.progress}" />
</aura:component>
```

Here’s the client-side controller that changes the value of the progress bar. Specifying `progress === 100 ? clearInterval(interval) : progress + 10` increases the progress value by 10% and stops the animation when the progress reaches 100%. The progress bar is updated every 200 milliseconds.

```javascript
({
  onRender: function (cmp) {
    var interval = setInterval(
      $A.getCallback(function () {
        var progress = cmp.get("v.progress");
        cmp.set(
          "v.progress",
          progress === 100 ? clearInterval(interval) : progress + 10
        );
      }),
      200
    );
  },
});
```



**Specifications**



