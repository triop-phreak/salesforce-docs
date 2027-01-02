---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0501802c97cdfd98b9b6c33b9d065ef11ed1253f8ce85da56162438847655a23
title: acceptChat()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-acceptchat.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-acceptchat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9943293fa1f90e56fc0f57caaf41832130b779f5565afc30dc7815cb5189b067
products:
  - Service Cloud
---

# acceptChat()

Accepts a chat request. Available in API version 29.0 or later. This method isn't supported with Omni-Channel in API version 37.0 or later.

## Syntax

```javascript
sforce.console.chat.acceptChat(chatKey:String, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The chat key for the chat request you wish to accept.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testAcceptChat();return false;">Accept Chat</a> 

    <script type="text/javascript">
        function testAcceptChat() {
            //Get the value for 'myChatKey'from the getChatRequests() or onChatRequested() methods. 
            //These values are for example purposes only
            var chatKey = 'myChatKey';
            sforce.console.chat.acceptChat(chatKey, acceptSuccess);
        }
        
        function acceptSuccess(result) {
            //Report whether accepting the chat was succesful
            if (result.success == true) {
                alert('Accepting the chat was successful');
            } else {
                alert('Accepting the chat was not successful');
            }
        };
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`success`|Boolean|`true` if accepting the chat was successful; `false` if accepting the chat wasn’t successful.|

