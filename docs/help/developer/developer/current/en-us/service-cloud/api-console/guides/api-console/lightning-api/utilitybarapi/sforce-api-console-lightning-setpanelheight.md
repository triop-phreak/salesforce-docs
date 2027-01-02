---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fac48f2ee3c2dd5fef050918ba07ace1f0dbe3e6b836532a28177e3211c9d4ba
title: setPanelHeight() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lightning-setpanelheight.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-setpanelheight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00d65565d2e874891db7c04212b336e094baa1a71cc19b44df71ab0cf0a94e1b
products:
  - Service Cloud
---



# setPanelHeight() for Lightning Experience

Sets a utility panel’s height. This method isn’t supported for Lightning Web Components (LWC).

For LWC usage, see [updatePanel()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-updatepanel.md).

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility of which to set the height. Optional when called within a utility.|
|`heightPX`|integer|The height of the utility panel in pixels.|

## Aura Components Sample Code

This component, when added to a single-column Lightning page used in a utility bar, sets the height of the utility to 500 pixels when the button is pressed.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:utilityBarAPI aura:id="utilitybar" />
    <lightning:button label="Set Panel Height" onclick="{! c.handleSetPanelHeight }" />
</aura:component>
```

Controller code:

```javascript
({
    handleSetPanelHeight : function(component, event, helper) {
        var utilityAPI = component.find("utilitybar");
        utilityAPI.setPanelHeight({
            heightPX: 500
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to `true`.


