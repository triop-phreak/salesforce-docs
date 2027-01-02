---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3f3c6d53149333088d937376e482351691450e400442c5780ed2d0bdc3d55b8
title: lightning:conversationCustomEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-liveagent-conversationcustomevent.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-liveagent-conversationcustomevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4efa28bed530f36164bebbc754d4848acb3356a50bcc995d1121a2554f92a727
products:
  - Service Cloud
---

# lightning:conversationCustomEvent

Event triggered when a custom event occurs during a chat.

## Response

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the work record that’s associated with the current chat.|
|`type`|String|The type of the custom event that was sent to this chat; corresponds to the `type` argument of the `liveagent.chasitor.sendCustomEvent()` method used to send this event from the chat window.|
|`data`|String|The data of the custom event that was sent to this chat; corresponds to the `data` argument of the `liveagent.chasitor.sendCustomEvent()` method used to send this event from the chat window.|


## Example

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" description="Conversation toolkit api sample">
  <lightning:conversationToolkitAPI aura:id="conversationKit" />
  <aura:handler event="lightning:conversationCustomEvent" action="{!c.onCustomEvent}" />
</aura:component>

```

Controller code:

```javascript
({
    onCustomEvent: function(cmp, evt, helper) {
        var conversation = cmp.find("conversationKit");
        var data = evt.getParam("data");
        var type = evt.getParam("type");

        console.log("type:" + type + " data:" + data);
    }
})


```

