---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6094c2c36d03dd55c54b8a7e008a91fb45e6a253012ad54352e6b50b8aac8cd
title: declineChat()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-declinechat.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-declinechat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aca4a711fb4c9e67d2684e0f55a39dfc832c478a12591298eb33dca6791dad41
products:
  - Service Cloud
---

# declineChat()

Declines a chat request. Available in API version 29.0 or later. This method isn't supported with Omni-Channel in API version 37.0 or later.

## Syntax

```javascript
sforce.console.chat.declineChat(chatKey:String, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The chat key for the request you wish to decline.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
                <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testDeclineChat();return false;">Decline Chat</a> 

    <script type="text/javascript">
        function testDeclineChat() {
            //Get the value for 'myChatKey'from the getChatRequests() or onChatRequested() methods. 
            //These values are for example purposes only
            var chatKey = 'myChatKey';
            sforce.console.chat.declineChat(chatKey, declineSuccess);
        }
    
    
        function declineSuccess(result) {
            //Report whether declining the chat was succesful
            if (result.success == true) {
                alert('Declining the chat was successful');
            } else {
                alert('Declining the chat was not successful');
            }
        };
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`success`|Boolean|`true` if declining the event was successful; `false` if declining the event wasn’t successful.|

