---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58e45b02a76ff23ff8038d1e3999c5b18632924250efe660571920c9ba6bd209
title: onChatDeclined()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-onchatdeclined.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onchatdeclined.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5e223264fc9ec336bcabf7011de0d1b650624eb2190444ae1331dedf724baa2
products:
  - Service Cloud
---

# onChatDeclined()

Registers a function to call when an agent declines a chat request. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.onChatDeclined(eventHandler:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`eventHandler`|function|JavaScript method called when a chat request is declined.|

## Sample Code–Visualforce


```apex_page
<apex:page >
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        var eventHandler = function (result) {
            alert('A chat request with this chatKey has been declined: ' + result.chatKey);
        }
        sforce.console.chat.onChatDeclined(eventHandler);
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The chat key for the chat request that has been declined.|
|`success`|Boolean|`true` if firing event was successful; `false` if firing event wasn’t successful.|

