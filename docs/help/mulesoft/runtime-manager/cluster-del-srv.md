---
product: Runtime Manager
---

# Remove Servers from a Cluster

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo hybrid active](../_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid](deployment-strategies#hybrid-deployments)[ ![logo server active](../_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

You can remove a server from a cluster without changing the server or cluster.

> [!IMPORTANT] When you remove a server from a unicast cluster, all existing servers in the cluster
> are restarted.

To remove a server from a cluster:

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select **Servers** in the left menu.

3.  Click **Cluster** in the **Type** column to display the details pane.

4.  Click the **X** icon to the right of the server to remove the server from the cluster:

    ![X icon](_images/rtm-remove-server-from-cluster.png)

    Figure 1. The arrow shows the **X** icon in the details pane.

5.  In the **Remove** confirmation window, select the checkbox to verify that you want to remove the
    server from the cluster, and then click the **Remove** button.

## See Also

- [Multicast vs Unicast Clusters](cluster-about#multicast-vs-unicast-clusters)
