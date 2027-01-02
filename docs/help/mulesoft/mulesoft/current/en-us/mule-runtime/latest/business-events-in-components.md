---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4924a35a1000414b3d43c2588ff9f826962b70679582c470c38408efed20c317
title: Configure Default Events Tracking
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/latest/business-events-in-components.md
canonical_url: https://docs.mulesoft.com/mule-runtime/latest/business-events-in-components
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0c7d573ddb55c87407bb2e1293be82456fd47c07d5ed518db650b9ed92200741
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.13"
latest: true
---
---
product: Mule Runtime
version: 4.13
is-latest-version: true
---

# Configure Default Events Tracking

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Because event tracking requires processing and network overhead to aggregate and store the events
that Mule runtime engine generates, it is disabled by default. However, you can enable and configure
default events tracking for connectors or message processors that support it, at one of two levels:

- At the flow level

- At the message processor (connector or component) level, which takes precedence over the
  flow-level setting

After you enable event tracking, customize the transaction ID to identify specific tracked events so
that you can analyze them at runtime.

## Flow-Level Event Tracking

Use this option in the [Flow](https://docs.mulesoft.com/mule-runtime/latest/flow-component) component to enable default event tracking for all
elements in a flow that support event tracking. You can disable tracking for specific processors or
connectors to override the flow level setting.

Steps to enable default events tracking for all components in a flow:

1.  Select your flow component to open the properties view.

2.  Enable default business events using either the UI or XML:

    - In the UI, select **Enable default events tracking**:

      ![A flow configuration interface for JMS processing with options to enable event tracking](/mulesoft/current/en-us/mule-runtime/latest/_images/mruntime-business-event-flow.png)

    - In the XML, add attribute `tracking:enable-default-events="true"` to the `flow` element:

      ```xml
      <flow name="testFlow" tracking:enable-default-events="true">
      ```

3.  Save your settings.

## Message Processor-Level Event Tracking

You can enable event tracking on individual connectors and Mule components that support event
tracking.

The following Mule components provide a configuration for enabling business events:

- [Choice](https://docs.mulesoft.com/mule-runtime/latest/choice-router-concept) router

- [Round Robin](https://docs.mulesoft.com/mule-runtime/latest/round-robin) router

- [First Successful](https://docs.mulesoft.com/mule-runtime/latest/first-successful) router

Steps to enable default events tracking for an individual component:

1.  Open the connector or component properties view.

2.  Enable default business events using any of the following options:

    - In the UI, select **Enable default events tracking**:

      ![A business event tracking within a choice component](/mulesoft/current/en-us/mule-runtime/latest/_images/mruntime-business-event-component.png)

    - In the XML, add attribute `tracking:enable-default-events="true"` inside your component
      element:

      ```xml
      <flow name="flow">
        ...
          <choice doc:name="Choice" tracking:enable-default-events="true"/>
        ...
      </flow>
      ```

3.  Save your settings.

## Customize the Transaction ID

The Set Transaction Id component enables you to set an identifier for all tracked events so that
meaningful information, such as an order number, is displayed for a transaction when analyzing
tracked events at runtime, whether using Anypoint Runtime Manager or CloudHub.

The transaction ID supports DataWeave expressions, which enables you to create an ID dynamically and
include information related to the event into the ID.

Follow these steps to set a transaction ID either in Anypoint Studio or by editing the configuration
XML:

- In the Studio UI:

  1.  Drag the **Set Transaction Id** component to your flow.

  2.  In the **Set Transaction ID** configuration screen, set an ID value for the **Transaction ID**
      field:

      ![Configuration for setting a transaction ID in a Mule flow](/mulesoft/current/en-us/mule-runtime/latest/_images/mruntime-custom-transaction-id.png)

- In the XML editor:

  - Add a child element to the `flow` element:

    ```xml
    <flow name="flow">
    ...
      <tracking:transaction id="#[payload.orderId]" />
    ...
    </flow>
    ```

## See Also

[Business Events](https://docs.mulesoft.com/mule-runtime/latest/business-events)
