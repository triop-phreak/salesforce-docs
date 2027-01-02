---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 419d24e4f60c1198acd6cfd93bbbba241d761d264e792117e0f38fbe083c9f51
title: removeEventListener()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/events/sforce-api-console-removeeventlistener.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-removeeventlistener.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54dd13b64506d2df2b74182dbc42722f69dff22d9adeb4d6f19dde3893c384d7
products:
  - Service Cloud
---

# removeEventListener()

Removes a listener for a custom event type or a standard event type. This method removes a listener for custom event types in API version 25.0 or later; it removes a listener for standard event types in API version 30.0 or later.

For the list of standard events, see [Methods for Console Events](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-events.md).

## Syntax

```javascript
sforce.console.removeEventListener( eventType: String, eventListener:Function, (optional)additionalParams:Object )
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`eventType`|string|Event type for which eventListener is removed.|
|`eventListener`|function|Event listener to remove.|
|`additionalParams`|object|Optional parameters accepted by this method. The supported properties on this object are `tabId`: The ID of the tab to remove the listener for the specified event. This argument is only available in API version 30.0 or later.|

## Sample Code API Version 25.0 or Later–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
         <A HREF="#" onClick="testRemoveEventListener(); return false;">
              Click here to remove an event listener for the 'SampleEvent' event type</A>

    <script type="text/javascript">
        var listener = function (result) {
            alert('Message received from event: ' + result.message);
        };
        //Add a listener for the 'SampleEvent' event type
        sforce.console.addEventListener('SampleEvent', listener);

        function testRemoveEventListener() {
            sforce.console.removeEventListener('SampleEvent', listener);
        }
    </script>
</apex:page>
```

## Response

None

## Sample Code API Version 30.0 or Later–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
         <A HREF="#" onClick="testRemoveEventListener(); return false;">
              Click here to remove an event listener for the console 'CLOSE_TAB' event type</A>

    <script type="text/javascript">
        var tabId;

        var onEnclosingPrimaryTabClose = function (result) {
            alert('The enclosing primary tab is about to be closed. Tab ID: ' + result.id + ',
                    Object ID: ' + (result.objectId ? result.objectId : 'not available'));
        };

        //Add a listener to handle the closing of the enclosing primary tab
        sforce.console.getEnclosingPrimaryTabId(function (result) {
            if (result.id) {
                tabId = result.id;
                sforce.console.addEventListener(sforce.console.ConsoleEvent.CLOSE_TAB,
    onEnclosingPrimaryTabClose, { tabId : tabId });
            } else {
                alert('Could not find an enclosing primary TAB!');
            }
        });

        function testRemoveEventListener() {
            sforce.console.removeEventListener(sforce.console.ConsoleEvent.CLOSE_TAB,
                           onEnclosingPrimaryTabClose, { tabId : tabId });
        }
    </script>
</apex:page>
```

## Response

None

