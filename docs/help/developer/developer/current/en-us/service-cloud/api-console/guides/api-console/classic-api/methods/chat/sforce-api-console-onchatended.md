---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 520632a3b6fbf41b2f900d80009ff58e1f9eed16c37998267d41da82ab4a54b6
title: onChatEnded()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-onchatended.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onchatended.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e129325f19362e36d2faecf34847ab64f7384af2577f4c3724eb1651a9d8a5d
products:
  - Service Cloud
---

# onChatEnded()

Registers a function to call when an engaged chat ends. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.onChatEnded(eventHandler:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`eventHandler`|function|JavaScript method called when an engaged chat ends.|

## Sample Code–Visualforce


```apex_page
<apex:page >
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        var eventHandler = function (result) {
            alert('A chat with this chatKey has ended: ' + result.chatKey);
        }
        sforce.console.chat.onChatEnded(eventHandler);
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The chat key for the engaged chat that has ended.|
|`success`|Boolean|`true` if firing event was successful; `false` if firing event wasn’t successful.|

