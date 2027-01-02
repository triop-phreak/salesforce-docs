---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d940b1188bf19750e12ed4e1b3790fd229552422c453e4b622f5cb83ca8f0e3
title: onChatCriticalWaitState()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-onchatcriticalwaitstate.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onchatcriticalwaitstate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ddbb51ce4edafd77b43e9ae11d309ac2caa7bce84041f4254c8e0f13ba51e9a
products:
  - Service Cloud
---

# onChatCriticalWaitState()

Registers a function to call when a chat becomes critical to answer or a waiting chat is answered. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.onChatCanceled(chatKey:String, callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The `chatKey` associated with the chat for which the critical wait state has changed.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page >
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        var eventHandler = function (result) {
            alert('This chat has reached a critical wait');
        }
        //Get the value for 'myChatKey' from the sforce.console.chat.getDetailsByPrimaryTabId() or other chat methods. 
        //These values are for example purposes only
        var chatKey = 'myChatKey';
        sforce.console.chat.onChatCriticalWaitState(chatKey, eventHandler);
    </script>
</apex:page>


```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`state`|Boolean|Indicates whether the chat is in critical wait state (`true`) or not (`false`).|

