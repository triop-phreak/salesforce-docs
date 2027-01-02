---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7261df82107f08df2bf94be55d7daab41598201a1f157ea92b622cb8dc73e683
title: lightning:conversationChatEnded
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-messaging-conversationchatended.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-messaging-conversationchatended.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 326a8a7549f76433eea7c5622a9a3ab440d774f118bef821b5ff2afbc8812d03
products:
  - Service Cloud
---

# lightning:conversationChatEnded

Messaging event triggered when an active chat ends or an agent leaves a chat conference. This event is also triggered when using Enhanced Messaging channels. To work with Enhanced Messaging channels, the session must be active and the Enhanced Conversation Component must be visible on the page.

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

