---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c471c3491df31b146ed32af3a299558b11b7cc5c34819dc2584a69d8b8fedf7
title: onAgentSend()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-onagentsend.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onagentsend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cccfcff7181bb1ed8e70b260c93b4e392f82dad75f4ee1ef549ee51987499cff
products:
  - Service Cloud
---

# onAgentSend()

Registers a function to call when an agent sends a chat message through the Salesforce console. This method intercepts the message and occurs before it is sent to the chat visitor. Available in API version 29.0 or later.

**note:** This method is only called when an agent sends a message through the chat window interface. This method doesn’t apply when a sendMessage() method is called in the API.

## Syntax

```javascript
sforce.console.chat.onAgentSend(chatKey:String, callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The `chatKey` associated with the chat for which to call a function when the agent sends a message.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page >
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        var eventHandler = function (result) {
            var theMessage = result.content;
            alert('The agent is attempting to send the following message: ' + result.content);
            sforce.console.chat.sendMessage(chatKey, theMessage)
            alert('The following message has been sent: ' + theMessage);
        }
        //Get the value for 'myChatKey' from the sforce.console.chat.getDetailsByPrimaryTabId() or other chat methods. 
        //These values are for example purposes only
        var chatKey = 'myChatKey';
        sforce.console.chat.onAgentSend(chatKey, eventHandler);
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`content`|String|The text of the agent’s message.|
|`name`|String|The name of the agent who is attempting to send the message as it appears in the chat log.|
|`type`|String|The type of message that was received—for example, agent.|
|`timestamp`|Date/Time|The date and time the agent attempted to send the chat message.|
|`success`|Boolean|`true` if firing event was successful; `false` if firing event wasn’t successful.|

