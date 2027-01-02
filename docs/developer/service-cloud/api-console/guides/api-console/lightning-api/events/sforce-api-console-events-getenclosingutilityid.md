---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1505b4e0c22974d5ae7a68bd95823b0b84973a735d759fb84327738e38baf699
title: lightning:getEnclosingUtilityId
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-getenclosingutilityid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-getenclosingutilityid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4aa0af2442d9c8e0d6876f29b25d43032c003177d0bd541175b397ea6fa8c82
products:
  - Service Cloud
---

# lightning:getEnclosingUtilityId

Gets the `utilityId` of the enclosing utility. This event is fired from an Aura component, unlike other console navigation events, which are fired by the console app.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method to call when the event is fired.|

## Response

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the current utility.|


## Example

This example, when added to a single-column Lightning page used in a utility bar, displays the enclosing `utilityId`.

Component code:

```html
<aura:component implements="force:hasRecordId,flexipage:availableForAllPageTypes" access="global">
    <lightning:button label="Get Enclosing Utility ID" onclick="{! c.getEnclosingUtilityId }"/>
</aura:component>
```

Controller code:

```javascript
({
    getEnclosingUtilityId : function(component, event, helper){ 
        $A.get("e.lightning:getEnclosingUtilityId").setParams({
            callback: function(tabId) {
                alert("UtilityId: " + tabId);
            }
        }).fire();
    }
})
```

You could also use this event with a method from the Utility Bar API. This example, when used within a Lightning page in the utility bar, closes the enclosing utility.

Controller code:

```html
<aura:component implements="force:hasRecordId,flexipage:availableForAllPageTypes" access="global">
    <lightning:utilityBarAPI aura:id="utilityBar"/>
    <lightning:button label="Minimize Enclosing Utility" onclick="{! c.minimizeEnclosingUtility }"/>
</aura:component>
```

Component code:

```javascript
({
    minimizeEnclosingUtility : function(component, event, helper){ 
        var utilityBarAPI = component.find("utilityBar");
        $A.get("e.lightning:getEnclosingUtilityId").setParams({
            callback: function(tabId) {
                utilityBarAPI.minimizeUtility({tabId : tabId});
            }
        }).fire();
    }
})
```

