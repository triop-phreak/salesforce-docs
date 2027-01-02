---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b7b482fe17e985c4bb50107b0df90ec97047263c0448ef9c1b08fb365d141646
title: Delete Clusters
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-manager/cluster-delete.md
canonical_url: https://docs.mulesoft.com/runtime-manager/cluster-delete
source_site: docs.mulesoft.com
content_type: documentation
content_hash: af8cc18a427a7943b253e6ce27d87d6e4586b660da1c4ca91ee3ec124d53d38e
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
---
product: Runtime Manager
---

# Delete Clusters

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo cloudhub 2.0 active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/clouds.svg "CloudHub 2.0")CloudHub 2.0](deployment-strategies#cloudhub-2-0)[ ![logo cloudhub active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/cloudhub.svg "CloudHub")CloudHub ](deployment-strategies#cloudhub)[ ![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid ](deployment-strategies#hybrid-deployments)[ ![logo server active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition ](deployment-strategies#anypoint-platform-private-cloud-edition)[ ![logo rtf active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/cloud-gear.svg "Runtime Fabric")Runtime Fabric](deployment-strategies#anypoint-runtime-fabric-deployments)

When deleting a cluster, consider the following:

- Alert definitions and history for the cluster are deleted.

- Servers assigned to the cluster are not deleted.

- Servers assigned to the cluster are restarted.

- Applications deployed to the servers in the cluster are removed.

To delete a cluster:

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select **Servers** in the left menu.

3.  Click **Cluster** in the **Type** column to display the details pane.

4.  Click the cluster status and select **Delete** from the menu:

    ![Delete option](/mulesoft/current/en-us/runtime-manager/_images/rtm-cluster-delete.png)

    Figure 1. The arrow shows the **Delete** option in the details pane.

5.  In the confirmation window, select the checkbox to verify that you want to delete the cluster,
    and then click the **Delete Cluster** button.

After deleting the cluster, the servers that were in that cluster are restarted.

## See Also

- [Multicast vs Unicast Clusters](https://docs.mulesoft.com/runtime-manager/cluster-about#multicast-vs-unicast-clusters)

- [Remove Servers from a Cluster](https://docs.mulesoft.com/runtime-manager/cluster-del-srv)
