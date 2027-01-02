---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b572ac64218350882d410a5a6bbdb762955e7c2c47c1917b43ea807bef1754d5
title: Unsubscribing from a Streaming API Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/streaming-api/canvas-app-streaming-unsubscribe-code-example.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-streaming-unsubscribe-code-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d5f80baa1215482bcc1e738c0ec7f83dd11dac3c94106dbf6fed5c7bfa87d55
products:
  - Salesforce Platform
---

# Unsubscribing from a Streaming API Event

This code example shows how to call the `unsubscribe` method so that a canvas app can unsubscribe from a Streaming API event.


```java
//Unsubscribe from Streaming API events.
//The PushTopic to unsubscribe from must be passed in.
Sfdc.canvas(function() {
    sr = JSON.parse('<%=signedRequestJson%>');
    Sfdc.canvas.client.unsubscribe(sr.client, {name : 'sfdc.streamingapi',
        params:{topic:"/topic/InvoiceStatements"}});
});
```

**See Also**  


-   [Using the Streaming API Event](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-streaming-event-code-example.md)
-   [Subscribing to a Streaming API Event](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-streaming-subscribe-code-example.md)

