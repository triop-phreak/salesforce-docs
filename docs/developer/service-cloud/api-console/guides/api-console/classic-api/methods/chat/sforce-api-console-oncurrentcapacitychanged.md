---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64b202f473ce03751cad568b6dbd83517254211c0969f7c790a97fdb30f0f620
title: onCurrentCapacityChanged()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-oncurrentcapacitychanged.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-oncurrentcapacitychanged.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 185d188a2da3f68684779e97ce92b958caf05c3503270ebcb105c2ed0d855443
products:
  - Service Cloud
---

# onCurrentCapacityChanged()

Registers a function to call when an agent's capacity for accepting chats changes—for example, if an agent accepts a new chat, ends a currently engaged chat, or otherwise changes the number of chats to which they are assigned, or if a chat request is pushed to their chat queue. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.onCurrentCapacityChanged(eventHandler:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`eventHandler`|function|JavaScript method called when the agent's capacity for accepting chats has changed.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        var eventHandler = function (result) {
            alert('Capacity Changed. Current Requests + Engaged Chats is now: ' + result.count);
        }
        sforce.console.chat.onCurrentCapacityChanged(eventHandler);
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`count`|integer|The number of chats in which the agent is currently engaged plus the number of chat requests currently assigned to the agent.|
|`success`|Boolean|`true` if firing event was successful; `false` if firing event wasn’t successful.|

