---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cc56fa1d2a73c71013a46aa92e2050d7e81bf838e85a613ae8714ee39b649259
title: Viewing the Replica Status in Runtime Manager
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/view-replica-status.md
canonical_url: https://docs.mulesoft.com/gateway/latest/view-replica-status
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b11945d4157b5257c95397863f6ab5c25cc09b79fdfe8a8b776f5274cdabd2d9
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.15"
latest: true
---
---
product: Omni Gateway
version: 1.15
is-latest-version: true
---

# Viewing the Replica Status in Runtime Manager

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In Runtime Manager, you can view the status of groups of Omni Replicas and individual Omni Replicas.

## Groups of Omni Replicas

To view information about the status of groups of Omni Replicas:

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select **Omni Gateways** in the navigation menu.  
    By default, all Omni Gateways regardless of their status are shown. To filter by status, click
    the **Any Status** arrow and the status you want to filter.

The **Name** column lists the name and the number of connected replicas.

The **Status** column shows the connection status for the replicas associated with a particular
gateway.

The following table describes the meaning of each status for a group of replicas:

<table><colgroup><col> <col></colgroup><thead><tr><th>Status</th><th>Group of Replicas</th></tr></thead><tbody><tr><td><div><div><p>Running</p></div></div></td><td><div><div><p>At least one replica is connected to the platform and can serve traffic.</p></div></div></td></tr><tr><td><div><div><p>Not Running</p></div></div></td><td><div><div><p>There are no replicas connected to the platform and no information on whether they are serving traffic.</p></div></div></td></tr></tbody></table>

## Individual Omni Replicas

To view information about the status of individual replicas:

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select **Omni Gateways** in the navigation menu.

3.  Select the name of the Omni Gateway whose individual replica statuses you want to view.

The **Status** column in the list of replicas shows the connection status for that particular
replica.

The following table describes the meaning of each status for a single replica:

<table><colgroup><col> <col></colgroup><thead><tr><th>Status</th><th>Single Replica</th></tr></thead><tbody><tr><td><div><div><p>Running</p></div></div></td><td><div><div><p>The replica is connected to the platform and can serve traffic.</p></div></div></td></tr><tr><td><div><div><p>Not Running</p></div></div></td><td><div><div><p>The replica is not connected to the platform. There is no information on whether it is serving traffic. Disconnected replicas are deleted after seven days.</p></div></div></td></tr></tbody></table>

## See Also

- [View the API Status in Runtime Manager](https://docs.mulesoft.com/gateway/latest/conn-view-api-status)
