---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4350c2f4689ea1be7430899695066aa802cea600487bf7bdfe96b0aa95ae4d8e
title: sendCustomEvent() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/conversationtoolkitapi/sforce-api-console-lightning-sendcustomevent.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-sendcustomevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0a0c139c97712079c35c70b6f37736656340905694e71eb34c0fad78e99e038
products:
  - Service Cloud
---

# sendCustomEvent() for Lightning Experience

Sends a custom event to the client-side chat window for a chat with a specific chat key. This method works only in Lightning console apps.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`argumentObj`|Object|An object containing all the arguments to be passed into this method.|

## `argumentObj`

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the event that you want to customize.|
|`type`|String|The name of the custom event type.|
|`data`|String|The data attached to the custom event.|

## Sample Code

This example publishes a custom event and logs the result.

Component Code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" description="Conversation toolkit api sample">
  <aura:attribute name="recordId" type="String" />
  <lightning:conversationToolkitAPI aura:id="conversationKit" />
  <ui:button label="sendCustomEvent" press="{!c.sendCustomEvent}" />
</aura:component>
```

Controller Code:

```javascript
({
    sendCustomEvent: function(cmp, evt, helper) {
        var conversationKit = cmp.find("conversationKit");
        var recordId = cmp.get("v.recordId");
        var type = "myCustomEventType";
        var data = "myCustomEventData";
        conversationKit.sendCustomEvent({
            recordId: recordId,
            type: type,
            data: data 
        })
        .then(function(result){
            if (result) {
                    console.log("Successfully sent custom event");
                } else {
                    console.log("Failed to send custom event");
                }
        });
    }
})
```

The custom event type must match the name of your custom event. Replace `myCustomEventType` with your own custom event name.

## Response

Returns a Promise. Success is indicated if the promise is fulfilled. Failure is indicated if the catch clause is invoked.

