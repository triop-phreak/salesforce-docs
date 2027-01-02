---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb8ea6da1bdec1b415a7d62955b89924d80a21b8d498a5ec83d4de4678ef1026
title: setPanelWidth() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lightning-setpanelwidth.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-setpanelwidth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e81cab91bd1cbd049ad6a4ae91f65fc223f41d00a9ce3034e243a9e233acf2c1
products:
  - Service Cloud
---



# setPanelWidth() for Lightning Experience

Sets a utility panel’s width. This method isn’t supported for Lightning Web Components (LWC).

For LWC usage, see [updatePanel()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-updatepanel.md).

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility of which to set the width. Optional when called within a utility.|
|`widthPX`|integer|The width of the utility panel in pixels.|

## Aura Components Sample Code

This component, when added to a single-column Lightning page used in a utility bar, sets the width of the utility panel to 800 pixels when the button is pressed.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:utilityBarAPI aura:id="utilitybar" />
    <lightning:button label="Set Panel Width" onclick="{! c.handleSetPanelWidth }" />
</aura:component>
```

Controller code:

```javascript
({
    handleSetPanelWidth : function(component, event, helper) {
        var utilityAPI = component.find("utilitybar");
        utilityAPI.setPanelWidth({
            widthPX: 800
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to `true`.


