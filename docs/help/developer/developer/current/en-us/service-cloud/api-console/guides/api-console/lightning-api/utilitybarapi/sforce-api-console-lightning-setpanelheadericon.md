---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c55603c8c0b7495b3d01c41f7c6113221db7ac5ea6e12fead4e7c7da8c2709f
title: setPanelHeaderIcon() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lightning-setpanelheadericon.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-setpanelheadericon.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe554546fefa3cd26168899529297cac775434b30b9e88066165343f75b04b2b
products:
  - Service Cloud
---



# setPanelHeaderIcon() for Lightning Experience

Sets the icon of a utility’s panel. This icon is displayed in the utility panel header. This method isn’t supported for Lightning Web Components (LWC).

For LWC usage, see [updatePanel()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-updatepanel.md).

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility to set the panel header icon on. Optional when called within a utility.|
|`icon`|string|An SLDS utility icon key. This is displayed in the utility bar. See a full list of utility icon keys on the [SLDS reference site](https://www.lightningdesignsystem.com/icons/).|
|`options`|object|Optional. Additional options that modify the appearance of the utility panel icon.<ul><li>`iconVariant`—Changes the utility panel icon color. Available types are `success` (![green success color](https://developer.salesforce.com/media/api-console/success_green.png)), `warning` (![yellow warning color](https://developer.salesforce.com/media/api-console/warning_yellow.png)), and `error` (![red error color](https://developer.salesforce.com/media/api-console/error_red.png)).</li></ul>|

## Aura Components Sample Code

This component, when added to a single-column Lightning page used in a utility bar, sets the icon of the utility panel to a yellow SLDS “frozen” icon when the button is pressed.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:utilityBarAPI aura:id="utilitybar" />
    <lightning:button label="Set Panel Header Icon" onclick="{! c.handleSetPanelHeaderIcon }" />
</aura:component>
```

Controller code:

```javascript
({
    handleSetPanelHeaderIcon : function(component, event, helper) {
        var utilityAPI = component.find("utilitybar");
        utilityAPI.setPanelHeaderIcon({
            icon: “frozen”
            options:{
                iconVariant:"warning"
            }
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to `true`.


