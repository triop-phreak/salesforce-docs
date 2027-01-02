---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df0768ddd4649a3bb7ab62bdd04b6620ef170198c7d6840bb06a4f50b201f108
title: Picklist Path (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/picklistPath/aura-picklist-path.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-picklist-path.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58a1ace29a04b58c0652207ce53285e887b8419b34e51c8abd92ed4bf9537c11
products:
  - Salesforce Platform
---
# Picklist Path (Beta)

**`lightning:picklistPath`**

Displays a path based on a specified picklist field. This component requires API 41.0 and later. For Aura components only.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


**note:** `lightning:picklistPath` is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

A `lightning:picklistPath` component displays the progress of a process, which is based on the picklist field specified by the `picklistFieldApiName` attribute. The path is rendered as a horizontal bar with one chevron for each picklist item. Paths created by this component do not have key fields or guidance and do not display the Mark Complete button.

This example creates a path for contact records that's based on the record ID and the LeadSource picklist field.

```html
<aura:component
  implements="flexipage:availableForAllPageTypes,flexipage:availableForRecordHome,force:hasRecordId"
>
  <lightning:picklistPath
    aura:id="picklistPath"
    recordId="{!v.recordId}"
    variant="non-linear"
    picklistFieldApiName="LeadSource"
    onselect="{!c.handleSelect}"
  >
  </lightning:picklistPath>
</aura:component>
```

Clicking a step in the path displays a toast with the step name that's clicked.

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

To create a path based on forecast categories, use the `ForecastCategoryName` field.

If an invalid attribute value is used, an error is displayed in place of the component.

Implementing the `force:hasRecordId` interfaces provides the record Id of the record that's currently viewed to the component. To make your component available in Lightning App Builder, implement the `flexipage:availableForAllPageTypes` interface, which enables admins to drag-and-drop the component onto a Lightning page easily.

To use a path component in the Salesforce app, display it in a custom tab.

On mobile devices, labels on the chevrons are truncated, and the label for the currently selected item is displayed below the horizontal bar.



**Specifications**



