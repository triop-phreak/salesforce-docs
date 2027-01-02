---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f62872a074de8d8e5376ed304909a428f6431de146c57746a0cc67eb38ad8c31
title: To Listen For New Messages
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/jms-connector/1.2/jms-listener.md
canonical_url: https://docs.mulesoft.com/jms-connector/1.2/jms-listener
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 86e5400bfb83d6393006401c01cbd4c34980a4399072b48f22f42fbdca39160b
description: MuleSoft Documentation Site
products:
  - JMS Connector
release: "1.2"
latest: false
---
---
product: JMS Connector
version: 1.2
keywords: jms, connector, consume, message, source, listener
---

# To Listen For New Messages

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The On New Message (Listener) source in the JMS connector provides ability to consume Messages as
they arrive to the Destination.

## Listening for New Messages

The syntax to listen for new messages from a queue is:

```xml
<jms:listener config-ref="config" destination="#[vars.destination]"/>
```

The source above listens for new messages in the Queue identified by the destination, returning a
`MuleMessage` each time a JMS Message is available in the Queue.

The _MuleMessage_ will have:

- The message’s content as payload.

- The message’s metadata in the message attributes.

By default, the Message consumed will be ACKed only when the execution of the flow receiving the
message completes successfully. If instead, an error occurs during the execution of the flow, the
Session will be recovered and the Message will be redelivered.

For more information regarding a Message ACK, check the
[How To Handle Message Acknowledgement](https://docs.mulesoft.com/jms-connector/1.2/jms-ack).

## Configuring Message Throughput

When extra processing power is needed, the JMS Listener allows you to configure the
`numberOfConsumers` that a given listener will use to consume messages concurrently. By default,
each listener will use four consumers that will produce messages concurrently. Since each consumer
will wait for the Message to be processed,that means that you’ll have a maximum of four messages
in-flight at the same time. If you need to increase the concurrent message processing, just increase
the `numberOfConsumers` in the Listener.

## Filtering Incoming messages

The JMS connector provides full support for filtering which Messages should be consumed based on the
standard JMS `selector` language.

For example, if you have a priority Queue with Messages that need to be processed faster than the
others, you can do:

```xml
<flow name="consumer">
    <jms:listener config-ref="JMS_config" destination="openTickets" selector="JMSPriority=8"/>
</flow>
```

When a selector is configured, only the Messages matching it will be received, ignoring if any other
Message is in the destination.

## Mime Types and Encoding

The JMS Connector does its best to auto determine a Message’s mime type (`contentType`) based on the
`MM_MESSAGE_CONTENT_TYPE` property. However, there are cases in which that best guess is not enough,
and you need first-hand knowledge of the Message’s content. In such cases, you can force that
content type to a particular value by using the `inboundContentType` parameter.

The same process works for encoding. By default, the connector will assume that the runtime’s
default encoding matches the one in the Message if no other information is provided. You can set
this by using the `inboundEncoding` parameter.

## Replying to Incoming Messages

When an incoming JMS Message declares a REPLY\_TO destination, the JMS Listener will automatically
produce a response **when the Message is processed successfully**, meaning that no error occurs
during the flow execution. In that case, when the flow is completed a response will be published to
the destination specified in the processed Message header.

Responses can be configured in the Listener with the following syntax:

```xml
<jms:listener config-ref="config" destination="#[vars.destination]">
  <jms:response priority="8" persistentDelivery="true">
      <jms:body>#['Message received was: ' ++ payload]</jms:body>
      <jms:properties>#[{'processedAt': now}]</jms:properties>
  </jms:response>
</jms:listener>
```

This response builder allows you to configure not only the `body` and `properties` of the response
message but also allows you to specify any header like `priority` and `persistentDelivery`. All
these configurations impact in the outbound Message and can be built using all the information
available in the flow when the processing is completed.

Disable the automatic reply by using the `ignoreReplyTo` attribute in the `jms:response` element:

```xml
<jms:listener config-ref="config" destination="#[vars.destination]">
  <jms:response priority="8" persistentDelivery="true">
    <jms:response ignoreReplyTo="true" />
  </jms:response>
</jms:listener>
```

## Listening for Messages with a Topic Subscription

Listening for messages from a Topic destination is very similar to listening for them from a Queue,
but with the extra functionality of being able to use Topic subscriptions to share state between
consumers. The syntax for subscribing to a Topic is:

```xml
<jms:listener config-ref="JMS_config" destination="#[vars.destination]">
    <jms:consumer-type>
        <jms:topic-consumer/>
    </jms:consumer-type>
</jms:listener>
```

All the `listener` parameters remain the same, but now you can handle the subscription configuration
in the `topic-consumer` parameter.

For details on how to configure the Topic subscriptions go to
[Using Topic Subscriptions](https://docs.mulesoft.com/jms-connector/1.2/jms-topic-subscription).

## See Also

- [To Consume Messages](https://docs.mulesoft.com/jms-connector/1.2/jms-consume)

- [Using Topic Subscriptions](https://docs.mulesoft.com/jms-connector/1.2/jms-topic-subscription)
