---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d81fd59ca32990a0d04cde9f07f9e3aafb9abdaed2e86caa5408f4f8996f6edb
title: Publish Messages and Consume Replies Using the JMS Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/jms-connector/latest/jms-publish-consume.md
canonical_url: https://docs.mulesoft.com/jms-connector/latest/jms-publish-consume
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bea3788a6ec6d7523d2e19445a68c5e0e63b3433741c586777890c509825c652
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
---

# Publish Messages and Consume Replies Using the JMS Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for JMS (JMS Connector) **Publish consume** operation enables you to publish a
message to any specified destination, and then consume the message reply on a different specified
destination. Request and reply is a very common pattern between applications.

When using this operation, the `JMSReplyTo` header of the outgoing message contains the ID of the
destination on which your application waits to consume a response. The destination might be a
well-known destination or a temporary destination created with the purpose of receiving a single
response message.

The result of the operation is the message received as a response, with the same structure as
invoking the **Consume** operation.

## Receive a Reply on a Temporary Queue

To set a temporary queue, you configure the message being sent, and the operation automatically
waits for a response.

In the following example, you configure the **Publish consume** operation to publish a message with
the following characteristics:

- Current `payload` as its body

- `JMSReplyTo` header configured to a temporary destination

- **Destination** field set to `targetDestination`

Then, the operation automatically tries to consume the response from the temporary queue until a
message is consumed or the **Maximum wait** is reached, in which case it fails with a `JMS:TIMEOUT`
error.

To configure the operation follow these steps:

1.  In your Studio flow, select the **Publish consume** operation.

2.  In the connector configuration screen, set the **Destination** field to `targetDestination`.

3.  Scroll down to the **Consume Configuration** section and set the **Maximum wait** field to `20`.

4.  Set the **Maximum wait unit** to `SECONDS`.

![In the Publish consume configuration screen](/mulesoft/current/en-us/jms-connector/latest/_images/jms-publishconsume-config-1.png)

Figure 1. Temporary Queue configuration

In the XML editor, the `destination` and `<jms:consume-configuration>` configuration looks like
this:

```xml
<jms:publish-consume
doc:name="Publish consume"
config-ref="config"
destination="targetDestination">
	<jms:consume-configuration maximumWait="20" maximumWaitUnit="SECONDS" />
</jms:publish-consume>
```

## Receive a Reply On a Known Queue

To set a known queue for replies, configure the **Reply To** field on the outgoing message.

In the following example, you configure the **Publish consume** operation to publish a message to
the `targetDestination` with the following characteristics:

- Current `payload` as its body

- `JMSReplyTo` header configured to the known queue

- **Reply To** field set to `replyToDestination`

Then, the operation automatically tries to consume the response from the known `replyToDestination`
queue until a message is consumed or the **Maximum wait** is reached, in which case it fails with a
`JMS:TIMEOUT` error.

To configure the operation follow these steps:

1.  In your Studio flow, select the **Publish consume** operation.

2.  In the connector configuration screen, set the **Destination** field to `targetDestination`.

3.  In the **Message** section, set the **Reply To** field to **Edit inline**.

4.  Set the **Destination Name** field to `replyToDestination`.

5.  Scroll down to the **Consume Configuration** section and set the **Maximum wait** field to `20`.

6.  Set the **Maximum wait unit** to `SECONDS`.

![In the Publish consume configuration screen](/mulesoft/current/en-us/jms-connector/latest/_images/jms-publishconsume-config-2.png)

Figure 2. Known Queue configuration

In the XML editor, the `destination` and `<jms:reply-to>` configuration looks like this:

```xml
<jms:publish-consume config-ref="config" destination="targetDestination">
    <jms:message>
        <jms:reply-to destination="replyToDestination"/>
    </jms:message>
			<jms:consume-configuration maximumWait="20" maximumWaitUnit="SECONDS" />
</jms:publish-consume>
```

## Configure Request and Reply Patterns

JMS uses two well-known request and reply patterns that help you understand how request and reply
messages are correlated. In the **Request-Reply Pattern** field of the operation, you can configure
the **CORRELATION\_ID (Default)** and **MESSAGE\_ID** patterns. Both ensure that an incoming message
is the correct reply to an outgoing message. You can also configure the field to **NONE**, causing
the consumer to try to consume from the reply queue without using any selector to correlate
messages. This option is useful when working with temporal queues that ensure that the queue has
only one message.

### Configure the Correlation ID Pattern

The **CORRELATION\_ID (Default)** pattern implies that the operation, after publishing a message to
the destination queue, consumes a message using a selector that expects a message with the same
correlation ID that was used to publish the request message. The message correlation ID is a value
used to link one message with another.

In the first flow of the following example, you configure the **Publish consume** operation to
publish a message to the `targetDestination` with the following characteristics:

- Current `payload` as its body

- `JMSReplyTo` header configured to the known queue

- **Reply To** field set to `replyToDestination`

- **Request-Reply Pattern** field set to **CORRELATION\_ID (Default)**

Then, in the second flow, an **On New Message** source reads the published message and responds
using the same correlation ID pattern. A **Logger** component, logs the message response.  
Back in the first flow, the **Publish consume** operation consumes the response received and then
another **Logger** component, and logs the final message.

To configure the operation follow these steps:

1.  In your Studio flow, select the **Publish consume** operation.

2.  In the connector configuration screen, set the **Destination** field to `targetDestination`.

3.  Set the **Request-Reply Pattern** to **CORRELATION\_ID (Default)**.

4.  In the **Message** section, set the **Reply To** field to **Edit inline**.

5.  Set the **Destination Name** field to `replyToDestination`.

6.  Drag a **Logger** component to right of the Publish consume.

7.  Set the **Message** field to
    `Received message from 'replyToDestination' with Correlation ID: #[attributes.headers.correlationId]`.

8.  Drag a JMS **On New Message** source below the first flow.

9.  Set the **Destination** field to `targetDestination`.

10. Scroll down to the **Response** section and set the **Request-Reply Pattern** to
    **CORRELATION\_ID (Default)**.

11. Drag another **Logger** component to right of **On New Message**.

12. Set the **Message** field to
    `About to reply to 'targetDestination' with Correlation ID: #[attributes.headers.correlationId]`.

![Set the Request-Reply Pattern to CORRELATION\_ID (Default)](/mulesoft/current/en-us/jms-connector/latest/_images/jms-publishconsume-correlation-example.png)

Figure 3. Correlation ID pattern implementation

In the XML editor, the `requestReplyPattern` configuration looks like this:

```xml
<flow name="publish-consume-correlation-id">
  <jms:publish-consume config-ref="config" destination="targetDestination" requestReplyPattern="CORRELATION_ID">
    <jms:message >
      <jms:reply-to destination="replyToDestination" />
    </jms:message>
  </jms:publish-consume>
  <logger message="Received message from 'replyToDestination' with Correlation ID: #[attributes.headers.correlationId]"/>
</flow>

<flow name="jms-listener-correlation-id" >
  <jms:listener config-ref="config" destination="targetDestination">
    <jms:response requestReplyPattern="CORRELATION_ID" />
  </jms:listener>
  <logger level="INFO" message="About to reply to 'targetDestination' with Correlation ID: #[attributes.headers.correlationId]"/>
</flow>
```

### Configure the Message ID Pattern

The **MESSAGE\_ID** pattern implies that the operation, after publishing a message to the
destination queue, consumes a message using a selector that expects a message with a message ID of
the same value as the message ID of the request message. The message ID is a value that uniquely
identifies each message sent by a provider.

In the first flow of the following example, you configure the **Publish consume** operation to
publish a message to the `targetDestination` with the following characteristics:

- Current `payload` as its body

- `JMSReplyTo` header configured to the known queue

- **Reply To** field set to `replyToDestination`

- **Request-Reply Pattern** field set to **MESSAGE\_ID**

Then, in the second flow, an **On New Message** source reads the published message and responds
using the same message ID pattern. A **Logger** component, logs the message response.  
Back in the first flow, the **Publish consume** operation consumes the response received and then
another **Logger** component and logs the final message.

To configure the operation follow these steps:

1.  In your Studio flow, select the **Publish consume** operation.

2.  In the connector configuration screen, set the **Destination** field to `targetDestination`.

3.  Set the **Request-Reply Pattern** to **MESSAGE\_ID**.

4.  In the **Message** section, set the **Reply To** field to **Edit inline**.

5.  Set the **Destination Name** field to `replyToDestination`.

6.  Drag a **Logger** component to right of **Publish consume**.

7.  Set the **Message** field to
    `Received message from 'replyToDestination' with Message ID: #[attributes.headers.correlationId]`.

8.  Drag a JMS **On New Message** source below the first flow.

9.  Set the **Destination** field to `targetDestination`.

10. Scroll down to the **Response** section and set the **Request-Reply Pattern** to
    **MESSAGE\_ID**.

11. Drag another **Logger** component to right of **On New Message**.

12. Set the **Message** field to
    `About to reply to 'targetDestination' with Message ID: #[attributes.headers.messageId]`.

![Set the Request-Reply Pattern to MESSAGE\_ID](/mulesoft/current/en-us/jms-connector/latest/_images/jms-publishconsume-message-example.png)

Figure 4. Message ID pattern implementation

```xml
<flow name="publish-consume-message-id">
  <jms:publish-consume config-ref="config"
    destination="targetDestination"
    requestReplyPattern="MESSAGE_ID">
    <jms:message >
      <jms:reply-to destination="replyToDestination" />
    </jms:message>
  </jms:publish-consume>
  <logger message="Received message from 'replyToDestination' with Message ID: #[attributes.headers.messageId]"/>
</flow>

<flow name="jms-listener-message-id" >
  <jms:listener config-ref="config" destination="targetDestination">
    <jms:response requestReplyPattern="MESSAGE_ID" />
  </jms:listener>
  <logger level="INFO" message="About to reply to 'targetDestination' with Message ID: #[attributes.headers.messageId]"/>
</flow>
```

## See Also

- [Publish Messages](https://docs.mulesoft.com/jms-connector/latest/jms-publish)

- [JMS Connector Examples](https://docs.mulesoft.com/jms-connector/latest/jms-examples)
