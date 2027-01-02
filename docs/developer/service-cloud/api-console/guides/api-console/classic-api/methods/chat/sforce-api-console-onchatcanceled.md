---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4916a5ca2beabeee2b35e2fe1d3ff08af7447afb994ca69402fbc712363bdf46
title: onChatCanceled()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-onchatcanceled.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onchatcanceled.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3ee40c4609cd01d5cf3f87232d98a3edfcb9e3fde814eab440fcca57663d592
products:
  - Service Cloud
---

# onChatCanceled()

Registers a function to call when a chat visitor cancels a chat request. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.onChatCanceled(callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page >
<apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        var eventHandler = function (result) {
            alert('The chat request has been canceled for this chatKey: ' + result.chatKey);
        }
        sforce.console.chat.onChatCanceled(eventHandler);
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|string|The chat key for the chat request that has been canceled.|

