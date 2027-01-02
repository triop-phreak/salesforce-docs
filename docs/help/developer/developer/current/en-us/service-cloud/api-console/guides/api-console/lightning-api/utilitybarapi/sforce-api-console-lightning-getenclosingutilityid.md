---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f067a64aa6ba7aa6b587d40f658637c38aff71a6cfd24da6aac795d21fb3bd7
title: getEnclosingUtilityId() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lightning-getenclosingutilityid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getenclosingutilityid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 989e1e40e5223c31eb0eaeaec9f03eaa959bb82e0571a299cda2779609240bed
products:
  - Service Cloud
---

# getEnclosingUtilityId() for Lightning Experience

Returns the ID of the enclosing utility, or false if not within a utility. This method isn’t supported for Lightning Web Components (LWC).

For LWC usage, see [EnclosingUtilityId context wire adapter](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-enclosingutilityid.md).

## Arguments

None.

## Aura Components Sample Code

This component has a button that, when pressed, retrieves the enclosing utility’s ID.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:utilityBarAPI aura:id="utilitybar" />
    <lightning:button label="Get Enclosing Utility ID" onclick="{! c.handleGetEnclosingUtilityId }" />
</aura:component>
```

Controller code:

```javascript
({
    handleGetEnclosingUtilityId : function(component, event, helper) {
        var utilityAPI = component.find("utilitybar");
        utilityAPI.getEnclosingUtilityId().then(function(utilityId) {
            console.log(utilityId);
        })
        .catch(function(error) {
            console.log(error);
        });
    }
})

```

## Response

This method returns a promise that, upon success, resolves to the `utilityId` of the enclosing utility or `false` if not within a utility.

