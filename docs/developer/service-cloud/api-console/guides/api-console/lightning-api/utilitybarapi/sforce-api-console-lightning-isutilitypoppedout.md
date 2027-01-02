---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b04049dd6a5c20ce18a0c932f467bdec199b3fc958f5f08bef7338397e092cae
title: isUtilityPoppedOut() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-lightning-isutilitypoppedout.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-isutilitypoppedout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3efd631cad35b19036730429669bbcb52ec45de2c0797dc746342a030aed7219
products:
  - Service Cloud
---

# isUtilityPoppedOut() for Lightning Experience

Determines whether the utility is in a popped-out state. This method isn’t supported for Lightning Web Components (LWC).

To check if a utility is in a popped-out state with LWC, use [getInfo() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-getinfo.md).

## Arguments

None

## Sample Code

This component has a button that, when pressed, states whether the current utility is popped out or not.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:utilityBarAPI aura:id="utilitybar" />
    <lightning:button label="Is Utility popped out?" onclick="{! c.handleIsUtilityPoppedOut }" />
    <lightning:textarea label="Popped out?" aura:id="textarea" />
</aura:component>
```

Controller code:

```javascript
({
    handleIsUtilityPoppedOut : function(component, event, helper) {
        var utilityBarAPI = component.find("utilitybar");
        utilityBarAPI.isUtilityPoppedOut().then(function(response) {
            component.find('textarea').set('v.value', response);
        })
        .catch(function(error) {
            console.log(error);
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to `true` if the utility is popped out, and false otherwise.

