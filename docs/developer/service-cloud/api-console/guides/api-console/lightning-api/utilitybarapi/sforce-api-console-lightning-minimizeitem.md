---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbde70f662b594e18822127e0f49e08cf80f4d60da0ef5314731eb15e14104c6
title: minimizeUtility() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lightning-minimizeitem.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-minimizeitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07a909716a122aed85d61c254a8ee1eb1ccf124c84d712d995864cdbfe27e099
products:
  - Service Cloud
---

# minimizeUtility() for Lightning Experience

Minimizes a utility. This method isn’t supported for Lightning Web Components (LWC).

For LWC usage, see [minimize()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-minimize.md).

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility to minimize. Optional when called within a utility.|

## Aura Components Sample Code

This component minimizes the utility when the button is pressed.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:utilityBarAPI aura:id="utilitybar" />
    <lightning:button label="Minimize Utility" onclick="{! c.handleMinimizeUtility }" />
</aura:component>
```

Controller code:

```javascript
({
    handleMinimizeUtility : function(component, event, helper) {
        var utilityAPI = component.find("utilitybar");
        utilityAPI.minimizeUtility();
    }
})

```

## Response

This method returns a promise that, upon success, resolves to `true`.

