---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9765fd40cb3084f9d20bb9b83010feceecb7eecdadb01b658da0bc0974858ad4
title: AsyncAPI Specifications
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/design-center/design-async-api.md
canonical_url: https://docs.mulesoft.com/design-center/design-async-api
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3bebf60d651322bac9a2e15a6c01ba2ba414028e66d2a528e950c00e0fe34a6c
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
---
product: Design Center
---

# AsyncAPI Specifications

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can create or import your AsyncAPI specifications in API Designer and then edit, document, and
publish them.

AsyncAPI is a language that describes messaging interfaces. This open-source, industry-standard
language is agnostic to any technology. To learn more, see the
[AsyncAPI documentation](https://www.asyncapi.com/docs/tutorials/getting-started).

AsyncAPI makes it easy to work with event-driven architecture by separating the API into three
layers:

- Events: Message or data to be shared with other services

- Channels: Destination of the message to be sent or received

- Transport: Technology that transports the message, such as RabbitMQ, Kafka, or Anypoint MQ

You can create or import an API specification in API Designer.

## Create an AsyncAPI Specification in API Designer

To create an AsyncAPI specification in API Designer:

1.  In Design Center, click **Create New**.

2.  Select **New AsyncAPI**.

3.  In the **New AsyncAPI** dialog, name your project.

4.  Select the AsyncAPI language under **Specification Language**.

The text editor opens.

For more information about how to use API Designer, refer to
[Create an API Specification with the Text Editor](https://docs.mulesoft.com/design-center/design-create-publish-api-raml-editor).

## Import AsyncAPI Specifications

To import AsyncAPI specifications from Anypoint Exchange or from your filesystem:

1.  Click the gear icon at the top right of the text editor.

2.  Select from the following options:

    - Select **Import from Exchange** to see the following lists:

      - API specifications that are available from the business organization that your user ID
        belongs to in Anypoint Platform

      - API specifications that are published by MuleSoft

    - Select **Import** to import an API specification from your local filesystem.

3.  As appropriate, continue to work with your AsyncAPI specification in API Designer:

    - Develop and edit AsyncAPI specifications.

    - View documentation that is included in AsyncAPI specifications.

    - Publish AsyncAPI specifications to Anypoint Exchange.

## Example AsyncAPI 2.6 Specification

Following is an example that you can copy into API Designer to get started with event-driven APIs.

The following API specification example defines a typical event-driven process that uses Anypoint MQ
and Kafka protocols. Sections in the example specification are:

- AsyncAPI

  Identifies the API model as AsyncAPI and specifies the title and version of the API spec

- Servers Defines message brokers that determine the connectors to use (indirectly) when publishing
  events or subscribing to events through operations in the AsyncAPI module:

  - `AMQ-prod` configures an Anypoint MQ Broker

  - `Kafka-prod` configures a locally hosted Kafka broker

- Operation Defines the action that the application takes and whether the event is consumed or
  published

- Channels Defines the bindings:

  - `order-placed`, `order-cancelled`, and `order-confirmed` configures Anypoint MQ channels for
    publishing and subscribing to orders

  - `order-backordered` configures a Kafka channel for publishing and subscribing to backorders

- Components

  Defines the structure of messages for the different types of orders, which include `OrderPlaced`,
  `OrderCancelled`, `OrderConfirmed`, and `BackOrder`

To try the example, create a new AsyncAPI specification in Design Center and copy the following code
directly into API Designer:

```yaml
asyncapi: "2.6.0"
info:
  title: Async-AMQ-Kafka-Orders
  version: "1.0.0"
  description: Orders API
  license:
    name: Anypoint MQ
    url: https://license.com
  contact:
    name: Max Muley
    email: max@salesforce.com
    url: http://www.salesforce.com
defaultContentType: application/json
tags:
  - name: Orders API
    description: API for orders
servers:
  AMQ-prod:
    url: https:://your_MQ_server_URL_here
    protocol: anypointmq
    protocolVersion: v1
    description: Anypoint MQ broker
  Kafka-prod:
    url: localhost:9092
    protocol: kafka
    description: kafka broker
channels:
  order-placed:
    description: new orders channel
    servers:
      - AMQ-prod
    publish:
      operationId: listen-order-placed
      description: listen for new order events
      summary: Order Placed Event
      message:
        $ref: "#/components/messages/OrderPlaced"
    subscribe:
      operationId: publish-order-placed
      description: publish new order events
      summary: Order Placed Event
      message:
        $ref: "#/components/messages/OrderPlaced"
  order-updated:
    description: updated orders channel
    servers:
      - AMQ-prod
    publish:
      operationId: listen-order-updated
      description: listen for updated order events
      summary: Order updated Event
      message:
        $ref: "#/components/messages/OrderPlaced"
    subscribe:
      operationId: publish-order-updated
      description: publish updated order events
      summary: Order updated Event
      message:
        $ref: "#/components/messages/OrderPlaced"
  order-cancelled:
    description: orders cancelled channel
    servers:
      - AMQ-prod
    publish:
      operationId: listen-order-cancellations
      description: listen for order cancellation events
      summary: Order Cancelled Event
      message:
        $ref: "#/components/messages/OrderCancelled"
    subscribe:
      operationId: publish-order-cancellations
      description: publish order cancellation events
      summary: Order Cancelled Event
      message:
        $ref: "#/components/messages/OrderCancelled"
  order-confirmed:
    description: orders confirmed channel
    servers:
      - AMQ-prod
    publish:
      operationId: listen-order-confirmations
      description: listen for order confirmation events
      summary: Order Confirmed Event
      message:
        $ref: "#/components/messages/OrderConfirmed"
    subscribe:
      operationId: publish-order-confirmations
      description: publish order confirmation events
      summary: Order Confirmed Event
      message:
        $ref: "#/components/messages/OrderConfirmed"
  order-backordered:
    servers:
      - Kafka-prod
    description: orders backordered channel
    publish:
      operationId: listen-order-backordered
      description: listen for backorder events
      summary: Backorder Event
      message:
        $ref: "#/components/messages/BackOrder"
    subscribe:
      operationId: publish-order-backordered
      description: publish backorder events
      summary: Backorder Event
      message:
        $ref: "#/components/messages/BackOrder"
components:
  messages:
    OrderPlaced:
      payload:
        type: object
        properties:
          orderId:
            type: string
          customerName:
            type: string
          email:
            type: string
          items:
            type: array
            items:
              type: object
              properties:
                productId:
                  type: string
                productName:
                  type: string
                quantity:
                  type: integer
                price:
                  type: number
    OrderConfirmed:
      payload:
        type: object
        properties:
          orderId:
            type: string
          email:
            type: string
    OrderCancelled:
      payload:
        type: object
        properties:
          orderId:
            type: string
          email:
            type: string
          reason:
            type: string
    BackOrder:
      payload:
        type: object
        properties:
          orderId:
            type: string
          email:
            type: string
```

## Example AsyncAPI 2.6.0 Specification (Inline Avro)

If you created an AsyncAPI specification project, you can replace the initial API specification with
following example code to test inlining the API specification fragments:

```yaml
asyncapi: 2.6.0
info:
  title: Example AsyncAPI Spec (Inline Avro)
  version: "1.0.0"
channels:
  myChannel:
    publish:
      message:
        schemaFormat: "application/vnd.apache.avro;version=1.9.0"
        payload:
          name: AmericanFlightDataType
          type: record
          fields:
            - name: ID
              type: int
              default: 1
            - name: code
              type: string
              default: ER38sd
            - name: price
              type: int
              default: 400
            - name: departureDate
              type: string
              default: 2017/07/26
            - name: origin
              type: string
              default: CLE
            - name: destination
              type: string
              default: SFO
            - name: emptySeats
              type: int
              default: 0
            - name: plane
              type:
                name: Plane
                type: record
                fields:
                  - name: type
                    type: string
                  - name: totalSeats
                    type: int
```

## Example AsyncAPI Specification Fragment (Avro Schema)

If you created an Avro Schema fragment, you can replace the initial API fragment with following
example code:

```yaml
{
  "name": "AmericanFlightDataType",
  "type": "record",
  "fields":
    [
      { "name": "ID", "type": "int", "default": 1 },
      { "name": "code", "type": "string", "default": "ER38sd" },
      { "name": "price", "type": "int", "default": 400 },
      { "name": "departureDate", "type": "string", "default": "2017/07/26" },
      { "name": "origin", "type": "string", "default": "CLE" },
      { "name": "destination", "type": "string", "default": "SFO" },
      { "name": "emptySeats", "type": "int", "default": 0 },
      {
        "name": "plane",
        "type":
          {
            "name": "Plane",
            "type": "record",
            "fields":
              [{ "name": "type", "type": "string" }, { "name": "totalSeats", "type": "int" }],
          },
      },
    ],
}
```

## Example Referencing an Avro Fragment from an Async API

```yaml
asyncapi: 2.6.0
info:
  title: Example AsyncAPI Spec (Inline Avro)
  version: "1.0.0"
channels:
  myChannel:
    publish:
      message:
        schemaFormat: application/vnd.apache.avro;version=1.9.0
        payload:
          $ref: AmericanFlightDataType.avsc
```

> [!NOTE] For AVRO schema documents, `.avsc` is the default extension, but `.json` files are also
> supported.

## Example AsyncAPI 2.0 Specification

This example is a typical event-driven process that is documented for easy reuse. It has a service
with two channels, one that books the trade and another that gets the result of the booking
asynchronously.

Sections in the example specification are:

- AsyncAPI

  Identifies the API model as AsyncAPI and specifies the title and version of the API spec.

- Channels

  - The book\_trade channel enables you to specify the buy/sell order, symbol, and number of shares
    you would like to purchase.

  - The trade\_result channel returns the result of the transaction.

To try the example, create a new AsyncAPI specification in Design Center and copy the following code
directly into API Designer:

```yaml
asyncapi: 2.0.0
info:
  title: Async Request/Trade API
  version: 0.1.0

channels:
  book_trade:
    publish:
      message:
        payload:
          type: object
          properties:
            trade-id:
              type: integer
              minimum: 0
              description: the order id of the message coming
            trade-symbol:
              type: string
              minimum: 0
              Description: ticker symbol of the stock.
            trade-type:
              type: string
              format: string
              description: BUY or SELL
            trade-amount:
              type: number
              format: float
              description: the number of shares to be traded.
  trade_result:
    subscribe:
      message:
        payload:
          type: object
          properties:
            trade-id:
              type: integer
              minimum: 0
              description: the order id of the message coming
            trade-symbol:
              type: string
              format: string
              description: ticker symbol of the stock.
            trade-time:
              format: date-time
              description: date and time of the order.
            trade-amount:
              type: number
              format: float
              description: the number of shares to be traded.
            trade-type:
              type: string
              format: string
              description: BUY or SELL
            trade-status:
              type: string
              format: string
              description: PENDING, PROCESSED and FAILED
```

For documentation on using API Designer to work with your specification, see
[API Designer](https://docs.mulesoft.com/design-center/design-create-publish-api-specs).

## See Also

- [Design APIs in API Designer](https://docs.mulesoft.com/design-center/design-create-publish-api-specs)

- [Configure API Instances in Exchange](https://docs.mulesoft.com/exchange/to-configure-api-settings)

- [AsyncAPI](https://www.asyncapi.com/docs/tutorials/getting-started)
