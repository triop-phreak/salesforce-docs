---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e10839460361382a841978626a142368f22fd4fa4ce6f9a9048b397baa62e41
title: sendMessage() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/conversationtoolkitapi/sforce-api-console-lightning-sendmessage.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-sendmessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46ff909dff2e8028684cf4d7e877220c12b1bffa51c5784f1d59a703e54da4fb
products:
  - Service Cloud
---

# sendMessage() for Lightning Experience

Sends a new chat message from the agent to a chat with a specific chat key. This method works only in Lightning console apps.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`argumentObj`|Object|An object containing all the arguments to be passed into this method.|

## `argumentObj`

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the chat that you want to end.|
|`message`|Object|An object containing the data to send in the message.|

## `message`

|Name|Type|Description|
|----|----|-----------|
|`text`|String|The text to be sent in the message.|

## Sample Code

This example sends a message to the visitor and logs the result.

Component Code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" description="Conversation toolkit api sample">
  <aura:attribute name="recordId" type="String" />
  <lightning:conversationToolkitAPI aura:id="conversationKit" />
  <ui:button label="sendMessage" press="{!c.sendMessage}" />
</aura:component>
```

Controller Code:


```class
({
    sendMessage: function(cmp, evt, helper) {
        var conversationKit = cmp.find("conversationKit");
        var recordId = cmp.get("v.recordId");
        conversationKit.sendMessage({
            recordId: recordId,
            message: {
                text:"Hi, this was sent using the sendMessage API!"
            }
        })
        .then(function(result){
            if (result) {
                    console.log("Successfully sent message");
                } else {
                    console.log("Failed to send message");
                }
        });
    }
})
```

## Response

Returns a Promise. Success resolves to true. The Promise is rejected if there's an error.

