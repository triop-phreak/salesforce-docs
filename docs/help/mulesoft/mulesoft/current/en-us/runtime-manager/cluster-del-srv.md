---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5fdfe9c980fb0b514b72c0cbece9e3269589f031164aa95e9fca6d71e36b410c
title: Remove Servers from a Cluster
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-manager/cluster-del-srv.md
canonical_url: https://docs.mulesoft.com/runtime-manager/cluster-del-srv
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9b2928eb991014c68d6efb3a3ad60143bb3b0b1d24dcc4def5a72d78c1e043be
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
---
product: Runtime Manager
---

# Remove Servers from a Cluster

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid](deployment-strategies#hybrid-deployments)[ ![logo server active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

You can remove a server from a cluster without changing the server or cluster.

> [!IMPORTANT] When you remove a server from a unicast cluster, all existing servers in the cluster
> are restarted.

To remove a server from a cluster:

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select **Servers** in the left menu.

3.  Click **Cluster** in the **Type** column to display the details pane.

4.  Click the **X** icon to the right of the server to remove the server from the cluster:

    ![X icon](/mulesoft/current/en-us/runtime-manager/_images/rtm-remove-server-from-cluster.png)

    Figure 1. The arrow shows the **X** icon in the details pane.

5.  In the **Remove** confirmation window, select the checkbox to verify that you want to remove the
    server from the cluster, and then click the **Remove** button.

## See Also

- [Multicast vs Unicast Clusters](https://docs.mulesoft.com/runtime-manager/cluster-about#multicast-vs-unicast-clusters)
