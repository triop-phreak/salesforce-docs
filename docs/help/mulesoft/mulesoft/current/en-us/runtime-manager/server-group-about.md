---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b0f603b7c47f39b3d30f5f6235a634c26dc78cf13638a4c9965c76980405bac7
title: Server Groups
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-manager/server-group-about.md
canonical_url: https://docs.mulesoft.com/runtime-manager/server-group-about
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8f2acac08d8169fcde5f8740fdb9c0d752b379480dfd30d23a87e337ebba6a06
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
---
product: Runtime Manager
---

# Server Groups

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid](deployment-strategies#hybrid-deployments)[ ![logo server active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

A server group is a set of servers that act as a single deployment target for applications so that
you don’t have to deploy applications to each server individually.

Deploying applications to servers in server groups provides redundancy so you can restore
applications more seamlessly and quickly, with less downtime.

Unlike clusters, application instances in a server group run in isolation from the application
instances running on the other servers in the group. If you experience concurrency issues with
server groups, consider grouping servers in clusters.

## Requirements and Restrictions

- All servers in a server group must be running the same versions of:

  - Mule runtime engine

  - Runtime Manager agent

  - Java

- You can create a server group with servers with the Running or the Disconnected status, but these
  can’t be in the same group as servers with the Created status.

- You can create a server group with servers with the Created status.

- To add a server on which existing applications are currently running to a server group, first stop
  and delete the applications from the server.

## See Also

- [Server Status States](https://docs.mulesoft.com/runtime-manager/managing-deployed-applications#server_status_states)

- [Add Servers to Runtime Manager](https://docs.mulesoft.com/runtime-manager/servers-create)

- [Create Server Groups](https://docs.mulesoft.com/runtime-manager/server-group-create)

- [Add Servers to a Server Group](https://docs.mulesoft.com/runtime-manager/server-group-add)

- [Benefits of Clustering](https://docs.mulesoft.com/on-premises/latest/mule-high-availability-ha-clusters#the-benefits-of-clustering)

- [Concurrency Issues Solved by Clusters](https://docs.mulesoft.com/on-premises/latest/mule-high-availability-ha-clusters#concurrency-issues-solved-by-clusters)
