---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b046a5bc2132f43e36e7990ad55464c4c8408ef6046e56eceed423a00a2c24ad
title: lightning:conversationAgentSend
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-liveagent-conversationagentsend.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-liveagent-conversationagentsend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5dbe04a4fdc66ae7f61d1aad81bf9ff857a9fcf42aa22fb55ac7f548002c614
products:
  - Service Cloud
---

# lightning:conversationAgentSend

Event triggered when an agent sends a chat message through the Salesforce console. This method does not intercept the message before it’s sent to the chat visitor. This event is also triggered when using Enhanced Messaging channels.

## Response

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the work record that’s associated with the current chat.|
|`content`|String|The text of the message in the chat log.|
|`name`|String|The name of the agent who is attempting to send the message. This name matches the agent name displayed in the chat log.|
|`type`|String|The type of message that was received—for example, agent.|
|`timestamp`|Date/Time|The date and time that the agent attempted to send the chat message.|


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

