---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9c5704f8290e4d7ab33a54d85c71b2b6bc66f5b9b26698225a99749064ebba5
title: setUtilityLabel() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lightning-setutilitylabel.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-setutilitylabel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: adb3f3ef64b89bbb21633392d38caf0d991e5ad91cabdb45adade972e0b24a43
products:
  - Service Cloud
---



# setUtilityLabel() for Lightning Experience

Sets the label of a utility. This text is displayed in the utility bar. This method isn’t supported for Lightning Web Components (LWC).

For LWC usage, see [updateUtility() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-updateutility.md).

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility of which to set the label. Optional when called within a utility.|
|`label`|string|The label of the utility displayed in the utility bar.|

## Aura Components Sample Code

This component, when added to a single-column Lightning page used in a utility bar, sets the label of the utility to “My Favorite Utility” when the button is pressed.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:utilityBarAPI aura:id="utilitybar" />
    <lightning:button label="Set Utility Label" onclick="{! c.handleSetUtilityLabel }" />
</aura:component>
```

Controller code:

```javascript
({
    handleSetUtilityLabel : function(component, event, helper) {
        var utilityAPI = component.find("utilitybar");
        utilityAPI.setUtilityLabel({
            label: "My Favorite Utility"
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to `true`.


