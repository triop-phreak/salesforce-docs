---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 582003d2d4b7e13b5710883c87a4de9ff9779176e0a13c8a417a3fb51c56624a
title: endChat() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/conversationtoolkitapi/sforce-api-console-lightning-endchat.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-endchat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df410d4aac5670bee8257c6289591432512d1a076bc73146d306d42a890090f4
products:
  - Service Cloud
---

# endChat() for Lightning Experience

Ends a chat in which an agent is currently engaged. This method works only in Lightning console apps.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`argumentObj`|Object|An object containing all the arguments to be passed into this method.|

## `argumentObj`

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the chat that you want to end.|

## Sample Code

This example ends the chat and logs the result.

Component Code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" description="Conversation toolkit api sample">
  <aura:attribute name="recordId" type="String" />
  <lightning:conversationToolkitAPI aura:id="conversationKit" />
  <ui:button label="endChat" press="{!c.endChat}" />
</aura:component>
```

Controller Code:

```javascript
({
    endChat: function(cmp, evt, helper) {
        var conversationKit = cmp.find("conversationKit");
        var recordId = cmp.get("v.recordId");
        conversationKit.endChat({
            recordId: recordId
        })
        .then(function(result){
            if (result) {
                    console.log("Successfully ended chat");
                } else {
                    console.log("Failed to end chat");
                }
        });
    }
})
```

## Response

Returns a Promise. Success resolves to true. The Promise is rejected if there's an error.

