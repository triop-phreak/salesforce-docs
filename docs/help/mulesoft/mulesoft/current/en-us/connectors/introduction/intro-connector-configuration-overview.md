---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a0f2dd6843f450d39ed2d56c10d76cbfb9fe0ff24eecb394635ec7c339a151cf
title: Anypoint Connector Configuration
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/connectors/introduction/intro-connector-configuration-overview.md
canonical_url: https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 68cdc9125a92b34743e0b8ca53bbd9fffc48730e9227151fbe138d955713dda1
description: MuleSoft Documentation Site
products:
  - Connectors
latest: true
---
---
product: Connectors
---

# Anypoint Connector Configuration

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can configure a connector using [Anypoint Studio](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio) or
[XML](https://docs.mulesoft.com/connectors/introduction/intro-config-xml-maven).

You should understand connector configuration requirements and best practices before configuring a
connector.

## Connector Configuration Requirements

Because a connector is a component in a Mule app, you should know how to configure a Mule app before
you try to configure a connector. For information, see
[Mule Application Development](https://docs.mulesoft.com/mule-runtime/latest/mule-app-dev).

Every connector has specific configuration requirements, which are described in the reference guide
for that connector. Although connectors have different configuration requirements, most connector
configurations require that you configure:

- A source to initiate the app flow

- The authorization credentials needed to connect to the connector’s data source, for example, to
  the Salesforce Marketing Cloud, Amazon S3, or SAP Concur APIs.

  Most connectors use the Basic (username and password), OAuth, or OAuth2 authentication schemes.

- A connector operation to perform the desired action

### Configure a Source

To configure a source for a connector, select a source associated with the connector you are
configuring, or select the HTTP Listener operation or Scheduler endpoint. Not all connectors have
associated sources.

For more information, see:

- [Sources](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors#input-sources)

- [HTTP Connector](https://docs.mulesoft.com/http-connector/latest/#input-sources)

- [Scheduler Endpoint (Trigger)](https://docs.mulesoft.com/mule-runtime/latest/scheduler-concept)

To determine whether the connector you are working with has its own sources, see the reference guide
for that connector.

### Authorization Credentials

Connectors that connect to external APIs use the Basic (username and password), OAuth, or OAuth2
authentication scheme.

To configure authorization credentials for a connector, create a [global element](#global-element),
which enables you to reuse the configuration for other connector instances.

### Connector Operations

Connector operations are calls to external APIs or other connectivity-related actions that a
connector can perform. You can use connector operations anywhere in a flow.

Each connector has different supported operations. To view a list of supported operations for a
specific connector, see the reference guide for that connector.

## Best Practices for Configuring Connectors

The following best practices apply to configuring connectors:

- Use a global element to define configuration details that can be shared with other instances of
  the connector in the flow.

- Use property-value placeholders to configure a connector in Anypoint Studio or to configure the
  connector using XML outside the Studio editor.

- Configure a reconnection strategy to set the number of reconnection attempts to try after an
  initial failure.

- When you finish the configuration, test the connectivity before you deploy it.

### Use a Global Element to Define Configuration Details

Global elements act as reusable objects. When you configure a global element for a connector, other
instances of that connector in the flow can share that global element.

Create one global element to configure your connection, configuration, or transport details for the
connector. Reference the global element from other instances of the connector in the flow to ensure
consistency across flow elements.

In addition creating reusability and consistency, global elements make connector maintenance easier.
If you must change a connector’s configuration, you can change the configuration in the global
element, to apply that change to all connector instances that reference that global element.

Most connectors support the use of a global element for authentication and other functions. For
information about configuring a global element for a specific connector, see the user guide for that
connector.

### Use Property Placeholders for Property Values

Instead of using static values for a connector configuration in Studio, you can use
[Ant-style](https://ant.apache.org/) property placeholders, as shown in this Studio example:

![Configuring property placeholders](/mulesoft/current/en-us/connectors/_images/intro-config-overview-properties.png)

Figure 1. Use ANT-style property placeholders for maintainability

- The first item is a placeholder for the Anypoint Connector for Amazon SQS (Amazon SQS) access key.

- The second item is a placeholder for the Amazon SQS secret key.

Using property placeholders improves the maintainability of your applications because they enable
you to change configuration values in one place. If you don’t use property placeholders and
configuration parameter values change, you must search for changed parameters in the connector
configuration screens or configuration XML.

To make the values for the placeholders available, create a YAML file or properties file to contain
the values, place the file in `src/main/resources` in the Mule project, and then reference the file
from the connector configuration.

To reference a file that stores property values in Studio:

1.  Open the **Global Elements** tab and click **Create**.

2.  Search for the element called **Configuration properties**.

3.  Select **Configuration properties**.

4.  Click **OK**.

5.  Click **…​** to the right of the **File** field and navigate to your YAML or properties file.

To reference a file that stores property values when configuring a connector using XML:

1.  Include a `<configuration-properties>` element inside the `<mule>` element.

2.  Set the `file` parameter with your properties file name:

```xml
<mule>
  <configuration-properties
    file="myConfiguration.yaml"
    doc:name="Configuration properties"
    />`
  ...
</mule>
```

For more information about using property placeholders, see
[Configure Property Placeholders](https://docs.mulesoft.com/mule-runtime/latest/mule-app-properties-to-configure).

### Test the Connectivity of the Connector

Studio enables you to test the connection between a connector and its data source by clicking a
button.

In Studio, after you configure the required connection values in the **Global Element Properties**
screen, click **Test Connection**:

![Test the connection button in Studio](/mulesoft/current/en-us/connectors/_images/intro-config-overview-studio-test.png)

Figure 2. Click the **Test Connection** button in Studio to test the connection

### Configure a Reconnection Strategy for the Connector

When a Mule app starts, a connectivity test runs on connectors that must connect to an external
server. If the test fails, the default behavior is to log a warning message and continue with the
deployment of the app, instead of blocking the deployment.

You can modify this behavior by setting the number of reconnection attempts to try after an initial
failure and forcing the deployment to fail when all connection attempts fail.

To configure a reconnection strategy for a connector using Studio, use the **Advanced** tab in the
global element configuration **General** tab. The following example configures a reconnection
strategy that:

- Forces the deployment to fail if the connection fails and configured reconnection attempts are
  exhausted

- Limits the number of reconnection attempts to five at a frequency of every 4000 milliseconds (ms)

![Reconnection strategy example using Studio](/mulesoft/current/en-us/connectors/_images/intro-config-overview-reconnection-strategy-studio.png)

Figure 3. Use the fields in the Reconnection section of the global element to specify a reconnection
strategy

To determine whether a specific connector supports a reconnection strategy and to obtain information
about reconnection strategy settings, see the reference guide for that connector.

## See Also

- [Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)

- [Use XML to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-xml-maven)

- [Salesforce Help](https://help.salesforce.com)
