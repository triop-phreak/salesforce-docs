---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 811b7024c987f783a0b1158f2acebcd66bfa0c29be8d1612247a5c86343d66ee
title: getUtilityInfo() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lightning-getutilityinfo.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getutilityinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ffb0c13ccf2050aaebe1c9a3df5c0f8f091b43c770453725e2460eb109d8567
products:
  - Service Cloud
---

# getUtilityInfo() for Lightning Experience

Returns the state of the current utility as a `utilityInfo` object. This method isn’t supported for Lightning Web Components (LWC).

For LWC usage, see [getInfo()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-getinfo.md).

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility for which to retrieve the state.|

## Aura Components Sample Code

This component has a button that, when pressed, retrieves the enclosing utility’s info and opens it if it’s not currently visible, and closes it otherwise.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:utilityBarAPI aura:id="utilitybar" />
    <lightning:button label="Get Utility Info" onclick="{! c.handleGetUtilityInfo }" />
</aura:component>

```

Controller code:

```javascript
({
    handleGetUtilityInfo : function(component, event, helper) {
        var utilityBarAPI = component.find("utilitybar");
        utilityBarAPI.getUtilityInfo().then(function(response) {
            if (response.utilityVisible) {
                utilityBarAPI.minimizeUtility();
            }
            else {
                utilityBarAPI.openUtility();
            }
        })
        .catch(function(error) {
            console.log(error);
        });
    }
})

```

## Response

This method returns a promise that resolves to a `utilityInfo` object representing the enclosing utility, containing the following fields. The promise is rejected on error.

|Name|Type|Description|
|----|----|-----------|
|`id`|string|The ID of the utility.|
|`isLoaded`|boolean|Whether the utility is loaded.|
|`utilityLabel`|string|The label of the utility.|
|`utilityIcon`|string|The SLDS icon ID of the utility’s icon.|
|`utilityIconVariant`|string|The SLDS icon variant of the utility’s icon.|
|`utilityHighlighted`|boolean|Whether the utility is highlighted.|
|`utilityVisible`|boolean|Whether the utility is visible.|
|`utilityPoppedOut`|boolean|Whether the utility is popped out.|
|`panelHeaderLabel`|string|The label of the utility panel.|
|`panelHeaderIcon`|string|The SLDS icon ID of the utility panel’s icon.|
|`panelHeaderIconVariant`|string|The SLDS icon variant of the utility panel’s icon.|
|`panelHeight`|integer|The height of the utility panel in pixels.|
|`panelWidth`|integer|The width of the utility panel in pixels|

