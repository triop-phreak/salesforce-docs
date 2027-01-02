---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ceb68f36fc1261f97e0585ac61345fad2a882fa2a8f6b94aa72355892f736cdc
title: onUtilityClick() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lightning-onutilityclick.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-onutilityclick.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: baa320bb8443a84d5033dc045a24cf71ddbd93afc5a3385a46b0b02af7c5f5b5
products:
  - Service Cloud
---



# onUtilityClick() for Lightning Experience

Registers an `eventHandler` for the utility. This `eventHandler` is called when the utility is clicked.

Consider the following guidelines when working with this method.

-   The method is supported in Lightning apps with standard and console navigation.
-   You can use this method to register multiple callbacks per `utilityItem` when executed sequentially.
-   You can’t remove registered callbacks.

## Arguments

The method provides the same arguments for both Aura Components and Lightning Web Components (LWC).

For LWC, optional parameters are passed into an object as the last argument of the method.

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utility for which to register the callback. Optional when called within a utility using Aura Components. Always required for LWC.|
|`eventHandler`|function|The JavaScript function that's called when the utility is clicked.|

## LWC Sample Code

This component handles a utility click using the `EnclosingUtilityId` wire adapter.

```javascript
import { LightningElement, wire } from 'lwc';
import { onUtilityClick, EnclosingUtilityId } from 'lightning/platformUtilityBarApi';

export default class UtilityClickExample extends LightningElement {
    @wire(EnclosingUtilityId) utilityId;

    handleUtilityClick() {
        if (!this.utilityId) {
            return;
        }
        onUtilityClick(this.utilityId, () => {
            console.log(`Utility ${this.utilityId} clicked!`);
        });
    }
}

```

To make your component available for use in a utility bar, specify the `lightning__UtilityBar` target in the [component’s configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-utility-bar.html).


## LWC Response

Returns a promise that resolves to `true` if successful. The promise is rejected on error.

## Aura Components Sample Code

This component has a button that, when pressed, registers an `eventHandler` function for the enclosing utility.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global">
    <lightning:utilityBarAPI aura:id="utilitybar" />
    <lightning:button label="Register Event Handler" onclick="{!c.handleOnUtilityClick}"/>
</aura:component>
```

Controller code:

```javascript
({
  handleOnUtilityClick: function(component, event, helper){
        var utilityBarAPI = component.find("utilitybar");
	  var eventHandler = function(response){
            console.log(response);
        };
        
        utilityBarAPI.onUtilityClick({ 
               eventHandler: eventHandler 
        }).then(function(result){
            console.log(result);
        }).catch(function(error){
        	console.log(error);
        });
    }
})
```

## Aura Components Response

This method returns a promise that, upon success, resolves to `true`, and is rejected on error. The `eventHandler` expects a response JSON object containing the following fields.

|Name|Type|Description|
|----|----|-----------|
|`utilityId`|string|The ID of the utilityBar item button that was clicked.|
|`panelVisible`|boolean|False if the utility item panel is hidden after the button is clicked. True if the utility item panel is visible after the button is clicked.|

