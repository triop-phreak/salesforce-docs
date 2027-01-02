---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2e5fef1de2641766fb9258d8cc1de6258c8c65528671168c9366fa89a08d294
title: chasitor.getCustomEvents()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-chasitor-getcustomevents.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-chasitor-getcustomevents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b21d5e352b737460c402da5310e85c9a7d5cdd512c8a55a9fcb208342ae0d98
products:
  - Service Cloud
---

# chasitor.getCustomEvents()

Retrieves a list of custom events that have been received in this chat window during this chat session. Available in API version 29.0 or later.

## Syntax

```javascript
liveagent.chasitor.getCustomEvents()
```

## Sample Code–Visualforce


```apex_page
<a href="#" onClick="testGetCustomEvents();">Get Custom Events</a>

<script type="text/javascript">
        function testGetCustomEvents() {
            events = liveagent.chasitor.getCustomEvents();
            eventsCount = events.length;
            alert('The following number of custom events have occurred: ' + eventsCount);
        };
</script>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following methods and properties:

|Name|Type|Description|
|----|----|-----------|
|`events`|Array of `event` objects|An array of `event` objects. Each object represents a custom event that has occurred in this chat. Data on each message object can be accessed by the following methods: <ul><li>`getType()`</li><li>`getData()`</li><li>`getSource()`</li><li>`getDate()`</li></ul>|
|`getType`|method|Accesses the type of the custom event that was sent to this chat window. Returns the `type` argument of the `sforce.console.chat.sendCustomEvent()` method used to send this event.|
|`getData`|method|Accesses the data of the custom event that was sent to this chat window. Returns the `data` argument of the `sforce.console.chat.sendCustomEvent()` method used to send this event.|
|`getSource`|method|Accesses the source of the custom event that was sent to this chat window—for example, agent or chat visitor.|
|`getDate`|method|Accesses the date of the custom event that was sent to this chat window. Returns the date and time the event was received.|

