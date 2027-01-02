---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 749c2cbae495efdcc2a5eb199e3889671e9c826e006b4eb36a0a80ea77cfba88
title: getChatRequests()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-getchatrequests.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getchatrequests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b1ddb1c4465916365e095b4c9ed8c45cf410e44a76836f070774292e85ebdb3
products:
  - Service Cloud
---

# getChatRequests()

Returns the chat keys of the chat requests that have been assigned to an agent. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.getChatRequests(callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testGetChatRequests();return false;">Get Chat Requests</a> 

    <script type="text/javascript">
        function testGetChatRequests() {
            sforce.console.chat.getChatRequests(function(result) {
                if (result.success) {
                    alert('Number of Chat Requests ' + result.chatKey.length);
                } else {
                    alert('getChatRequests has failed');
                }
            });
        }
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|Array|Array of `chatKey` values, one for each of the current chat requests.|
|`success`|Boolean|`true` if getting chat requests was successful; `false` if getting chat requests wasn’t successful.|

