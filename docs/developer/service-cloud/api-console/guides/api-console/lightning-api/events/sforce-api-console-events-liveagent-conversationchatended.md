---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 581013a635cc0dbb2847c37b2f9aeeb0ee65ab3675dcd4a40a4886e2dedc8fe4
title: lightning:conversationChatEnded
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-liveagent-conversationchatended.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-liveagent-conversationchatended.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69790fed84b36763996383f3649e7da626ab055c2e818ac126133532ed9530b7
products:
  - Service Cloud
---

# lightning:conversationChatEnded

Event triggered when an active chat ends or an agent leaves a chat conference. This event is also triggered when using Enhanced Messaging channels.

## Response

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the work record that’s associated with the current chat.|


## Example

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" description="Conversation toolkit api sample">
  <lightning:conversationToolkitAPI aura:id="conversationKit" />
  <aura:handler event="lightning:conversationChatEnded" action="{!c.onChatEnded}" />
</aura:component>

```

Controller code:

```javascript
({
    onChatEnded: function(cmp, evt, helper) {
        var conversation = cmp.find("conversationKit");
        var recordId = evt.getParam("recordId");

        console.log("recordId:" + recordId);
    }
})

```

