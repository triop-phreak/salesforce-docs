---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bf8654f649e729c4e2a2d3765400dd6a6f7d7dd10af86f40fa0680186330106
title: Subscribe to Platform Event Messages with Processes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-subscribe-process.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-process.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc7c0e48e7c4bb4358d977014caa7cf89c67f444ba0095419e326a882a197e51
products:
  - Salesforce Platform
---

# Subscribe to Platform Event Messages with Processes

Processes built in Process Builder can subscribe to platform events and receive event messages published through Apex, APIs, flows, and other processes. Processes provide an autosubscription mechanism.

To subscribe a process to a platform event, build the process to start when it receives a platform event message. In the process’s trigger, associate the process with a platform event and an object.


## Example

This process starts when it receives a Printer Status event message. When it starts, the process looks for an Asset record whose serial number matches the serial number in the event message.

![Sample process trigger](https://developer.salesforce.com/media/platform-events/pb_event_subscribe_printer_status.png)

## Process and Platform Event Considerations

If platform event–triggered flows, paused flow interviews, and processes are subscribed to the same platform event, we can’t guarantee which one processes each event message first.

A process evaluates platform event messages in the order they’re received. The order of event messages is based on the event replay ID. A process can receive a batch of event messages at once, up to a maximum of 2,000 event messages. The order of event messages is preserved within each batch. The event messages in a batch can originate from multiple publishers.

Each event process runs asynchronously in a separate transaction from the transaction that published the event message. As a result, there can be a delay between when an event message is published and when the subscribed flow or interview evaluates the event message.

Debug logs corresponding to the process execution appear under the Automated Process user. But the process actions run in the context of the user who published the event message. So, for example, if a process creates or updates records, system fields like `CreatedById` and `LastModifiedById` reference the user who published the event message.

All processes are subject to entitlements, limits, and other considerations, including Apex governor limits.

**See Also**  


-   [*Salesforce Help*: Process Limits and Considerations](https://help.salesforce.com/articleView?id=process_considerations.htm)
-   [Considerations for Subscribing to Platform Events with Processes and Flows](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-process-considerations.md)
-   [Set Up Debug Logs for Event Subscriptions](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-debug.md)
-   [Obtain Processes That Subscribe to a Platform Event in Metadata API](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-get-subscribers-process.md)
-   [Subscribe to Platform Event Messages with Flows](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-flow.md)

