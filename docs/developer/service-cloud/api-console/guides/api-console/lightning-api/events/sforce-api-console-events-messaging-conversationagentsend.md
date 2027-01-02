---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a49ce6b7aac224b92b2b6e6d2586e8468f8567778def41853143060ebd26e3d1
title: lightning:conversationAgentSend
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-messaging-conversationagentsend.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-messaging-conversationagentsend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09318a32d81a7926a58418f9bef20e5f7e8b93a1c473f8a06dc5033b076969c3
products:
  - Service Cloud
---

# lightning:conversationAgentSend

Messaging event triggered when an agent sends a message through the Salesforce console. This method intercepts the message before it’s sent to the chat visitor. This event is also triggered when using Enhanced Messaging channels. To work with Enhanced Messaging channels, the session must be active and the Enhanced Conversation Component must be visible on the page.

## Response

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the work record that’s associated with the current conversation.|
|`content`|String|The text of the message in the conversation log.|
|`name`|String|The name of the agent who is attempting to send the message. This name matches the agent name displayed in the conversation log.|
|`type`|String|The type of message that was received, such as an Agent or EndUser message.|
|`timestamp`|Date/Time|The date and time that the agent attempted to send the message.|


## Example

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" description="Conversation toolkit api sample">
  <lightning:conversationToolkitAPI aura:id="conversationKit" />
  <aura:handler event="lightning:conversationAgentSend" action="{! c.onAgentSend}" />
</aura:component>

```

Controller code:

```javascript
({
    onAgentSend: function(cmp, evt, helper) {
        var recordId = evt.getParam("recordId");
        var content = evt.getParam("content");
        var name = evt.getParam("name");
        var type = evt.getParam("type");
        var timestamp = evt.getParam("timestamp");

        console.log("recordId:" + recordId + " content:" + content + " name:" + name + " timestamp:" + timestamp);
    }
})


```

