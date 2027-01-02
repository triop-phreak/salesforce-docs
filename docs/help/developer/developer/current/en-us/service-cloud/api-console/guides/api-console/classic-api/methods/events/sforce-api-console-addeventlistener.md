---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7aa26071eb2ee45941f9aedf31528b7cab6e987eca6cdae74a752f6bea0bddb5
title: addEventListener()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/events/sforce-api-console-addeventlistener.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-addeventlistener.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdb2f536a9c7369684f1a7cef840b0d1063772682c9be7349abb12b9fdd7aebc
products:
  - Service Cloud
---

# addEventListener()

Adds a listener for a custom event type or a standard event type when the event is fired. This method adds a listener for custom event types in API version 25.0 or later; it adds a listener for standard event types in API version 30.0 or later.

For the list of standard events, see [Methods for Console Events](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-events.md).

## Syntax

```javascript
sforce.console.addEventListener( eventType: String, eventListener:Function, (optional)additionalParams:Object )
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`eventType`|string|Custom event type for which eventListener listens.|
|`eventListener`|function|JavaScript method called when an eventType is fired.|
|`additionalParams`|object|Optional parameters accepted by this method. The supported properties on this object are `tabId`: The ID of the tab to listen for the specified event. This argument is only available in API version 30.0 or later.|

## Sample Code API Version 25.0 or Later–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">

        var listener = function (result) {
            alert('Message received from event: ' + result.message);
        };
        //Add a listener for the 'SampleEvent' event type
        sforce.console.addEventListener('SampleEvent', listener);
    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`message`|string|The message which is sent with the fired event. If the response is from a custom keyboard shortcut, the `message` includes the following information on which the browser is focused, in this order: <ol><li>Object ID of the primary tab</li><li>ID of the primary tab</li><li>Object ID of the subtab</li><li>ID of the subtab</li></ol>|

## Sample Code API Version 30.0 or Later–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">

        var onEnclosingPrimaryTabClose = function (result) {
            alert('The enclosing primary tab is about to be closed. Tab ID: ' + result.id + ', Object ID: ' + (result.objectId ? result.objectId : 'not available'));
        };

        //Add a listener to handle the closing of the enclosing primary tab 
        sforce.console.getEnclosingPrimaryTabId(function (result) { 
            if (result.id) {
                sforce.console.addEventListener(sforce.console.ConsoleEvent.CLOSE_TAB,
                onEnclosingPrimaryTabClose, { tabId : result.id });
            } else {
                alert('Could not find an enclosing primary TAB!');
            }
        });
    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`message`|string|The message which is sent with the fired event. If the response is from a console event, the `message` includes payload details as described in [Methods for Console Events](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-events.md).  If the response is from a custom keyboard shortcut, the `message` includes the following information on which the browser is focused, in this order: <ol><li>Object ID of the primary tab</li><li>ID of the primary tab</li><li>Object ID of the subtab</li><li>ID of the subtab</li></ol>|

