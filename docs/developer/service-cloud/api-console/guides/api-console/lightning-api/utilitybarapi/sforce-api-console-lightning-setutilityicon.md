---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7ce700fc545840856bfc2c7416f2437688493ff953cde3d29c5cf74f240d893
title: setUtilityIcon() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lightning-setutilityicon.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-setutilityicon.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 740e7ed4ec9049ca430757a3d1f5d08ff0eb41c9c6f104e672a9304c30b4d58b
products:
  - Service Cloud
---



# setUtilityIcon() for Lightning Experience

Sets the icon of a utility. This icon is displayed in the utility bar. This method isn’t supported for Lightning Web Components (LWC).

For LWC usage, see [updateUtility() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-updateutility.md).

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility on which to set the icon. Optional when called within a utility.|
|`icon`|string|An SLDS utility icon key that is displayed in the utility bar. See a full list of utility icon keys on the [SLDS reference site](https://www.lightningdesignsystem.com/icons/).|
|`options`|object|Optional. Additional options that modify the appearance of the utility icon.<ul><li>`iconVariant`—Changes the utility icon color. Available types are `success` (![green success color](https://developer.salesforce.com/media/api-console/success_green.png)), `warning` (![yellow warning color](https://developer.salesforce.com/media/api-console/warning_yellow.png)), and `error` (![red error color](https://developer.salesforce.com/media/api-console/error_red.png)).</li></ul>|

## Aura Components Sample Code

This component, when added to a single-column Lightning page used in a utility bar, sets the icon of the utility to a green SLDS “insert_tag_field” icon when the button is pressed.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:utilityBarAPI aura:id="utilitybar" />
    <lightning:button label="Set Utility Icon" onclick="{! c.handleSetUtilityIcon }" />
</aura:component>
```

Controller code:

```javascript
({
    handleSetUtilityIcon : function(component, event, helper) {
        var utilityAPI = component.find("utilitybar");
        utilityAPI.setUtilityIcon({
            icon: "insert_tag_field",
            options:{
                iconVariant:"success"
            }
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to `true`.


