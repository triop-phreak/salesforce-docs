---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 18ab1a0fe2fcdcadb6c070993586243e1d7e5997ff8a9d100cd578d5353dec8a
title: Configure Server Properties
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-manager/servers-properties-view.md
canonical_url: https://docs.mulesoft.com/runtime-manager/servers-properties-view
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b17ffd047c71d1b8c1768461bc1681478b86bad77bbb01798387f70922d5b41f
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
---
product: Runtime Manager
---

# Configure Server Properties

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid](deployment-strategies#hybrid-deployments)[ ![logo server active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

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

    ![\*Discovered Properties\* and \*Enable Auto-Discovery\* buttons](/mulesoft/current/en-us/runtime-manager/_images/rtm-server-enable-autodiscovery.png)

    Figure 1. The screen shows the **Discovered Properties** and **Enable Auto-Discovery** buttons
    on the **Properties** tab.

    The server state must be Running to auto-discover server properties.

    From the **Properties** tab, you can:

    - Search for properties.

    - Create new properties.

    - Edit existing properties.

## See Also

- [Access Server Settings](https://docs.mulesoft.com/runtime-manager/servers-settings)

- [Create Custom Server Properties](https://docs.mulesoft.com/runtime-manager/servers-properties-create)
