---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa4db98b5745c6991094731dfa74e756ce0d961a75c26e2c5c4aedd2a618d578
title: onNewMessage()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-onnewmessage.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onnewmessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 924b57bd3dca128ba9e9aceb6b1912a2920a160f7b12e68584e80c047a3e89b1
products:
  - Service Cloud
---

# onNewMessage()

Registers a function to call when a new message is sent from a customer, agent, or supervisor. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.onNewMessage(chatKey:String, callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|string|The `chatKey` associated with the chat for which to call a function when a new customer message is received.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page >
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        var eventHandler = function (result) {
            alert('There is a new message in this chat: ' + result.content);
        }
        //Get the value for 'myChatKey'from the sforce.console.chat.getDetailsByPrimaryTabId() or other chat methods. 
        //These values are for example purposes only
        var chatKey = 'myChatKey';
        sforce.console.chat.onNewMessage(chatKey, eventHandler);
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`content`|String|The text of a message in the chat log.|
|`name`|String|The name of the user who sent the message. This appears exactly as it is displayed in the chat log.|
|`type`|String|The type of message that was received, such as an Agent or Visitor message.|
|`timestamp`|Date/Time|The date and time the message was received.|
|`success`|Boolean|`true` if firing event was successful; `false` if firing event wasn’t successful.|

