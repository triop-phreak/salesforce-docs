---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b2afcda82c0afa9ca116cd100794259fe1d650b8f060660fda3caa66bc28c4e5
title: Listen for New Messages Using the JMS Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/jms-connector/latest/jms-listener.md
canonical_url: https://docs.mulesoft.com/jms-connector/latest/jms-listener
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1f2e4f215f37af2b73e0c6c9ddc0dcc2b199f47149262e8108ebd3beebd12e60
description: MuleSoft Documentation Site
products:
  - JMS Connector
release: "2.0"
latest: true
---
---
product: JMS Connector
version: 2.0
is-latest-version: true
keywords: jms, connector, consume, message, source, listener
---

# Listen for New Messages Using the JMS Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for JMS (JMS Connector) **On New Message** source enables you to listen for and
consume new messages as they arrive at the specified destination.

If you use JMS Connector with Oracle JMS, the **On New Message** source receives new messages with a
delay of 1 to 10 seconds, based on the frequency of the messages. Control this behavior by using
`-Doracle.jms.maxSleepTime=xxxx`.

## Listen for New Messages from a Queue

In the following example, you configure the **On New Message** source to listen for new messages in
the queue specified in the **Destination** field. The operation returns a Mule message each time a
JMS message is available in the queue. The Mule message consists of:

- The message content as payload

- The message metadata in the message attributes

By default, the message consumed is acknowledged ("ACKed") only when the execution of the flow
receiving the message completes successfully. If instead, an error occurs during the execution of
the flow, the session recovers, and the message is redelivered.

To configure the source in Studio, follow these steps:

1.  In the **Mule Palette** view, select **JMS > On New Message**.

2.  Drag **On New Message** to the Studio canvas.

3.  In the **On New Message** configuration screen, optionally change the value of the **Display
    Name** field.

4.  In the **On New Message** configuration screen, in **Destination**, specify the name of the
    destination from which to consume the message, for example, `#[vars.destination]`.

![In the On New Message source screen](/mulesoft/current/en-us/jms-connector/latest/_images/jms-onnewmessage-queue.png)

Figure 1. JMS Connector On New Message on Queue configuration

In the XML editor, the `<jms:listener>` configuration looks like this:

```xml
<jms:listener config-ref="config" destination="#[vars.destination]"/>
```

## Listen for New Messages from a Topic Subscription

In the following example, you configure the **On New Message** source to listen for new messages
from a topic subscription by setting the **Consumer type** field to **Topic consumer**.

To configure the source in Studio, follow these steps:

1.  In the **Mule Palette** view, select **JMS > On New Message**.

2.  Drag **On New Message** to the Studio canvas.

3.  In the **On New Message** configuration screen, optionally change the value of the **Display
    Name** field.

4.  In the **On New Message** configuration screen, in **Destination**, specify the name of the
    destination from which to consume the message for example `#[vars.destination]`.

5.  Set the **Consumer type** field to **Topic consumer**:

![In the On New Message source screen](/mulesoft/current/en-us/jms-connector/latest/_images/jms-onnewmessage-topic.png)

Figure 2. JMS Connector On New Message on Topic subscription configuration

In the XML editor, the `<jms:listener>` and `<jms:topic-consumer/>` configuration looks like this:

```xml
<jms:listener config-ref="JMS_config" destination="#[vars.destination]">
    <jms:consumer-type>
        <jms:topic-consumer/>
    </jms:consumer-type>
</jms:listener>
```

## Filter Incoming Messages

JMS Connector supports filtering messages to consume based on the standard JMS selector language you
specify in the **Selector** field of the **On New Message** source. By doing so, you receive only
the messages matching the selector language, ignoring any other messages in the destination.

In the following example, you configure the **Selector** field to filter messages that matches to a
specific header priority queue:

1.  In Studio, select the **On New Message** source from your flow.

2.  Set the **Destination** field to `openTickets`.

3.  Set the **Selector** field to `JMSPriority=8`.

![In the On New Message source screen](/mulesoft/current/en-us/jms-connector/latest/_images/jms-onnewmessage-selector.png)

Figure 3. JMS Connector On New Message Filtering messages

In the XML editor, the `selector` configuration looks like this:

```xml
<flow name="consumer">
    <jms:listener config-ref="JMS_config" destination="openTickets" selector="JMSPriority=8"/>
</flow>
```

## Reply to Incoming Messages

When an incoming JMS message declares a `ReplyTo` header destination and the message is processed
successfully without errors, the **On New Message** source automatically produces a response, and
the connector publishes the response to the destination specified in the **Destination** field.

In the following example, you configure the response message section of the operation:

1.  In Studio, select the **On New Message** source from your flow.

2.  In the **Response** section, set the **Ignore Jms replyTo Header** to **True**, which disables
    the automatic reply.

3.  Set the **Body** field to `'Message received was: ' ++ payload`.

4.  Set the **User Properties** field to `{'processedAt': now}`.

5.  Set the **Persistent delivery** to **True**.

6.  Set the **Priority** field to `8`.

![In the On New Message source screen](/mulesoft/current/en-us/jms-connector/latest/_images/jms-onnewmessage-response.png)

Figure 4. JMS Connector On New Message Response configuration

In the XML editor, the `ignoreReplyTo`, `body`, `properties`, `persistentDelivery`, and `priority`
configurations looks like this:

```xml
<jms:listener config-ref="config" destination="#[vars.destination]">
  <jms:response priority="8" persistentDelivery="true" ignoreReplyTo="true">
      <jms:body>#['Message received was: ' ++ payload]</jms:body>
      <jms:properties>#[{'processedAt': now}]</jms:properties>
  </jms:response>
</jms:listener>
```

## Configure the Number of Consumers

When you need extra processing power, configure the **Number of consumers** field to the number of
consumers that the **On New Message** source uses to consume messages concurrently.  
By default, each source uses `4` consumers that produce messages concurrently. Each consumer waits
for the message to be processed, which means that you have a maximum of `4` messages in-flight at
the same time.

In the following example, you increase the number of consumers in the source:

1.  In Studio, select the **On New Message** source from your flow.

2.  Increase the **Number of consumers** field from `4` to the number of concurrent consumers that
    receives the JMS messages, for example, `6`:

![In the On New Message source screen](/mulesoft/current/en-us/jms-connector/latest/_images/jms-onnewmessage-consumers.png)

Figure 5. JMS Connector On New Message Number of Consumers

In the XML editor, the `numberOfConsumers` configuration looks like this:

```xml
<jms:listener doc:name="On New Message" destination="#[vars.destination]" numberOfConsumers="6"/>
```

## Configure Mime Types and Encoding

JMS Connector determines a message’s mime type (`contentType`) based on the
`MM_MESSAGE_CONTENT_TYPE` property. However, when you must manage the message’s content, configure
the **Inbound Content-Type** field to the particular content type value you need.

By default, JMS Connector assumes that Mule runtime engine default encoding matches the encoding in
the message if no other information is provided. Use the **Inbound Encoding** field to configure a
different type of encoding.

In the following example, you configure the inbound content-type and encoding:

1.  In Studio, select the **On New Message** source from your flow.

2.  Set the **Inbound Content-Type** field to `application/JSON`.

3.  Set the **Inbound Encoding** field to `UTF-8`.

![In the On New Message source screen](/mulesoft/current/en-us/jms-connector/latest/_images/jms-onnewmessage-types-encoding.png)

Figure 6. JMS Connector On New Message Content-Type and Encoding

In the XML editor, the `inboundContentType` and `inboundEncoding` configuration looks like this:

```xml
<jms:listener doc:name="On New Message" destination="#[vars.destination]" numberOfConsumers="6" inboundContentType="application/JSON" inboundEncoding="UTF-8"/>
```

## See Also

- [Consume Messages](https://docs.mulesoft.com/jms-connector/latest/jms-consume)

- [Configure Topic Subscriptions](https://docs.mulesoft.com/jms-connector/latest/jms-topic-subscription)

- [Manage Message Acknowledgement](https://docs.mulesoft.com/jms-connector/latest/jms-ack)
