---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bfea2062eccbd96e40ba9c78dd7782615932c9a50541efc50624f0e918603a8
title: lightning:conversationNewMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-messaging-conversationnewmessage.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-messaging-conversationnewmessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee4c8a2082844b30c8666d254f7a680f4d6725b151fb21d2a030ac1ae7240352
products:
  - Service Cloud
---

# lightning:conversationNewMessage

Messaging event triggered when the customer sends a new message. In Enhanced Messaging channels, this event is triggered only for text messages. This event is not triggered for messages with files or rich content. To work with Enhanced Messaging channels, the session must be active and the Enhanced Conversation Component must be visible on the page.

## Response

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the work record that’s associated with the current conversation.|
|`content`|String|The message sent by the customer.|
|`name`|String|The name of the user who sent the message. This name matches the username displayed in the conversation log.|
|`type`|String|The type of message that was received, such as an Agent or Visitor message.|
|`timestamp`|Date/Time|The date and time the message was received.|


## Example

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" description="Conversation toolkit api sample">
  <lightning:conversationToolkitAPI aura:id="conversationKit" />
  <aura:handler event="lightning:conversationNewMessage" action="{!c.onNewMessage}" />
</aura:component>

```

Controller code:

```javascript
({
    onNewMessage: function(cmp, evt, helper) {
        var recordId = evt.getParam('recordId');
        var content = evt.getParam('content');
        var name = evt.getParam('name');
        var type = evt.getParam('type');
        var timestamp = evt.getParam('timestamp');

        console.log("recordId:" + recordId + " content:" + content + " name:" + name + " timestamp:" + timestamp);
    }
})

```

