---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3460f4ec11b6c8ca969b0602339f8b236b693a1a16a2cf5fe7be5ac463ba0fb7
title: onFileTransferCompleted()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-onfiletransfercompleted.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onfiletransfercompleted.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2978c64684b90af70dd14fab87959e72a92bf6b9646a81d43abe90b40d4fcda
products:
  - Service Cloud
---

# onFileTransferCompleted()

Registers a function to call when a file is transferred from a customer to an agent. Available in API version 31.0 or later.

## Syntax

```javascript
sforce.console.chat.onFileTransferCompleted(chatKey:String, callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The chat key for the chat the file was transferred from.|
|`callback`|function|JavaScript method that is called when the method is complete.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testOnFileComplete();return false;">test on file transfer complete</a> 

    <script type="text/javascript">
        function testOnFileComplete() {
            //Gets the value for 'myChatKey'from the getChatRequests() or onChatRequested() methods. 
            //These values are for example purposes only.
            var chatKey = 'myChatKey'; 
            sforce.console.chat.onFileTransferCompleted(chatKey, fileSuccess);
        }
        
        function fileSuccess(result) {
            //Reports status of the file transfer.
            if (result.success == true) {
                alert('File transfer was successful.');
            } else {
                alert('File transfer was not successful.');
            }
        };
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`attachmentId`|String|The ID of the object created for the transferred file.|
|`success`|Boolean|`true` if firing event was successful; `false` if firing event was unsuccessful.|

