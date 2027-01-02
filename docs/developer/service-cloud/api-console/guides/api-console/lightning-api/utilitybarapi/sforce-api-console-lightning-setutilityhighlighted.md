---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5825deaf5e48e145a8ea458ff3c1afd1aa5f72d40ca3a8564cad6957f0cdee7a
title: setUtilityHighlighted() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lightning-setutilityhighlighted.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-setutilityhighlighted.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9dd72c6b04c836eb63a56a376b3291d87cc42171786fd76e33472ca368d75180
products:
  - Service Cloud
---



# setUtilityHighlighted() for Lightning Experience

Sets a utility as highlighted, giving it a badge and a more prominent background color. This method isn’t supported for Lightning Web Components (LWC).

For LWC usage, see [updateUtility() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-updateutility.md).

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility to highlight. Optional when called within a utility.|
|`highlighted`|boolean|Whether the utility is highlighted. Makes a utility more prominent by giving it a different background color.|

## Aura Components Sample Code

This component, when added to a single-column Lightning page used in a utility bar, sets a utility as highlighted when the button is pressed.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:utilityBarAPI aura:id="utilitybar" />
    <lightning:button label="Set Utility Highlighted" onclick="{! c.handleSetUtilityHighlighted}" />
</aura:component>
```

Controller code:

```javascript
({
    handleSetUtilityHighlighted : function(component, event, helper) {
        var utilityAPI = component.find("utilitybar");
        utilityAPI.setUtilityHighlighted({
            highlighted: true
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to `true`.


