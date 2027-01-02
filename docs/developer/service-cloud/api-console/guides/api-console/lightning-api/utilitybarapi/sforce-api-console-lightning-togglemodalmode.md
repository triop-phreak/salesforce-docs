---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d157efac62bc9a097172da2692e01a86fbb945412b0b0de1ca9114965f65559
title: toggleModalMode() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lightning-togglemodalmode.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-togglemodalmode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd5052dca7125c7df83fc9dc7abcf12122440484725299b1c5d94ddd87d63e97
products:
  - Service Cloud
---

# toggleModalMode() for Lightning Experience

Toggles modal mode for a utility. While in modal mode, an overlay blocks users from using the console while the utility panel is visible. This method isn’t supported for Lightning Web Components (LWC).

For LWC usage, see [enableModal()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-enablemodal.md).

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility to open. Optional when called within a utility.|
|`enableModalMode`|boolean|Whether to enable modal mode.|

## Aura Components Sample Code

This component, when added to a single-column Lightning page used in a utility bar, has a button that, when pressed, toggles modal mode.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:utilityBarAPI aura:id="utilitybar" />
    <lightning:button label="Toggle Modal Mode" onclick="{! c.handleToggleModalMode }" />
</aura:component>
```

Controller code:

```javascript
({
    handleToggleModalMode : function(component, event, helper) {
        var utilityAPI = component.find("utilitybar");
        utilityAPI.toggleModalMode({
            enableModalMode: true
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to `true`.

