---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fa5cd7775f40c6269a1de26fe0436188913bd1760eccf6120b760884a893062a
title: Salesforce Pub/Sub Connector 1.5 - Tracking Salesforce Platform Events Example
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/salesforce-pubsub-connector/latest/salesforce-pubsub-connector-message-tracking-example.md
canonical_url: https://docs.mulesoft.com/salesforce-pubsub-connector/latest/salesforce-pubsub-connector-message-tracking-example
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6a00ffe97b49c8dc222684b4378534b3fba89476c688daeb4e4c3ec690f82bc4
description: MuleSoft Documentation Site
products:
  - Salesforce Pub/Sub Connector
release: "1.5"
latest: true
---
---
product: Salesforce Pub/Sub Connector
version: 1.5
is-latest-version: true
---

# Salesforce Pub/Sub Connector 1.5 - Tracking Salesforce Platform Events Example

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

One way to use Salesforce Pub/Sub Connector is to track whether a Salesforce platform event is
received from MuleSoft and processed. You can keep track of processed messages using a combination
of Salesforce and Mule runtime engine (Mule).

For a detailed example of one approach to message tracking, see
[Keeping Track of the Processed and Received Messages](https://docs.mulesoft.com/mulesoft/current/en-us/salesforce-pubsub-connector/latest/_attachments/salesforce-pubsub-whitepaper.pdf).

## Replay ID and MuleSoft Object Store

To implement message tracking, it’s important to understand the core concepts of the Salesforce
Streaming API, the Replay ID attribute, and MuleSoft object store.

### Replay ID

On the Salesforce Event Bus, each published event message is assigned an opaque ID, which is
contained in the Replay (`replay_id`) attribute. The system populates the Replay ID field value when
the event message is delivered to subscribers and refers to the position of the event message within
the event stream.

The event stream has a message durability of 72 hours for high-volume platform events so, using the
Replay ID, it’s possible to receive event messages from the event stream that fall within that
period. The MuleSoft subscriber must carefully track the processed Replay IDs to ensure it doesn’t
miss or duplicate process events in case of downtime or restart (either intentional or
unintentional).

To enable advanced Replay ID tracking to ensure that the event message is received and processed
correctly, you are given control over the replay behavior with the Salesforce Pub/Sub Connector in
the connector configuration UI.

This example configuration uses the **Replay id from object store** option for the **Replay option**
property and specifies a dedicated object store in the **Object Store Name** field:

![Subscribe channel listener General properties configuration panel](/mulesoft/current/en-us/salesforce-pubsub-connector/latest/_images/pubsub-channel-listener-config.png)

The following table shows the Replay ID options:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Replay Option</th><th>Description</th><th>Usage</th></tr></thead><tbody><tr><td><p><code>Custom replay id</code></p></td><td><p>The Subscriber receives all stored events after the event specified by its replay ID value, and new events.</p></td><td><p>Catch up on missed events after a certain event message, for example, after a connection failure. To subscribe with a specific replay ID, save the replay ID of the event message to retrieve stored events after, and then use it when you resubscribe.</p></td></tr><tr><td><p><code>Latest</code></p></td><td><p>If no replay option is specified, this is the default. The Subscriber receives new events that are broadcast after the client subscribes.</p></td><td><p>It is best to subscribe with the <code>Latest</code> option to receive new event messages. To get earlier event messages, don’t use this option.</p></td></tr><tr><td><p><code>Earliest</code></p></td><td><p>The Subscriber receives all events, including past events that are within the 72-hour retention window.</p></td><td><p>Catch up on missed events and retrieve all stored events, for example, after a connection failure. Using this option can slow performance if a large number of event messages are stored.</p></td></tr><tr><td><p><code>Replay id from object store</code></p></td><td><p>The Subscriber receives only events with a replay ID higher than the specified value in object store. If no value is found, it defaults to <code>Earliest</code>. Provide values for the <strong>Object Store Name</strong> and the <strong>Object Store Key</strong> fields to connect to the desired object store and retrieve the replay ID value.</p></td><td><p>For more information on how to use <code>Replay id from object store</code>, refer to <a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/salesforce-pubsub-connector-studio#store-objectstore">Store the Replay ID in the Object Store</a>.</p></td></tr></tbody></table>

### MuleSoft Object Store

Mule runtime engine (Mule) uses object stores to persist data for later retrieval. Mule uses object
stores in various filters, routers, and other message processors that store states between messages.

For CloudHub deployments, the free Object Store v2 limits usage to 10 transactions per second (TPS)
per application. The premium add-on for Object Store v2 increases the limit to 100 TPS per
application.

## Example of Tracking Messages

One of the challenges of the Salesforce-provided event-based integration is knowing whether a
particular message is received and processed by the subscriber. To achieve this goal, additional
logic is required.

For details about the implementation logic for one approach to message tracking, see
[Keeping Track of the Processed and Received Messages](https://docs.mulesoft.com/mulesoft/current/en-us/salesforce-pubsub-connector/latest/_attachments/salesforce-pubsub-whitepaper.pdf).

## Batch Event Size

A key feature of Salesforce Pub/Sub Connector is that it allows you to control the number of
messages received and processed in a given period of time using the **Batch event size**
(`BatcheventSize`) attribute of the **Subscribe Channel Listener** operation to specify the total
number of events included in a server batch.

### Batch Event Size Example

In a test case, 500 records were created in Salesforce using Apex code. After all the processing
completed in Salesforce, the "delta" time between creating the log entry during record creation and
the log entry from the confirmation message was analyzed and MuleSoft worker statistics were
reviewed.

In summary:

- Using `BatcheventSize=1` vs the maximum value of 100 triples the time until Salesforce records the
  processing, which is still in the area of milliseconds.

- A CloudHub 0.1 vCore worker is sufficient to handle the load. There is no performance improvement
  when using a 0.2 core worker.

For more details about this test case, see
[BatcheventSize - How Does it Work?](https://docs.mulesoft.com/mulesoft/current/en-us/salesforce-pubsub-connector/latest/_attachments/salesforce-pubsub-whitepaper.pdf).

## See Also

- [Have my Published Salesforce Platform Events Been Received by My Mule App?](https://docs.mulesoft.com/mulesoft/current/en-us/salesforce-pubsub-connector/latest/_attachments/salesforce-pubsub-whitepaper.pdf)

- [Event Message Durability](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/event-message-durability.html)

- [Pub/Sub API and the Expanded Event Bus](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/expanded-event-bus.html)
