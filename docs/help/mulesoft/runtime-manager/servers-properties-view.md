---
product: Runtime Manager
---

# Configure Server Properties

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo hybrid active](../_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid](deployment-strategies#hybrid-deployments)[ ![logo server active](../_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

Runtime Manager enables you to view and configure properties in your Mule environments. Runtime
Manager displays both custom and discovered properties.

## Custom Properties

Custom properties enable you to define properties used by the JVM container of a Mule instance.
Custom properties are defined as key-value pairs.

## Discovered Properties

Discovered properties are properties defined by the remote environment of the Mule instance. These
properties include:

- JVM arguments

- Environment properties

- System properties

Runtime Manager retrieves the values of these properties from Runtime Manager agent which queries
the `System` Java class on the remote server.

By default, auto-discovery of remote server properties is disabled. To use this feature, click
**Enable Auto-Discovery**. After enabling this feature, Runtime Manager stores an encrypted version
of these properties in its internal database.

You can fully disable this feature to prevent Runtime Manager from storing discovered properties.
Contact your MuleSoft customer success representative.

## View Server Properties

To view custom and discovered properties:

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Click the **Servers** tab.

3.  Click the **Type** column to display the details pane.

4.  Click **Manage Server**, **Manage Group**, or **Manage Cluster**.

5.  On the **Settings** page, click the **Properties** tab.

6.  Click either **Custom Properties** or **Discovered Properties**.

    To view discovered properties, select **Discovered Properties** and then click **Enable
    Auto-Discovery**:

    ![\*Discovered Properties\* and \*Enable Auto-Discovery\* buttons](_images/rtm-server-enable-autodiscovery.png)

    Figure 1. The screen shows the **Discovered Properties** and **Enable Auto-Discovery** buttons
    on the **Properties** tab.

    The server state must be Running to auto-discover server properties.

    From the **Properties** tab, you can:

    - Search for properties.

    - Create new properties.

    - Edit existing properties.

## See Also

- [Access Server Settings](servers-settings)

- [Create Custom Server Properties](servers-properties-create)
