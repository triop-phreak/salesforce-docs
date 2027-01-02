---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 525517b95d667405838a5272fd6a0904d230808a9b0dc616ff4fb2a6bb257ad1
title: setPanelHeaderLabel() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lightning-setpanellabel.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-setpanellabel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1a8752b4284a95eb0b8ceeabb5d17789feb138b2153eb54bdc0e4d16ddf9ac3
products:
  - Service Cloud
---



# setPanelHeaderLabel() for Lightning Experience

Sets the label of a utility’s panel. This label is displayed in the utility panel header. This method isn’t supported for Lightning Web Components (LWC).

For LWC usage, see [updatePanel()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-updatepanel.md).

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility to set the panel header label on. Optional when called within a utility.|
|`label`|string|The label of the utility displayed in the panel header.|

## Aura Components Sample Code

This component, when added to a single-column Lightning page used in a utility bar, sets the label of the utility panel to “My Utility” when the button is pressed.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:utilityBarAPI aura:id="utilitybar" />
    <lightning:button label="Set Panel Header Label" onclick="{! c.handleSetPanelHeaderLabel }" />
</aura:component>
```

Controller code:

```javascript
({
    handleSetPanelHeaderLabel : function(component, event, helper) {
        var utilityAPI = component.find("utilitybar");
        utilityAPI.setPanelHeaderLabel({
            label: "My Utility"
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to `true`.


