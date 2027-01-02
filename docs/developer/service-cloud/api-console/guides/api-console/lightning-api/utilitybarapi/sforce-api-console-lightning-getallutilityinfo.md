---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31a9878228b4a9062662cc8d114d980015874b95bea28c71e6fb5272a925816c
title: getAllUtilityInfo() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lightning-getallutilityinfo.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getallutilityinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 975961c66aff04cc8a18e3e23d8c5cf9548d7780b3145c5910e0a66644cbb62a
products:
  - Service Cloud
---



# getAllUtilityInfo() for Lightning Experience

Returns the state of all utilities as an array of `utilityInfo` objects.

## Arguments

None.

## LWC Sample Code

This component returns the number of utilities in the utility bar using the `utilityInfo` object.

```javascript
import { LightningElement, wire } from 'lwc';
import { getAllUtilityInfo } from 'lightning/platformUtilityBarApi';

export default class UtilityInfoExample extends LightningElement {
    utilityCount = 0;

    async handleGetAllUtilityInfo() {
        try {
            const utilityInfo = await getAllUtilityInfo();
            this.utilityCount = utilityInfo.length;

        } catch (error) {
            // return error
        }
    }
}

```

To make your component available for use in a utility bar, specify the `lightning__UtilityBar` target in the [component’s configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-utility-bar.html).


## Aura Components Sample Code

This component has a button that, when pressed, retrieves all `utilityInfo` objects and opens the first utility, ordered by ID.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:utilityBarAPI aura:id="utilitybar" />
    <lightning:button label="Get All Utility Info" onclick="{! c.handleGetAllUtilityInfo }" />
</aura:component>

```

Controller code:

```javascript
({
    handleGetAllUtilityInfo : function(component, event, helper) {
        var utilityBarAPI = component.find("utilitybar");
        utilityBarAPI.getAllUtilityInfo().then(function(response) {
            var myUtilityInfo = response[0];
            utilityBarAPI.openUtility({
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

For both LWC and Aura Components, this method returns a promise that resolves to an array of `utilityInfo` objects, containing the following fields. The promise is rejected on error.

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

**See Also**  


-   [*MDN Web Docs*: async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)

