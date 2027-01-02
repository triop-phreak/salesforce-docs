---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6438a100ff78638807142712277b8187da36529ea0e4566e412609d2aeaf324a
title: onChatStarted()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-onchatstarted.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onchatstarted.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ccd58150b5c32a84a3ac72be07bca457044884df3ac90aa8704007c174d1f30
products:
  - Service Cloud
---

# onChatStarted()

Registers a function to call when an agent starts a new chat with a customer. Available in API version 29.0 or later.

## Usage

## Syntax

```javascript
sforce.console.chat.onChatStarted(eventHandler:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`eventHandler`|function|JavaScript method called when a chat request is accepted and becomes an engaged chat.|

## Sample Code–Visualforce


```apex_page
<apex:page >
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        var eventHandler = function (result) {
            alert('A new engaged chat has started for this chatKey: ' + result.chatKey);
        }
        sforce.console.chat.onChatStarted(eventHandler);
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The chat key for the chat request that has become an engaged chat.|
|`success`|Boolean|`true` if firing event was successful; `false` if firing event wasn’t successful.|

