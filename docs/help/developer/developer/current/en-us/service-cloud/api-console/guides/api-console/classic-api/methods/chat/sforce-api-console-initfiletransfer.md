---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08b23bcf1187a18c1035ee2ee5d3bab1395eeeb0557f4fb916e54a0b2a2798e3
title: initFileTransfer()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-initfiletransfer.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-initfiletransfer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08a4f9c99a88412fcf70257edf59fabcfcae210338f9b727946e1e4ddb049f26
products:
  - Service Cloud
---

# initFileTransfer()

Initiates the process of transferring a file from a customer to an agent. Available in API version 31.0 or later.

## Syntax

```javascript
sforce.console.chat.initFileTransfer(chatKey:String, entityId:String, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The chat key for the chat the file is transferred from.|
|`entityId`|String|The ID of the transcript object to attach the transferred file to.|
|`callback`|function|JavaScript method that is called when the method is completed.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testInitFileTransfer();return false;">Init file transfer</a> 

    <script type="text/javascript">
        function testInitFileTransfer() {
            //Gets the value for 'myChatKey'from the getChatRequests() or onChatRequested() methods. 
            //These values are for example purposes only.
            var chatKey = 'myChatKey';  var entityId = 'myEntityId';
            sforce.console.chat.initFileTransfer(chatKey, entityId, fileSuccess);
        }
        
        function fileSuccess(result) {
            //Reports whether initiating the file transfer was successful.
            if (result.success == true) {
                alert('Initiating file transfer was successful.');
            } else {
                alert('Initiating file transfer was not successful.');
            }
        };
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`success`|Boolean|`true` if the request to transfer a file was sent successfully; `false` if the request wasn’t sent successfully. A value of `true` doesn’t necessarily mean that the file was successfully transferred to an agent. Rather, it indicates that the request to begin a file transfer was sent successfully.|

