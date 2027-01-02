---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9feb45e04c582d9a61c7b13ff0d5975db831a8aa1c66769996426018ccb8fabb
title: openUtility() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lightning-openutility.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-openutility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 944cd7d0b180dec29a6e44ce409abf1d80b81aef0ebba4a77cc0fed8d3fcd92f
products:
  - Service Cloud
---



# openUtility() for Lightning Experience

Opens a utility. If the utility is already open, this method has no effect. Only one utility can be open at a time. If another utility is already open, `openUtility()` minimizes the utility. This method isn’t supported for Lightning Web Components (LWC).

For LWC usage, see [open()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-open.md).

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility to open. Optional when called within a utility.|

## Aura Components Sample Code

This component, when added to a single-column Lightning page used in a utility bar, opens the utility when the button is pressed.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:utilityBarAPI aura:id="utilitybar" />
    <lightning:button label="Open Utility" onclick="{! c.handleOpenUtility }" />
</aura:component>

```

Controller code:

```javascript
({
    handleOpenUtility : function(component, event, helper) {
        var utilityAPI = component.find("utilitybar");
        utilityAPI.openUtility();
    }
})

```

This example opens a utility from outside of the utility, using the `utilityId` field.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:utilityBarAPI aura:id="utilitybar" />
    <lightning:button label="Open First Utility" onclick="{! c.openFirstUtility }" />
</aura:component>
```

Controller code:

```javascript
({
    openFirstUtility : function(component, event, helper) {
        var utilityAPI = component.find("utilitybar");
        utilityAPI.getAllUtilityInfo().then(function(response) {
            var myUtilityInfo = response[0];
            utilityAPI.openUtility({
                utilityId: myUtilityInfo.id
            });
       })
        .catch(function(error) {
            console.log(error);
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to `true`.


