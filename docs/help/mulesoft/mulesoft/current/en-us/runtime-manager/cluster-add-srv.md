---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6b007d532dd98e1b8936a1da4ccbad91eaa8bb8db6f8f96047a9d5343009c4cd
title: Add Servers to a Cluster
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-manager/cluster-add-srv.md
canonical_url: https://docs.mulesoft.com/runtime-manager/cluster-add-srv
source_site: docs.mulesoft.com
content_type: documentation
content_hash: aab747d81df652d7d26d060b01c24c1d8188a62cd90fb42002109103df285d8b
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
---
product: Runtime Manager
---

# Add Servers to a Cluster

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid](deployment-strategies#hybrid-deployments)[ ![logo server active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

All servers that you add to a cluster must run on the same versions of:

- Mule runtime

- Runtime Manager agent

- Java

> [!IMPORTANT] When you add a server to a unicast cluster, all existing servers in the cluster are
> restarted.

## Prerequisites

- At least one server is configured.

- The cluster is created.

## Add Servers to a Cluster

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select **Servers** in the left menu.

3.  Click **Cluster** in the **Type** column to display the details pane:

    ![Add Server button](/mulesoft/current/en-us/runtime-manager/_images/rtm-cluster-add-server-to-cluster.png)

    Figure 1. The arrow shows the **Add Server** button in the details pane.

4.  Click **Add Server**.

    Servers that are already in a server group or cluster don’t appear in the list of available
    servers.

5.  In the list, select the servers to add to the cluster, and click **Add Servers**.

The servers no longer appear in the **Servers** list. To see the list of servers in the cluster,
click the cluster name.

## See Also

- [Multicast vs Unicast Clusters](https://docs.mulesoft.com/runtime-manager/cluster-about#multicast-vs-unicast-clusters)

- [Add Servers to Runtime Manager](https://docs.mulesoft.com/runtime-manager/servers-create)
