---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fbe52f0a048dcc248ad3e78b2b34bc929c80ee4adfff310029d97953ca7fa93
title: sendCustomEvent()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-sendcustomevent.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-sendcustomevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e9bfb799e22ee9b61790c861720b25d39411a0fc8c827964f00b8b88e61b2fc
products:
  - Service Cloud
---

# sendCustomEvent()

Sends a custom event to the client-side chat window for a chat with a specific chat key. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.sendCustomEvent(chatKey:String, type:String, data:String, callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`chatKey`|String|The `chatKey` associated with the chat to which to send a custom event.|
|`type`|String|The name of the custom event you want to send to the chat window.|
|`data`|String|Additional data you want to send to the chat window along with the custom event.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page >
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testSendCustomEvent();">Send Custom Event</a> 

    <script type="text/javascript">

        function testSendCustomEvent() {
            //Get the value for 'myChatKey'from the sforce.console.chat.getDetailsByPrimaryTabId() or other chat methods. 
            //These values are for example purposes only
            var chatKey = 'myChatKey';
            var type = 'myCustomEventType'
            var data = 'myCustomEventData'
            sforce.console.chat.sendCustomEvent(chatKey, type, data, sendCustomEventSuccess);
        }
        
        function sendCustomEventSuccess(result) {
            //Report whether sending the custom event was successful
            if (result.success == true) {
                alert('The customEvent has been sent');
            } else {
                alert('Sending the customEvent was not successful');
            }
        };
    
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`success`|Boolean|`true` if sending the custom event was successful; `false` if sending the custom event wasn’t successful.|

