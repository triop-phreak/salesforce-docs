---
product: Runtime Manager
---

# Delete Server Groups

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo hybrid active](../_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid](deployment-strategies#hybrid-deployments)

When you delete a server group, the following actions occur:

- Alert definitions and history for the server group are deleted.

- Applications deployed to each server in the server group are cloned on each server.

The servers assigned to the deleted server group are not deleted, restarted, or shut down. Servers
that belong to the deleted group appear on the **Servers** page. You can deploy applications to them
individually or add them to other server groups or clusters.

## Delete a Server Group

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select **Servers** in the left menu.

3.  Click **Group** in the **Type** column to display the details pane.

4.  Click the group status and select **Delete** from the menu:

    ![Delete option](_images/rtm-group-delete.png)

    Figure 1. The arrow shows the **Delete** option in the details pane.

5.  In the **Delete** confirmation window, select the checkbox to verify that you want to delete the
    server group, and then click the **Delete Server Group** button.

## See Also

- [Server Groups](server-group-about)

- [Remove Servers from a Server Group](server-group-remove)
