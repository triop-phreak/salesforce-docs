---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb31f2740e3886c165a7e533ece151b1fbbb3f7c768488601f0c6dff3abd8349
title: onChatRequested()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-onchatrequested.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onchatrequested.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18eff3bdecfad8dedf5bcfdf020d49f2067f828ef7de79c2a2b8d81d9c8a2987
products:
  - Service Cloud
---

# onChatRequested()

Registers a function to call when an agent receives a chat request. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.onChatRequested(eventHandler:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`eventHandler`|function|JavaScript method called when a chat request is assigned to an agent.|

## Sample Code–Visualforce


```apex_page
<apex:page >
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        var eventHandler = function (result) {
            alert('There is a new incoming chat request with this chatKey: ' + result.chatKey);
        }
        sforce.console.chat.onChatRequested(eventHandler);
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The chat key for the incoming chat request.|
|`success`|Boolean|`true` if firing event was successful; `false` if firing event wasn’t successful.|

