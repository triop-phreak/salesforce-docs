---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 304cd1271fe84e32118f8b9d8c192976fd713460a3e3ccb52ed1e8d029863058
title: Create Custom Server Properties (Hybrid)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-manager/servers-properties-create.md
canonical_url: https://docs.mulesoft.com/runtime-manager/servers-properties-create
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a08ff964ef36bf1f7856e78e6a128315ff6320f4bd059f6172c90dbe20c7b0b6
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
---
product: Runtime Manager
---

# Create Custom Server Properties (Hybrid)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid](deployment-strategies#hybrid-deployments)[ ![logo server active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

Runtime Manager enables you to define and configure server properties. These properties are defined
as key-value pairs and are used by the JVM where the server is running. For example, you can set a
property called `ENV=qa` that enables you to specify the environment of the server.

Server properties are stored in the `$MULE_HOME/conf/wrapper.conf` file on the system where Mule is
installed.

Application properties defined in the `mule-app.properties` file override server properties
specified in Runtime Manager. Application properties defined in Runtime Manager override application
properties in `mule-app.properties`.

To specify server properties:

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Click the **Servers** tab.

3.  Click the **Type** column to display the details pane.

4.  Click **Manage Server**, **Manage Group**, or **Manage Cluster**.

5.  On the **Settings** page, click the **Properties** tab:

    ![\*Properties\* tab](/mulesoft/current/en-us/runtime-manager/_images/rtm-server-properties-tab.png)

    Figure 1. The arrow shows the **Properties** tab on the **Settings** page.

6.  Enter the name of the property in the **Key** field.

7.  Enter the value of the property in the **Value** field.

8.  Click **Save**.

After creating a custom property, restart the server to apply the new property to the Mule
configuration.

## See Also

- [Manage Properties for Applications On-Premises](https://docs.mulesoft.com/runtime-manager/hybrid-manage-props)

- [View Server Properties](https://docs.mulesoft.com/runtime-manager/servers-properties-view)

- [Shut Down, Restart, or Delete a Server](https://docs.mulesoft.com/runtime-manager/servers-actions)
