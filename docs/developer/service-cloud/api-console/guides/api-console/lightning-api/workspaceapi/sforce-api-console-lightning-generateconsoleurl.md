---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3da4ffc265aea08bd78cd3a60ee36b97d19cfb04e06de6536c8965cc2e60b06
title: generateConsoleUrl() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/workspaceapi/sforce-api-console-lightning-generateconsoleurl.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-generateconsoleurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c018b284477fad9ce7f3a9631d1cf5bbd23fcb7534d4f4a505063a1b2902b50b
products:
  - Service Cloud
---

# generateConsoleUrl() for Lightning Experience

Generates a URL for a workspace tab and its subtabs. This method works only in Lightning console apps. This method isn’t supported for Lightning Web Components (LWC).

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`pageReferences`|pageReference[]|An array of page references. The first page reference is the workspace tab. Any following page references are subtabs. The last page reference is the focused subtab.|

## Sample Code

This component has a button that, when pressed, uses the `generateConsoleUrl()` method to create a URL for the provided page references.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:workspaceAPI aura:id="workspaceAPI" />
    <lightning:button label="Get Console URL" onclick="{! c.handleGenerateConsoleUrl }" />
</aura:component>
```

Controller code:

```javascript
({
    handleGenerateConsoleUrl : function(component, event, helper) {
        var workspaceAPI = cmp.find("workspaceAPI");
        workspaceAPI.generateConsoleURL({
            "pageReferences": [
                {
                    "type": "standard__recordPage",
                    "attributes": {
                        "objectApiName": "Account",
                        "actionName": "view",
                        "recordId": "001xx000003DGQXAA4"
                    },
                    "state": {}
                },
                {
                    "type": "standard__recordPage",
                    "attributes": {
                        "objectApiName": "Account",
                        "actionName": "view",
                        "recordId": "001xx000003DGQWAA4"
                    },
                    "state": {}
                },
                {
                    "type": "standard__recordPage",
                    "attributes": {
                        "objectApiName": "Account",
                        "actionName": "view",
                        "recordId": "001xx000003DGQYAA4"
                    },
                    "state": {}
                }
            ]
        }).then(function(url) {
            console.log(url);
        })
        .catch(function(error) {
            console.log(error);
        });
    }
})

```

## Response

This method returns a promise that, upon success, resolves with the generated URL.

|Name|Type|Description|
|----|----|-----------|
|`url`|string|A console URL that represents the array of URLs passed into Salesforce.|

