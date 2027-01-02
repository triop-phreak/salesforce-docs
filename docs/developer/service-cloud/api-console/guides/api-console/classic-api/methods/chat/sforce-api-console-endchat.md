---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad9fca1b9e2b47cc654b586b6235044abf91812f7724948a36141a2a60e86435
title: endChat()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-endchat.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-endchat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c64a8dab48707326af5bb3e91bde2954e0e30662ef16b8b7222adea51915b47
products:
  - Service Cloud
---

# endChat()

Ends a chat in which an agent is currently engaged. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.endChat(chatKey:String, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The chat key for the engaged chat you wish to end.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testEndChat();return false;">End Chat</a> 

    <script type="text/javascript">
        function testEndChat() {
            //Get the value for 'myChatKey'from the getEngagedChats() or onChatStarted() methods. 
            //These values are for example purposes only
            var chatKey = 'myChatKey';
            sforce.console.chat.endChat(chatKey, endSuccess);
        }
    
        function endSuccess(result) {
            //Report whether ending the chat was succesful
            if (result.success == true) {
                alert('Ending the chat was successful');
            } else {
                alert('Ending the chat was not successful');
            }
        };
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`success`|Boolean|`true` if ending the chat was successful; `false` if ending the chat wasn’t successful.|

