---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3f46848456eeb84fe71b1f134a4620afeada66ffc3247aeabcb792b8d8f8d13
title: onCustomEvent()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-oncustomevent.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-oncustomevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71dbeb1c97ab63ccc6a7aefb8737084693d2d9277377fb4c864d65ee21f2e4b7
products:
  - Service Cloud
---

# onCustomEvent()

Registers a function to call when a custom event takes place during a chat. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.onCustomEvent(chatKey:String, type:String, callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The `chatKey` associated with the chat for which to call a function when a custom event takes place.|
|`type`|String|The name of the custom event you want to listen for. This should match the name of the custom event sent from the chat window.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page >
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        var eventHandler = function (result) {
            alert('A new custom event has been received of type ' + result.type + ' and with data: ' + result.data );
        }
        //Get the value for 'myChatKey' from the sforce.console.chat.getDetailsByPrimaryTabId() or other chat methods. 
        //These values are for example purposes only
        var chatKey = 'myChatKey';
        var type = 'myCustomEventType';
        sforce.console.chat.onCustomEvent(chatKey, type, eventHandler);
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`type`|String|The type of the custom event that was sent to this chat; corresponds to the `type` argument of the `liveagent.chasitor.sendCustomEvent()` method used to send this event from the chat window.|
|`data`|String|The data of the custom event that was sent to this chat; corresponds to the `data` argument of the `liveagent.chasitor.sendCustomEvent()` method used to send this event from the chat window.|
|`source`|String|The source of the custom event that was sent to this chat; corresponds to either the agent or the chat visitor, depending on who triggered the custom event.|
|`timestamp`|Date/Time|The time and date the event was received.|
|`success`|Boolean|`true` if firing event was successful; `false` if firing event wasn’t successful.|

