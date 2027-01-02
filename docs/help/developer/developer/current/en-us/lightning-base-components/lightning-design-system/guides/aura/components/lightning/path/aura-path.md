---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c81e7670bad16036b104c0f617f5eb83a4df78b04a8a101f18c0c474f26ba1f
title: Path (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/path/aura-path.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-path.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22a9570d7e2768b120cde74ab85668d665d0023e828bfe432aa2d8f700d0efb5
products:
  - Salesforce Platform
---
# Path (Beta)

**`lightning:path`**

Displays a path driven by a picklist field and Path Setup metadata. This component requires API 41.0 and later. For Aura components only.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


**note:** `lightning:path` is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

A `lightning:path` component displays the progress of a process, which is based on the picklist field that's specified by Path Settings in Setup. The path is rendered as a horizontal bar with a chevron for each picklist item. The key fields and guidance for success are displayed below the path.

This example changes the path variant depending on which stage is clicked.

```html
<aura:component
  implements="flexipage:availableForAllPageTypes,flexipage:availableForRecordHome,force:hasRecordId"
>
  <aura:attribute name="variant" type="String" default="non-linear" />
  <aura:attribute name="hideUpdateButton" type="Boolean" default="false" />
  <lightning:path
    aura:id="path"
    recordId="{!v.recordId}"
    variant="{!v.variant}"
    hideUpdateButton="{!v.hideUpdateButton}"
    onselect="{!c.handleSelect}"
  />
</aura:component>
```

The client-side controller displays a toast with the step name that's clicked.

```javascript
({
  handleSelect: function (component, event, helper) {
    var stepName = event.getParam("detail").value;
    var toastEvent = $A.get("e.force:showToast");
    toastEvent.setParams({
      title: "Success!",
      message: "Toast from " + stepName,
    });
    toastEvent.fire();
  },
});
```

## Usage Considerations

If an invalid attribute value is used, an error is displayed in place of the component.

Implementing the `force:hasRecordId` interfaces provides the record Id of the record that's currently viewed to the component. To make your component available in Lightning App Builder, implement the `flexipage:availableForAllPageTypes` interface, which enables admins to drag-and-drop the component onto a Lightning page easily.

To use a path component in the Salesforce app, display it in a custom tab.



**Specifications**



