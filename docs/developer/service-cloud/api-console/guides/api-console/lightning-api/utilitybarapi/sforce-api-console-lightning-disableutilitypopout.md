---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80cc9f7d617bdce184e1d3249615868cecbd346cd731ce73852ee6a69def721e
title: disableUtilityPopOut() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lightning-disableutilitypopout.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-disableutilitypopout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c95dff6c45edb472a00ceb87d2fdbc696439d173a58b45fb67630427974f7417
products:
  - Service Cloud
---

# disableUtilityPopOut() for Lightning Experience

Disables pop-out for a utility. This method isn’t supported for Lightning Web Components (LWC).

For LWC usage, see [enablePopout()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-enablepopout.md).

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility to disable pop-out for. Optional when called within a utility.|
|`disabled`|boolean|If true, disables pop-out and removes the pop-out icon for a utility that isn’t popped out. If the utility is already popped out, the pop-out icon is disabled.   If `disabledText` is provided, the pop-out icon isn’t removed, but it’s disabled.|
|`disabledText`|string|Hover text for the pop-out and pop-in icons if `disabled` is set to true. Optional.|

## Aura Components Sample Code

This component has a button that, when pressed, disables utility pop-out.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:utilityBarAPI aura:id="utilitybar" />
    <lightning:button label="Disable Utility Pop-Out" onclick="{! c.handleDisableUtilityPopOut }" />
</aura:component>
```

Controller code:

```javascript
({
    handleDisableUtilityPopOut : function(component, event, helper) {
        var utilityAPI = component.find("utilitybar");
        utilityAPI.disableUtilityPopOut({
            disabled: true,
            disabledText: "Pop-out is disabled"
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to `true`.

