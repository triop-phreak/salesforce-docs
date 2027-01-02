---
product: Runtime Manager
---

# Shut Down, Restart, or Delete Servers

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo hybrid active](../_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid](deployment-strategies#hybrid-deployments)[ ![logo server active](../_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

After creating a server, you can manage it from Runtime Manager. Actions you can perform include
shut down, restart, and delete the server.

After shutting down a server, you cannot start it from Runtime Manager. You must manually start the
server on the system where Mule runtime engine is installed.

Depending on the error, if an error occurs in Runtime Manager during server shutdown or restart, you
might need to manually start or stop the server on the system where Mule is installed.

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select **Servers** in the left menu.

3.  Click the server name.

4.  Click **Settings**:

    ![\*Actions\* menu](_images/rtm-servers-actions-menu.png)

    Figure 1. The arrow shows the **Actions** menu on the **Settings** page.

5.  From the **Actions** menu, select:

    - **Delete**

    - **Restart**

    - **Shutdown**

    - **Renew Certificate**

6.  In the confirmation window, select the checkbox to confirm your choice.

## See Also

- [Starting and Stopping Mule](../on-premises/latest/starting-and-stopping-mule-esb)

- [Renew a Server Certificate](servers-cert-renewal)
