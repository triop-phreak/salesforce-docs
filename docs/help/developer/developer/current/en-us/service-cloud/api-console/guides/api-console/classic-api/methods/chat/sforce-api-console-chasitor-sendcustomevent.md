---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a0e57419482d04646ce2de0998b9d88acf64cbbcf2fd351dc408086f114f15c
title: chasitor.sendCustomEvent()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-chasitor-sendcustomevent.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-chasitor-sendcustomevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2260c6b3cd4e86faeb7c69f9a9af0d130b0db0cc0f3eb188053e061f87f1f859
products:
  - Service Cloud
---

# chasitor.sendCustomEvent()

Sends a custom event to the agent console of the agent who is currently chatting with a customer. Available in API version 29.0 or later.

## Syntax

```javascript
liveagent.chasitor.sendCustomEvent(type:String, data:String)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`type`|string|The name of the custom event to send to the agent console.|
|`data`|string|Additional data you want to send to the agent console along with the custom event.|

## Sample Code–Visualforce


```apex_page
<a href="#" onClick="testSendCustomEvent();">Send Custom Event</a>

<script type="text/javascript">
        function testSendCustomEvent() {
            type = 'myCustomEventType';
            data = 'myCustomEventData';
            liveagent.chasitor.sendCustomEvent(type, data);
            alert('The custom event has been sent');
        };
</script>
```

## Response

This method returns no responses.

