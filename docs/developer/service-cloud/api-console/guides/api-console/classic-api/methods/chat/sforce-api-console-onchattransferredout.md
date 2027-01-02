---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47b6585767ccc88ff6843fe24ff4646f65a750b976f331dca1187b8ad1d9d6d6
title: onChatTransferredOut()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-onchattransferredout.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onchattransferredout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2de8ce3d8a28d528935e647c25d2fefaa2ab8538720283780ddaa6f5ba7d1be
products:
  - Service Cloud
---

# onChatTransferredOut()

Registers a function to call when an engaged chat is transferred out to another agent. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.onChatTransferredOut(eventHandler:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`eventHandler`|function|JavaScript method called when a chat has been successfully transferred out to another agent.|

## Sample Code–Visualforce


```apex_page
<apex:page >
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        var eventHandler = function (result) {
            alert('A chat with this chatKey has been transferred out: ' + result.chatKey);
        }
        sforce.console.chat.onChatTransferredOut(eventHandler);
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The chat key for the chat that has been transferred.|
|`success`|Boolean|`true` if firing event was successful; `false` if firing event wasn’t successful.|

