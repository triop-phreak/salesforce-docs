---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0c5016bd0dc42ca3d83cfe969203eee448a94cb039f981409b486a2f5485529
title: cancelFileTransferByAgent()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-cancelfiletransferbyagent.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-cancelfiletransferbyagent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13c7da8d82ef6b7260307edd34b7db801375f59f67d36372d0141392ce9a4878
products:
  - Service Cloud
---

# cancelFileTransferByAgent()

Indicates that a file transfer request has been canceled by an agent. Available in API version 31.0 or later.

## Syntax

```javascript
sforce.console.chat.cancelFileTransferByAgent(chatKey:String, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The chat key for the chat for which the agent canceled the file transfer request.|
|`callback`|function|JavaScript method that is called when the method is completed.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testCancelFileTransfer();return false;">Cancel file transfer</a> 

    <script type="text/javascript">
        function testCancelFileTransfer() {
            //Gets the value for 'myChatKey'from the getChatRequests() or onChatRequested()
              methods. 
            //These values are for example purposes only.
            var chatKey = 'myChatKey'; 
            sforce.console.chat.cancelFileTransferByAgent(chatKey, fileSuccess);
        }
        
        function fileSuccess(result) {
            //Report whether canceling was successful
            if (result.success == true) {
                alert('Canceling file transfer was successful.');
            } else {
                alert('Canceling file transfer was not successful.');
            }
        };
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`success`|Boolean|`true` if canceling the file transfer request was successful; `false` if canceling the file transfer request wasn’t successful.|

