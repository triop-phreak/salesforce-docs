---
product: Runtime Manager
---

# Create Custom Server Properties (Hybrid)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo hybrid active](../_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid](deployment-strategies#hybrid-deployments)[ ![logo server active](../_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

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

    ![\*Properties\* tab](_images/rtm-server-properties-tab.png)

    Figure 1. The arrow shows the **Properties** tab on the **Settings** page.

6.  Enter the name of the property in the **Key** field.

7.  Enter the value of the property in the **Value** field.

8.  Click **Save**.

After creating a custom property, restart the server to apply the new property to the Mule
configuration.

## See Also

- [Manage Properties for Applications On-Premises](hybrid-manage-props)

- [View Server Properties](servers-properties-view)

- [Shut Down, Restart, or Delete a Server](servers-actions)
