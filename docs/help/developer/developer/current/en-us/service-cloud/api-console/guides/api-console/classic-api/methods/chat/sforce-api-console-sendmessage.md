---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe0a906d23d6db7b552b8d8e3222f4d153c82a051573610bc394e90b51ab191b
title: sendMessage()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-sendmessage.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-sendmessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9a6bb8bd5fc453d1abbfa3d29d4bc438e34b3403553d8fbc808aeca27f829aa
products:
  - Service Cloud
---

# sendMessage()

Sends a new chat message from the agent to a chat with a specific chat key. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.sendMessage(chatKey:String, message:String, callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The `chatKey` of the chat where the agent’s message is sent.|
|`message`|String|The message you would like to send from the agent to the customer in a chat.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page >
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testSendMessage();">Send Message</a> 

    <script type="text/javascript">

        function testSendMessage() {
            //Get the value for 'myChatKey'from the sforce.console.chat.getDetailsByPrimaryTabId() or other chat methods. 
            //These values are for example purposes only
            var chatKey = 'myChatKey';
            var text ='This is sample text to send as a message';
            sforce.console.chat.sendMessage(chatKey, text, sendMessageSuccess);
        }
        
        function sendMessageSuccess(result) {
            //Report whether getting the chat log was successful
            if (result.success == true) {
                alert('Message Sent');
            } else {
                alert('Sending the message was not successful');
            }
        };
    

    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`success`|Boolean|`true` if sending the message was successful; `false` if sending the message wasn’t successful.|

