---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ece4a7b3bdbe0005f42c07e6e01af34fd7a8a084df4e56c14fc895687017db9
title: fireEvent()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/events/sforce-api-console-fireevent.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-fireevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4592984ed7b2387df49f350bffc244411af6ed880465d24bc1cadf1e07a5e61
products:
  - Service Cloud
---

# fireEvent()

Fires a custom event. This method is only available in API version 25.0 or later.

## Syntax

```javascript
sforce.console.fireEvent( eventType:String, message:String, (optional)callback:Function )
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`eventType`|string|The type of custom event to fire.|
|`message`|string|The message which is sent with the fired event.|
|`callback`|function|JavaScript method called when the custom event is fired.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">

        <A HREF="#" onClick="testFireEvent(); return false;">
            Click here to fire an event of type 'SampleEvent'</A>

        var callback = function(result) { 
            if (result.success) { 
                   alert('The custom event is fired!');
            } else { 
                   alert('The custom event could not be fired!');
            } 
         };

        function testFireEvent() { 
         //Fire an event of type 'SampleEvent'
         sforce.console.fireEvent('SampleEvent', 'EventMessage', callback);
         }
    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if firing the event is successful, `false` if firing the event wasn’t successful.|

