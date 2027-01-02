---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d70b3bc85c0ab608b58d64e7269279f259ce24e8a8b0316a7318159aebcc4275
title: Route Messages by Configuring Rules on Message Exchanges
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mq/mq-routing-rules.md
canonical_url: https://docs.mulesoft.com/mq/mq-routing-rules
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dd5e58dc2419e8041b5d07c6c64c6b0e0c02ae8b786e5cdcaf03dfbdc3a03a63
description: MuleSoft Documentation Site
products:
  - MQ
latest: true
---
---
product: MQ
---

# Route Messages by Configuring Rules on Message Exchanges

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint MQ includes the ability to create _intelligent message routing rules_ to route a subset of
the messages published to an exchange to a specific queue.

You configure the message routing rule on the binding on an exchange. When you publish a message to
the exchange, the message routing rule routes the message to a queue only if the message includes a
property or header that matches the rule.

> [!NOTE] Bindings without configured message routing rules receive every message published to the
> exchange. If every binding has a configured routing rule and a message matches none of them,
> Anypoint MQ doesn’t deliver the message to any bound queue.

> [!IMPORTANT] A successful publish operation confirms that Anypoint MQ accepted the message for the
> exchange. It doesn’t confirm that a routing rule matched or that a bound queue received the
> message. If no bound queue receives the message, redelivery and dead-letter queue (DLQ) settings
> configured on queues don’t apply because the message never enters a queue.

![Rules on exchange bindings routing messages to specific queues](/mulesoft/current/en-us/mq/_images/mq-route-message.png)

For example, you might want to designate a queue to handle all orders for size medium items and
another queue for premium items.

To route messages published to an exchange to specific queues:

1.  Define message routing rules on the binding between the exchange and the queue.

    You configure one message routing rule per binding on the exchange. Anypoint MQ evaluates the
    configured message routing rules against all `headers` and `properties` attributes in the
    published messages.

2.  Specify filtering criteria by defining `properties` and `headers` in the message.

    If you publish this message to the `purchases` exchange, the exchange forwards it only to
    `premiumPurchases` queue and not to the `sizeMedium` queue based on the routing rule
    configuration.

    ```json
    {
      "headers": {
        "itemSize": "large"
      },
      "body": "User added an item to the cart"
    }
    ```

## Create a Message Routing Rule

To create a message routing rule:

1.  Sign in to Anypoint Platform.

2.  Click **MQ** in navigation area or the main Anypoint Platform screen.

3.  Click **Destinations** and then click the name of the exchange to configure rules.

4.  On the **Exchange Settings** page, click **Add Rule** to add a rule to a bound queue.

    ![Exchange Settings page showing the Add Rule button](/mulesoft/current/en-us/mq/_images/mq-exchange-add-rule-bound-queues.png)

5.  Complete the fields on the **Create Routing Rule** page.

    ![Create Routing Rule form showing example values](/mulesoft/current/en-us/mq/_images/mq-exchange-create-routing-rule.png)

    - Specify the property name and value to match.

    - For each property type, specify a [matcher type](#matcher-type).

6.  Click **Add Rule**.

## Change a Message Routing Rule

To change a message routing rule:

1.  Sign in to Anypoint Platform.

2.  Click **MQ** in navigation area or the main Anypoint Platform screen.

3.  Click **Destinations** and then click the name of the exchange to configure rules.

4.  On the **Exchange Settings** page, click **Edit Rule** to change a rule on a bound queue.

    ![Exchange Settings page showing the Edit Rule button](/mulesoft/current/en-us/mq/_images/mq-exchange-edit-rule-bound-queues.png)

5.  On the **Edit Routing Rule** page, change the rule settings.

    For information about property types and matcher types, see [Matcher Type](#matcher-type).

6.  Click **Save Rule**.

## Delete a Message Routing Rule

To delete a message routing rule:

1.  Sign in to Anypoint Platform.

2.  Click **MQ** in navigation area or the main Anypoint Platform screen.

3.  Click **Destinations** and then click the name of the exchange to configure rules.

4.  On the **Exchange Settings** page, click **Delete Rule** .

    ![Exchange Settings page showing the Delete Rule button](/mulesoft/current/en-us/mq/_images/mq-exchange-delete-rule-bound-queues.png)

5.  In the **Delete Routing Rule** confirmation box, select the checkbox and click **Delete Routing
    Rule** to verify that you want to delete the rule.

## Create or Change a Message Routing Rule with Anypoint Admin API

For information about using the Anypoint MQ Admin API to manage message routing rules, see
[Create or Change Message Routing Rules](https://docs.mulesoft.com/mq/mq-apis#routing-rules-api).

### Matcher Type

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Property Type</th><th>Matcher Type</th><th>Description</th></tr></thead><tbody><tr><td rowspan="5"><div><div><p>String</p></div></div></td><td><div><div><p>Equals</p></div></div></td><td><div><div><p>Message property value is an exact match for the value in this rule.</p></div></div></td></tr><tr><td><div><div><p>Prefix</p></div></div></td><td><div><div><p>Message property value starts with the value in this rule.</p></div></div></td></tr><tr><td><div><div><p>Any of</p></div></div></td><td><div><div><p>Message property value matches any of the values in this rule.</p></div></div></td></tr><tr><td><div><div><p>None of</p></div></div></td><td><div><div><p>Message property value does not match any of the values in this rule.</p></div></div></td></tr><tr><td><div><div><p>Exists</p></div></div></td><td><div><div><p>Message includes a property with a name that matches the property name in this rule.</p></div></div></td></tr><tr><td rowspan="8"><div><div><p>Number</p></div></div></td><td><div><div><p>Equals</p></div></div></td><td><div><div><p>Message property value is equal to the value in this rule.</p></div></div></td></tr><tr><td><div><div><p>Less than</p></div></div></td><td><div><div><p>Message property value is less than the value in this rule.</p></div></div></td></tr><tr><td><div><div><p>Less than or equal</p></div></div></td><td><div><div><p>Message property value is less than or equal to the value in this rule.</p></div></div></td></tr><tr><td><div><div><p>Greater than</p></div></div></td><td><div><div><p>Message property value is greater than the value in this rule.</p></div></div></td></tr><tr><td><div><div><p>Greater than or equal</p></div></div></td><td><div><div><p>Message property value is greater than or equal to the value in this rule.</p></div></div></td></tr><tr><td><div><div><p>Range</p></div></div></td><td><div><div><p>Message property value is within the inclusive range of values specified in this rule.</p></div></div></td></tr><tr><td><div><div><p>None of</p></div></div></td><td><div><div><p>Message property value does not match any of the values in this rule.</p></div></div></td></tr><tr><td><div><div><p>Exists</p></div></div></td><td><div><div><p>Message includes a property with a name that matches the property name in this rule.</p></div></div></td></tr></tbody></table>

> [!IMPORTANT] Property values support the period (.) character (not the comma (,) character) for
> decimal notation in numeric property values.
>
> If you create routing rules on numeric property values and you use Anypoint MQ Connector to
> publish messages, you must upgrade to Anypoint MQ Connector version 3.2.0 or later. Previous
> versions of the connector send all property values as strings, which results in messages not
> matching routing rules on numeric properties.

## Send a Message with Routing Properties

To send messages to an exchange and route them to specific queues, use either:

- Anypoint MQ **Message Sender** page:

  When sending the message:

  1.  Toggle **Add User Properties**.

  2.  Specify the filter criteria as property name-value pairs to send.

  For information, see
  [Send a Message to a Message Exchange](https://docs.mulesoft.com/mq/mq-exchanges#send-a-message-to-a-message-exchange).

- Anypoint MQ Broker API:

  For information, see [Send a Message with Routing Properties](https://docs.mulesoft.com/mq/mq-apis#send-message-routing).

To view the routing properties on a published message:

1.  In the **Message Sender** page for the exchange, click **View Messages** for a queue that is
    bound to the exchange.

    Anypoint MQ displays the **Message Browser** page for the selected queue.

2.  Click **Get Messages**.

3.  Click the message row to view the message payload, including the user properties, in the details
    pane:

    ![Message Browser details page showing the message payload and user properties](/mulesoft/current/en-us/mq/_images/mq-exchange-user-props.png)

    See [Get a Message from a Queue](https://docs.mulesoft.com/mq/mq-queues#get-a-message-from-a-queue).

## Requirements and Restrictions

> [!IMPORTANT] If you create routing rules on numeric property values and you use Anypoint MQ
> Connector to publish messages, you must upgrade to Anypoint MQ Connector version 3.2.0 or later.
> Previous versions of the connector send all property values as strings, which results in messages
> not matching routing rules on numeric properties.

Anypoint MQ supports message routing rules with these restrictions:

> [!NOTE] FIFO exchanges don’t support routing rules. To use routing rules, configure a standard
> exchange.

- Exchanges must have 25 or fewer queue bindings.

  You can bind a maximum of 25 queues to an exchange with message routing rules defined. If an
  exchange has more than 25 queue bindings, you can’t use intelligent message routing.

- You can configure a message routing rule on only one property with these restrictions:

  - Maximum size of the property name is 180 bytes.

  - Maximum size of the property value is 45 KB.

- Property values for routing rules can contain whitespace, alphanumeric (a-z, A-Z, 0-9), and
  punctuation (@ ! & | # $ % - \_ : ; , . ') characters.

Anypoint MQ evaluates messages against the routing rule only if they meet these criteria:

- Total number of headers and properties is fewer than 500.

  This total includes operational headers, such as `messageId` and `createdTimestamp`, that Anypoint
  MQ creates.

- Maximum total size of headers and properties is 215 KB.

If a message doesn’t meet these criteria, Anypoint MQ ignores the headers and properties when
evaluating the message against the message routing rules.

Anypoint MQ retains the headers and properties in the payload and, when it publishes the message to
the exchange, the headers and properties are available for consumption.

## See Also

- [Create Message Routing Rules](https://docs.mulesoft.com/mq/mq-apis#routing-rules-api)

- [Send a Message with Routing Properties](https://docs.mulesoft.com/mq/mq-apis#send-message-routing)
