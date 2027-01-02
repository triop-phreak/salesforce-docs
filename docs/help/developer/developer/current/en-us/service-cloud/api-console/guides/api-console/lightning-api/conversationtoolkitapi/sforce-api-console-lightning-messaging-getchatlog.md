---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d2e06893056203ab539b3e75fe028d53767517b922f71e56ef1badbe239fdaa
title: getChatLog() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/conversationtoolkitapi/sforce-api-console-lightning-messaging-getchatlog.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-messaging-getchatlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f54aeba7e64637f837e580d4a58579d727a0d199d9537455887e3e46e336480
products:
  - Service Cloud
---

# getChatLog() for Lightning Experience

Returns the chat log of an Enhanced Messaging chat associated with a specific recordId. This method works only in Lightning console apps.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`argumentObj`|Object|An object containing all the arguments to be passed into this method.|

## `argumentObj`

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the work associated with the current chat.|

## Sample Code

This example retrieves the chat log for the given chat, logs the result, and if successful, saves the result to a variable.

Component Code:


```apex_page
<aura:component implements="flexipage:availableForAllPageTypes" access="global" description="Conversation toolkit api sample">
  <aura:attribute name="recordId" type="String" />
  <aura:attribute name="chatLog" type="Object" />
  <lightning:conversationToolkitAPI aura:id="conversationKit" />
  <ui:button label="getChatLog" press="{!c.getChatLog}" />
</aura:component>
```

Controller Code:

```javascript
({
    getChatLog: function(cmp, evt, helper) {
        var conversationKit = cmp.find("conversationKit");
        var recordId = cmp.get("v.recordId");
        conversationKit.getChatLog({
            recordId: recordId
        })
        .then(function(result){
            if (result) {
                    console.log("Successfully retrieved chat log");
                    cmp.set("v.chatLog", result);
                } else {
                    console.log("Failed to retrieve chat log");
                }
        });
    }
})
```

## Response

Returns a Promise. Success resolves to a response object containing the `messages`. The Promise is rejected if there's an error.

|Name|Type|Description|
|----|----|-----------|
|`messages`|Array of [`message`](#message) objects.|An array of chat message objects containing all of the chat messages from the chat log.|

## `message`

The `message` object contains a single chat message from the chat log and the following properties:

|Property|Type|Description|
|--------|----|-----------|
|`content`|String|The text content of a message in the chat log.|
|`name`|String|The name of the user who sent the message in the chat log. This name appears exactly as it is displayed in the chat log.|
|`type`|String|The type of message that was received, such as Agent or Visitor.|
|`timestamp`|Date/Time|The date and time the chat message was received.|

