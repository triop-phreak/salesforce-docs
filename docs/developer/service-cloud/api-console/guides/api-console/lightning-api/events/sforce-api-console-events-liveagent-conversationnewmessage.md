---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8921e1c79ceeaafe5e38d041a01249e0520050da64795611e92d4d51694cc5a9
title: lightning:conversationNewMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-liveagent-conversationnewmessage.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-liveagent-conversationnewmessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9066cc15a8a442818a77e300acea4647c71ad3f2f98a68246ee5532159feff3d
products:
  - Service Cloud
---

# lightning:conversationNewMessage

Event triggered when the customer sends a new message. This event is also triggered when using Enhanced Messaging channels. To work with Enhanced Messaging channels, the session must be active and the Enhanced Conversation Component must be visible on the page.

## Response

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the work record that’s associated with the current chat.|
|`content`|String|The text sent by the customer.|
|`name`|String|The name of the user who sent the message. This name matches the username displayed in the chat log.|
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

