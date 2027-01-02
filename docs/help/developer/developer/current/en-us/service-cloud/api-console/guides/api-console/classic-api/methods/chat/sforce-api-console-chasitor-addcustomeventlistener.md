---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbc019b54e8b7073a4b00661a09bf2c61704edd9b01e08639edbbaaff3607f23
title: chasitor.addCustomEventListener()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-chasitor-addcustomeventlistener.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-chasitor-addcustomeventlistener.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14b57bff579b9f5f84fce6722c02ae638aecb399d93ecd88316b43b2bed9baec
products:
  - Service Cloud
---

# chasitor.addCustomEventListener()

Registers a function to call when a custom event is received in the chat window. Available in API version 29.0 or later.

## Syntax

```javascript
liveagent.chasitor.addCustomEventListener(type:String, callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`type`|string|The type of custom event you want to listen for.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<script type="text/javascript">
        function testAddCustomEventListener() {
            //These values are for example purposes only
            var type = 'myCustomEventType'
            liveagent.chasitor.addCustomEventListener(type, customEventReceived)
        } 
        
        function customEventReceived(result) {
            eventType = result.getType();
            eventData = result.getData();
            alert('A custom event of type: ' + eventType + ' has been received with the following data: ' + eventData);
        };
        
        testAddCustomEventListener();
</script>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following methods:

|Name|Type|Description|
|----|----|-----------|
|`getType`|method|Accesses the type of the custom event that was sent to this chat window. Returns the `type` argument of the `sforce.console.chat.sendCustomEvent()` method used to send this event.|
|`getData`|method|Accesses the data of the custom event that was sent to this chat window. Returns the `data` argument of the `sforce.console.chat.sendCustomEvent()` method used to send this event.|
|`getSource`|method|Accesses the source of the custom event that was sent to this chat window—for example, agent or chat visitor.|
|`getDate`|method|Accesses the date of the custom event that was sent to this chat window. Returns the date and time the event was received.|

