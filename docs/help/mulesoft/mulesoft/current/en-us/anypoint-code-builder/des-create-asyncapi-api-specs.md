---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e4cfb3f23e7424e505002c8d847d27046975037ef0d5d87b090b49d451e0b967
title: Creating and Importing AsyncAPI Specifications
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/des-create-asyncapi-api-specs.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/des-create-asyncapi-api-specs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 71536090fe7a8c476847ef7947ba288b9a93c141f7361f444864c166f0a6627f
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Creating and Importing AsyncAPI Specifications

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use Anypoint Code Builder to design, import, govern, and test AsyncAPI specs before publishing to
Anypoint Exchange:

1.  Create and design an AsyncAPI spec project in Anypoint Code Builder or import the spec from
    MuleSoft VCS:

    - [Create and design an AsyncAPI spec project](#design-new-api-spec)

    - [Import an AsyncAPI spec from MuleSoft VCS](#import-spec)

2.  [Track progress in the output panel](#open-output-panel).

3.  [Review your spec in the API console](#review-spec-console).

Use the [`asyncapi-example`](#example-asyncapi-api-spec) API spec to explore the functionality of
Anypoint Code Builder.

## Before You Begin

- [Set up and access Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb).

- Understand the basics of designing AsyncAPI specs.

- Have some familiarity with [business groups](https://docs.mulesoft.com/access-management/business-groups).

  When you publish your API spec to Exchange from Anypoint Code Builder, it requests the name of the
  business group. See [Anypoint Platform Business Groups](https://docs.mulesoft.com/access-management/business-groups).

## Create and Design a New AsyncAPI Specification Project

To create and design an AsyncAPI spec project in Anypoint Code Builder:

1.  In the activity bar, click the ![](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-ms-logo.png) (**Anypoint Code Builder**) icon.

    ![Anypoint Code Builder icon highlighted in the activity bar](/mulesoft/current/en-us/anypoint-code-builder/_images/anypoint-code-builder-view.png)

2.  From **Create**, click **Design an API**:

    ![\*Design an API\* link highlighted in the \*Create\* section](/mulesoft/current/en-us/anypoint-code-builder/_images/design-api-1.png)

3.  Complete the **API Specification** form:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Field Name</th><th>Field Value</th></tr></thead><tbody><tr><td><div><div><p><strong>Project Name</strong></p></div></div></td><td><div><div><p>Unique name for your project.</p></div><div><p>This name is used as the AsyncAPI spec title in Exchange, the name of the spec file, and the name of the project’s root directory. For example, if the project name is <em>AsyncAPI Example</em>, the spec file name is <code>asyncapi-example</code>.</p></div><div><p>To reuse an existing project name, you must delete the project that is already using the name first. See <a href="https://docs.mulesoft.com/anypoint-code-builder/des-delete-api-projects">Deleting API Specs and Fragments</a>.</p></div></div></td></tr><tr><td><div><div><p><strong>Project Location</strong></p></div></div></td><td><div><div><p>Your home directory or another directory you create.</p></div><div><p>See <a href="https://docs.mulesoft.com/anypoint-code-builder/start-add-folders">Adding Folders to Your Home Directory</a>.</p></div><div><p>Don’t create the project within another project directory.</p></div></div></td></tr><tr><td><div><div><p><strong>API Type</strong></p></div></div></td><td><div><div><p>The type of API spec to create.</p></div><div><p>Available options are <strong>REST API</strong> and <strong>AsyncAPI</strong>.</p></div><div><p>Select <strong>AsyncAPI</strong> to use the <a href="#example-asyncapi-api-spec">example</a> in this procedure.</p></div></div></td></tr><tr><td><div><div><p><strong>API Specification Language</strong></p></div></div></td><td><div><div><p>See <a href="https://docs.mulesoft.com/anypoint-code-builder/des-designing-api-specs#supported-spec-languages">Supported AsyncAPI Versions</a>.</p></div><div><p>Select <strong>AsyncAPI 2.6 (YAML)</strong> to use the <a href="#example-asyncapi-api-spec">example</a> in this procedure.</p></div></div></td></tr></tbody></table>

4.  Click **Create Project**.

    If prompted, trust the authors of the files in the folder.

    When the project is ready for editing, the API project opens the spec in the Editor view, for
    example, this AsyncAPI 2.6 (YAML) spec:

    ![New AsyncAPI 2.6 (YAML) API project](/mulesoft/current/en-us/anypoint-code-builder/_images/des-asyncapi-create.png)

5.  Continue designing your API spec.

    As you enter elements, use [auto-complete](https://docs.mulesoft.com/anypoint-code-builder/start-discover-ui#auto-complete) (Ctrl+Space) to
    display available options within the context.

## Import an AsyncAPI Specification from MuleSoft VCS

Import an AsyncAPI spec from MuleSoft VCS and use Git or another source-control management system
compatible with VS Code to keep your project in sync. For more information, see
[Source Control for API Design Projects](https://docs.mulesoft.com/anypoint-code-builder/des-designing-api-specs#anypoint-scm).

> [!NOTE] Importing an API spec from MuleSoft VCS requires Git installed on your computer. If Git is
> not installed on your computer, follow the
> [Git installation instructions](https://github.com/git-guides/install-git) for your machine.

1.  Open the Command Palette.

    Show me how

    - Use the keyboard shortcuts:

      - Mac: Cmd+Shift+p

      - Windows: Ctrl+Shift+p

    - Select **View** > **Command Palette**.

2.  Provide the following command:

    ```command
    MuleSoft: Import API Specification from MuleSoft VCS
    ```

3.  If prompted, log in to Anypoint Platform.

4.  Complete the import process:

    1.  Select your business group from the **Select a Business Group** popup.

    2.  Search for the API spec in the **APIs from MuleSoft VCS** field.

    3.  Navigate to or create a folder for the spec, and click **Select target folder**.

        If you receive an error that the import failed (**Importing project _a\_project\_name_ has
        failed**), check your target folder for a project with the same name. To address a duplicate
        naming issue before importing, you can import the design project to a different target
        folder or delete the project (see
        [Deleting API Specs and Fragments](https://docs.mulesoft.com/anypoint-code-builder/des-delete-api-projects)).

5.  Edit or continue designing your spec, as needed.

    As you enter elements, use [auto-complete](https://docs.mulesoft.com/anypoint-code-builder/start-discover-ui#auto-complete) (Ctrl+Space) to
    display available options within the context.

6.  Optionally, sync your changes by using MuleSoft VCS.

    This feature is available only for API projects that you import from MuleSoft VCS. You can also
    store your work in another SCM. For SCM options, see [Controlling Source Files](https://docs.mulesoft.com/anypoint-code-builder/start-scm).

## Track Progress in the Output Panel

To track the progress of internal processing as you design your API:

1.  Open the Output panel.

    Show me how

    - Use the keyboard shortcuts:

      - Mac: Cmd+Shift+u

      - Windows: Ctrl+Shift+u

    - Select **View** > **Output**.

2.  Select **Mule DX Server** from the dropdown:

    ![Mule DX Server in the output pane](/mulesoft/current/en-us/anypoint-code-builder/_images/des-output-panel.png)

## Review Your Spec in the API Console

To display your spec in the console:

1.  Click your spec file in the editor.

2.  Click the ![](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-api-console.png) (**API Console**) icon.

    Alternatively, you can provide the command `MuleSoft: API Console` from the
    [Command Palette](https://docs.mulesoft.com/anypoint-code-builder/start-use-command-palette).

3.  Wait for the channels to render in the API Console.

    The API Console show the channels for the spec, for example:

    ![AsyncAPI spec in the API Console](/mulesoft/current/en-us/anypoint-code-builder/_images/des-asyncapi-api-console.png)

    <table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>Click a channel to view details.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>Display the console menu.</td></tr></tbody></table>

4.  Click channels in the console or select items from the menu to view different parts of your
    spec. For example, click **PUBLISH**:

    ![API Console with Publish details](/mulesoft/current/en-us/anypoint-code-builder/_images/des-asyncapi-api-console-detail.png)

## Example AsyncAPI (YAML) API Specification

If you created an AsyncAPI 2.6 (YAML) project, you can replace the initial spec with this example
code:

Example AsyncAPI 2.6 (YAML) Specification

```YAML
asyncapi: '2.6.0' (1)
info:
  title: Orders AsyncAPI
  version: '1.0.0'
  description: Orders API
  license:
    name: Anypoint MQ
    url: https://license.com
  contact:
    name: Max Muley
    email: max@salesforce.com
    url: http://salesforce.com
defaultContentType: application/json
tags:
  - name: Orders API
    description: API for orders
servers: (2)
  AMQ-prod:
    url: https:://your_MQ_server_URL_here
    protocol: anypointmq
    protocolVersion: v1
    description: Anypoint MQ broker
  kafka-prod:
    url: your_kafka_URL_here
    protocol: kafka
    description: kafka broker
  sfpubsub-prod:
      protocol: salesforcepubsub
      protocolVersion: v1
      url: api.pubsub.salesforce.com
      description: Salesforce pub sub for Platform events production
  solace-server:
    protocol: solace
    variables:
      port:
        enum:
        - '1000'
    bindings:
      solace:
        msgVpn: your_solace_vpn_here
        bindingVersion: 0.4.0
    protocolVersion: 1.0.0
    url: mySolaceURL
channels: (3)
  order-placed:
    description: new orders channel
    servers:
      - AMQ-prod
    publish:
      operationId: listen-order-placed
      description: listen for new order events
      summary: Order Placed Event
      message:
        $ref: '#/components/messages/OrderPlaced'
    subscribe:
      operationId: publish-order-placed
      description: publish new order events
      summary: Order Placed Event
      message:
        $ref: '#/components/messages/OrderPlaced'
  order-updated:
    description: updated orders channel
    servers:
      - solace-server
    publish:
      operationId: listen-order-updated
      description: listen for updated order events
      summary: Order updated Event
      bindings:
        solace:
          bindingVersion: 0.3.0
          destinations:
          - destinationType: queue
            queue:
              name: listen-order-updated
              topicSubscriptions:
              - acmeretail/onlineservices/order/updated/v1/*/*
              - acmeretail/onlineservices/order/updated/v2/*/*
      message:
        $ref: '#/components/messages/OrderUpdated'
    subscribe:
      operationId: publish-order-updated
      description: publish updated order events
      summary: Order updated Event
      bindings:
        solace:
          bindingVersion: 0.3.0
          destinations:
          - destinationType: queue
            queue:
              name: C360.CUSTOMERS
              topicSubscriptions:
              - acmeretail/onlineservices/order/updated/v1/*/*
              - acmeretail/onlineservices/order/updated/v2/*/*
      message:
        $ref: '#/components/messages/OrderUpdated'
  order-cancelled:
    description: orders cancelled channel
    servers:
      - AMQ-prod
    publish:
      operationId: listen-order-cancellations
      description: listen for order cancellation events
      summary: Order Cancelled Event
      message:
        $ref: '#/components/messages/OrderCancelled'
    subscribe:
      operationId: publish-order-cancellations
      description: publish order cancellation events
      summary: Order Cancelled Event
      message:
        $ref: '#/components/messages/OrderCancelled'
  order-confirmed:
    description: orders confirmed channel
    servers:
      - sfpubsub-prod
    publish:
      operationId: listen-order-confirmations
      description: listen for order confirmation events
      summary: Order Confirmed Event
      message:
        $ref: '#/components/messages/OrderConfirmedSub'
    subscribe:
      operationId: publish-order-confirmations
      description: publish order confirmation events
      summary: Order Confirmed Event
      message:
        $ref: '#/components/messages/OrderConfirmedPub'
  order-backordered:
    servers:
      - kafka-prod
    description: orders backordered channel
    publish:
      operationId: listen-order-backordered
      description: listen for backorder events
      summary: Backorder Event
      message:
        $ref: '#/components/messages/BackOrder'
    subscribe:
      operationId: publish-order-backordered
      description: publish backorder events
      summary: Backorder Event
      message:
        $ref: '#/components/messages/BackOrder'
components: (4)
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
              required: [productId, productName, quantity, price]
              additionalProperties: false
        required: [orderId, customerName, email, items]
        additionalProperties: false
    OrderConfirmedPub:
      summary: order message pub
      contentType: application/json
      payload:
        type: array
        orderconfirmation:
          type: object
          properties:
            orderId__c:
              type: string
            email__c:
              type: string
            required: [orderId, email]
            additionalProperties: false
    OrderConfirmedSub:
      summary: order message sub
      contentType: application/json
      payload:
        type: object
        properties:
          event:
            type: object
            properties:
              orderId__c:
                type: string
              email__c:
                type: string
        required: [orderId, email]
        additionalProperties: false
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
        required: [orderId, email, reason]
        additionalProperties: false
    BackOrder:
      payload:
        type: object
        properties:
          orderId:
            type: string
          email:
            type: string
        required: [orderId, email]
        additionalProperties: false
    OrderUpdated:
      contentType: application/json
      description: Shows changes to customer information including name, address and
        loyalty status
      payload:
        "$ref": "#/components/schemas/Order_JSON"
      schemaFormat: application/vnd.aai.asyncapi+json;version=2.0.0
      x-ep-application-domain-id: p4oo2ehrcpf
      x-ep-application-domain-name: OnlineServices
      x-ep-custom-attr-confidential: 'true'
      x-ep-event-id: 66gdcid5pht
      x-ep-event-name: Customer Created
      x-ep-event-state-id: '2'
      x-ep-event-state-name: RELEASED
      x-ep-event-version: 2.0.2
      x-ep-event-version-displayname: ''
      x-ep-event-version-id: 29btjydowi0
      x-ep-shared: 'true'
  schemas:
    Order_JSON:
      "$schema": http://json-schema.org/draft-07/schema#
      properties:
        customer_id:
          description: The unique identifier of the customer
          type: string
        insight_description:
          description: A brief description of the insight
          type: string
        insight_type:
          description: The type of insight (e.g., demographic, behavioral, transactional)
          type: string
        insight_value:
          description: The value or result of the insight
          type: string
        timestamp:
          description: The timestamp when the insight was generated
          format: date-time
          type: string
      required:
      - customer_id
      - insight_type
      - insight_description
      - insight_value
      - timestamp
      title: CustomerInsight
      type: object
      x-ep-application-domain-id: a3hbbd7unz2
      x-ep-application-domain-name: Customer360
      x-ep-schema-id: 6dqkacw0k70
      x-ep-schema-name: Customer Insight
      x-ep-schema-state-id: '1'
      x-ep-schema-state-name: DRAFT
      x-ep-schema-version: 0.1.0
      x-ep-schema-version-displayname: ''
      x-ep-schema-version-id: u15ylfss2qx
      x-ep-shared: 'false'
```

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>AsyncAPI<div><p>Identifies the API model as AsyncAPI and specifies the title and version of the API spec</p></div></td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>Servers<div><p>Defines message brokers that determine the connectors to use (indirectly) when publishing events or subscribing to events through operations in the AsyncAPI module:</p></div><div><ul><li><p><code>AMQ-prod</code> configures an Anypoint MQ broker</p></li><li><p><code>kafka-prod</code> configures an Apache Kafka broker</p></li><li><p><code>sfpubsub-prod</code> configures a Salesforce Pub/Sub broker</p></li><li><p><code>solace-server</code> configures a Solace PubSub+ broker</p></li></ul></div></td></tr><tr><td><i data-value="3"></i><b>3</b></td><td>Channels<div><p>Defines the bindings:</p></div><div><ul><li><p><code>order-placed</code> configures an Anypoint MQ channel for publishing and subscribing to new orders</p></li><li><p><code>order-updated</code> configures a Solace PubSub+ channel for publishing and subscribing to order updates</p></li><li><p><code>order-cancelled</code> configures an Anypoint MQ channel for publishing and subscribing to cancelled orders</p></li><li><p><code>order-confirmed</code> configures a Salesforce Pub/Sub channel for publishing and subscribing to order confirmation events</p></li><li><p><code>order-backordered</code> configures a Kafka channel for publishing and subscribing to backorders</p></li></ul></div></td></tr><tr><td><i data-value="4"></i><b>4</b></td><td>Components<div><p>Defines the structure of messages for the different types of orders, which include <code>OrderPlaced</code>, <code>OrderConfirmedPub</code>, <code>OrderConfirmedSub</code>, <code>OrderCancelled</code>, <code>BackOrder</code>, and <code>OrderUpdated</code></p></div></td></tr></tbody></table>

## See Also

- [Getting Started with Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb)

- [Tutorials](https://docs.mulesoft.com/anypoint-code-builder/tutorials)

- [Anypoint Platform Business Groups](https://docs.mulesoft.com/access-management/business-groups)

- [Use IntelliSense to Auto-Complete in the Editor](https://docs.mulesoft.com/anypoint-code-builder/start-discover-ui#use-autocomplete)

- [Validating API Specifications Against Governance Rulesets](https://docs.mulesoft.com/anypoint-code-builder/des-govern-api)

- [Deleting API Specs and Fragments](https://docs.mulesoft.com/anypoint-code-builder/des-delete-api-projects)
